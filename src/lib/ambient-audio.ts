"use client";

/**
 * Procedural audio for the Ghion "stage" features.
 * Everything is synthesised in the browser with the Web Audio API — no media
 * files to download, so the jazz atmosphere costs the page nothing on load.
 */

let ctx: AudioContext | null = null;

export function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Pentatonic-leaning scale that reads as Ethio-jazz (tizita-flavoured). */
const SCALE = [0, 2, 3, 7, 9, 12, 14, 15];
const ROOT = 174.61; // F3

function noteHz(step: number) {
  return ROOT * Math.pow(2, step / 12);
}

export type AmbientHandle = {
  stop: () => void;
  setVolume: (v: number) => void;
};

/** A slow, looping Ethio-jazz-style vibraphone motif over an upright-bass pulse. */
export function startAmbientJazz(volume = 0.35): AmbientHandle | null {
  const ac = audioContext();
  if (!ac) return null;

  const master = ac.createGain();
  master.gain.value = 0;
  master.connect(ac.destination);
  master.gain.linearRampToValueAtTime(volume, ac.currentTime + 1.5);

  const verb = ac.createConvolver();
  const len = ac.sampleRate * 2;
  const buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buf.getChannelData(c);
    for (let i = 0; i < len; i++)
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  verb.buffer = buf;
  const wet = ac.createGain();
  wet.gain.value = 0.35;
  verb.connect(wet);
  wet.connect(master);

  const voice = (
    freq: number,
    at: number,
    dur: number,
    type: OscillatorType,
    level: number,
  ) => {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(g);
    g.connect(master);
    g.connect(verb);
    osc.start(at);
    osc.stop(at + dur + 0.05);
  };

  let step = 0;
  const tick = () => {
    const now = ac.currentTime + 0.05;
    const bar = step % 8;
    // upright bass pulse
    if (bar % 2 === 0)
      voice(noteHz(SCALE[bar % 3] - 24), now, 1.1, "sine", 0.32);
    // vibraphone melody, loosely improvised
    if (Math.random() > 0.25) {
      const n = SCALE[Math.floor(Math.random() * SCALE.length)];
      voice(noteHz(n), now, 1.8, "triangle", 0.14);
      if (Math.random() > 0.6)
        voice(noteHz(n + 7), now + 0.28, 1.4, "triangle", 0.08);
    }
    step++;
  };

  tick();
  const id = window.setInterval(tick, 900);

  return {
    stop: () => {
      window.clearInterval(id);
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0, ac.currentTime, 0.4);
      window.setTimeout(() => master.disconnect(), 1500);
    },
    setVolume: (v: number) =>
      master.gain.setTargetAtTime(v, ac.currentTime, 0.1),
  };
}

export type PostcardSound =
  "garden" | "fountain" | "saxophone" | "lobby" | "coffee";

/** Short (≈10s) ambient vignettes matched to archive photographs. */
export function playPostcard(
  kind: PostcardSound,
  seconds = 11,
): AmbientHandle | null {
  const ac = audioContext();
  if (!ac) return null;
  const master = ac.createGain();
  master.gain.value = 0.0001;
  master.connect(ac.destination);
  master.gain.exponentialRampToValueAtTime(0.5, ac.currentTime + 0.6);
  master.gain.setValueAtTime(0.5, ac.currentTime + seconds - 1);
  master.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + seconds);

  const timers: number[] = [];
  const nodes: AudioNode[] = [master];

  const noise = (
    type: BiquadFilterType,
    freq: number,
    q: number,
    level: number,
  ) => {
    const src = ac.createBufferSource();
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    src.buffer = b;
    src.loop = true;
    const f = ac.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ac.createGain();
    g.gain.value = level;
    src.connect(f);
    f.connect(g);
    g.connect(master);
    src.start();
    src.stop(ac.currentTime + seconds + 0.1);
    nodes.push(src, f, g);
  };

  const blow = (freq: number, at: number, dur: number, level: number) => {
    const osc = ac.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, at);
    const f = ac.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 1400;
    const g = ac.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(f);
    f.connect(g);
    g.connect(master);
    osc.start(at);
    osc.stop(at + dur + 0.05);
  };

  if (kind === "garden") {
    noise("bandpass", 900, 0.7, 0.05);
    const chirp = () => {
      const at = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(2200 + Math.random() * 1400, at);
      o.frequency.exponentialRampToValueAtTime(
        1600 + Math.random() * 900,
        at + 0.16,
      );
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.16, at + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
      o.connect(g);
      g.connect(master);
      o.start(at);
      o.stop(at + 0.3);
    };
    timers.push(window.setInterval(chirp, 700));
  } else if (kind === "fountain") {
    noise("lowpass", 1800, 0.4, 0.12);
    noise("bandpass", 3200, 1.2, 0.05);
  } else if (kind === "saxophone") {
    const riff = [0, 3, 5, 7, 5, 3, 0, -2];
    riff.forEach((n, i) =>
      blow(noteHz(n + 12), ac.currentTime + 0.4 + i * 0.55, 0.5, 0.16),
    );
    riff.forEach((n, i) =>
      blow(noteHz(n + 12), ac.currentTime + 5.2 + i * 0.55, 0.5, 0.13),
    );
    noise("lowpass", 400, 0.3, 0.03);
  } else if (kind === "lobby") {
    noise("lowpass", 500, 0.5, 0.09);
    timers.push(
      window.setInterval(() => {
        blow(
          noteHz(SCALE[Math.floor(Math.random() * SCALE.length)]),
          ac.currentTime,
          1.2,
          0.05,
        );
      }, 1400),
    );
  } else {
    // coffee ceremony: charcoal crackle + jebena simmer
    noise("bandpass", 700, 0.9, 0.06);
    timers.push(
      window.setInterval(() => {
        const at = ac.currentTime;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = "square";
        o.frequency.value = 120 + Math.random() * 500;
        g.gain.setValueAtTime(0.09, at);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
        o.connect(g);
        g.connect(master);
        o.start(at);
        o.stop(at + 0.06);
      }, 220),
    );
  }

  const clear = () => {
    timers.forEach((t) => window.clearInterval(t));
    nodes.forEach((n) => n.disconnect());
  };
  timers.push(window.setTimeout(clear, seconds * 1000 + 200));

  return { stop: clear, setVolume: (v) => (master.gain.value = v) };
}
