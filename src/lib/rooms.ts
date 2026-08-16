import { photos } from "@/lib/photos";

/**
 * The five real accommodation categories at Ghion Hotel.
 * Rates are indicative starting rates in USD, quoted per night.
 */
export type RoomCategory = {
  slug: string;
  name: string;
  img: string;
  /**
   * Gallery of 4-5 photos shown when a guest selects this category in the
   * booking flow. The project's asset library only has a handful of real,
   * room-specific shots, so some general property photos (garden, pool,
   * lobby) are reused across categories to round each gallery out. Swap
   * these for real per-room photography as it becomes available.
   */
  images: readonly string[];
  from: number;
  capacity: string;
  bed: string;
  amenities: readonly string[];
  note: string;
};

export const ROOMS: readonly RoomCategory[] = [
  {
    slug: "imperial-block",
    name: "Imperial Block",
    img: photos.roomInterior,
    images: [
      photos.roomInterior,
      photos.imperialPostcard,
      photos.gardenPath,
      photos.lobby,
      photos.gardenPool,
    ],
    from: 120,
    capacity: "2 guests",
    bed: "1 king (180cm)",
    amenities: ["Garden view", "En-suite bath", "Daily breakfast"],
    note: "The original wing, closest to the palace gardens.",
  },
  {
    slug: "demera-villa",
    name: "Demera Villa Apartments",
    img: photos.bungalow2,
    images: [
      photos.bungalow2,
      photos.bungalow1,
      photos.gardenPath,
      photos.lobby,
      photos.gardenPool,
    ],
    from: 165,
    capacity: "4 guests",
    bed: "1 king + 2 twin",
    amenities: ["Kitchenette", "Living room", "Private entrance"],
    note: "Self-contained apartment living inside the grounds.",
  },
  {
    slug: "new-wing",
    name: "New Wing",
    img: photos.lobby,
    images: [
      photos.lobby,
      photos.roomInterior,
      photos.gardenPath,
      photos.gardenPool,
      photos.imperialPostcard,
    ],
    from: 95,
    capacity: "2 guests",
    bed: "1 queen (160cm)",
    amenities: ["Work desk", "Air conditioning", "Daily breakfast"],
    note: "Contemporary rooms, modern comfort, quick access to the lobby.",
  },
  {
    slug: "bungalow",
    name: "Bungalow",
    img: photos.bungalow1,
    images: [
      photos.bungalow1,
      photos.bungalow2,
      photos.gardenPath,
      photos.gardenPool,
      photos.lobby,
    ],
    from: 110,
    capacity: "3 guests",
    bed: "1 king + 1 single",
    amenities: ["Terrace", "Garden setting", "Quiet wing"],
    note: "Low-rise garden bungalows tucked under the old trees.",
  },
  {
    slug: "revera-villa",
    name: "Revera Villa Apartment",
    img: photos.indoorPool,
    images: [
      photos.indoorPool,
      photos.bungalow2,
      photos.gardenPath,
      photos.lobby,
      photos.gardenPool,
    ],
    from: 185,
    capacity: "5 guests",
    bed: "2 king + 1 twin",
    amenities: ["Two bedrooms", "Full kitchen", "Long-stay rates"],
    note: "Generous private space for families and extended stays.",
  },
] as const;

export const roomBySlug = (slug: string) => ROOMS.find((r) => r.slug === slug);
