type Props = {
  eyebrow: string;
  title: string;
  lede?: string;
};

export function PageIntro({ eyebrow, title, lede }: Props) {
  return (
    <section className="pt-40 pb-20 px-6 lg:px-10">
      <div className="mx-auto max-w-5xl text-center animate-fade-up">
        <span className="block text-gold text-[11px] font-medium tracking-[0.4em] uppercase mb-6">
          {eyebrow}
        </span>
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-mahogany text-balance">
          {title}
        </h1>
        {lede && (
          <p className="mt-8 mx-auto max-w-2xl text-lg text-ink/70 leading-relaxed text-pretty">
            {lede}
          </p>
        )}
        <div className="mt-12 mx-auto gold-rule w-32" />
      </div>
    </section>
  );
}
