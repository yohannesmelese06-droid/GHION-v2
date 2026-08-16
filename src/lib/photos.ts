// Real Ghion Hotel photography.
//
// Photos are imported from the repository's local assets so they work in
// local development, GitHub, and Vercel without platform-specific URLs.
//
// Source: a third-party hotel listing page, plus one archival photo.
// Largest is ~680px wide — real, but not HD, and not confirmed cleared
// for public/commercial redistribution. Treat as development placeholders
// until the hotel supplies real, rights-cleared, higher-resolution
// photography.
import gardenPoolImg from "@/assets/garden-pool.jpg";
import gardenPathImg from "@/assets/garden-path.jpg";
import indoorPoolImg from "@/assets/indoor-pool.jpg";
import lobbyImg from "@/assets/lobby.jpg";
import roomInteriorImg from "@/assets/room-interior.jpg";
import bungalow1Img from "@/assets/bungalow-1.jpg";
import bungalow2Img from "@/assets/bungalow-2.jpg";
import jazzExteriorImg from "@/assets/jazz-village-exterior.jpg";
import jazzSignImg from "@/assets/jazz-village-sign.jpg";
import jazzPerformanceImg from "@/assets/jazz-performance.jpg";
import imperialPostcardImg from "@/assets/ghion-imperial-postcard.jpg";

// Next.js's static image imports return a StaticImageData object (with
// width/height/blurDataURL metadata), not a plain URL string like Vite's
// import system does. Every consumer in this project (Lightbox, Polaroid,
// room data, etc.) was typed against plain strings, so we resolve `.src`
// here once, at the source, rather than touching every call site.
export const photos = {
  gardenPool: gardenPoolImg.src,
  gardenPath: gardenPathImg.src,
  indoorPool: indoorPoolImg.src,
  lobby: lobbyImg.src,
  roomInterior: roomInteriorImg.src,
  bungalow1: bungalow1Img.src,
  bungalow2: bungalow2Img.src,
  jazzExterior: jazzExteriorImg.src,
  jazzSign: jazzSignImg.src,
  jazzPerformance: jazzPerformanceImg.src,
  imperialPostcard: imperialPostcardImg.src,
} as const;
