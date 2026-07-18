import { IMG } from "./gallery";

export type Cottage = {
  slug: "a-frame" | "pool-villa" | "farm-suite";
  name: string;
  tagline: string;
  price: number; // per night INR
  capacity: string;
  bed: string;
  hero: string;
  gallery: string[];
  amenities: string[];
  description: string;
};

export const cottages: Cottage[] = [
  {
    slug: "a-frame",
    name: "A-Frame Cottage",
    tagline: "Cedar-clad triangular cottage under the orchard canopy.",
    price: 6500,
    capacity: "2 guests · 1 bed",
    bed: "King bed",
    hero: IMG.aframeYellow,
    gallery: [IMG.aframeYellow, IMG.aframeFront, IMG.aframeInterior, IMG.aframeLoft],
    amenities: [
      "Private deck",
      "Skylight over bed",
      "Air-conditioned",
      "Rain shower",
      "In-room tea service",
      "Shared pool access",
    ],
    description:
      "A standout triangular cottage with skylights framing the mango canopy. Handcrafted cedar interiors, a private deck for sunrise coffee, and a two-minute walk to the resort pool.",
  },
  {
    slug: "pool-villa",
    name: "Pool Villa",
    tagline: "Private-pool residence with pitched terracotta roofs.",
    price: 13000,
    capacity: "4 guests · 2 beds",
    bed: "King + Queen",
    hero: IMG.villa,
    gallery: [IMG.villa, IMG.poolBranded, IMG.poolClassic, IMG.garden],
    amenities: [
      "Private plunge pool",
      "Outdoor lounge",
      "Full glass garden doors",
      "Kitchenette",
      "Butler on call",
      "Complimentary breakfast",
    ],
    description:
      "A generous villa opening entirely to the garden. Terracotta-roofed pavilions, a private plunge pool, and an outdoor lounge made for long, lantern-lit evenings.",
  },
  {
    slug: "farm-suite",
    name: "Farm Suite",
    tagline: "Warm wood pavilion tucked between mango trees.",
    price: 8500,
    capacity: "2 guests · 1 bed",
    bed: "King bed",
    hero: IMG.aframeInterior,
    gallery: [IMG.aframeInterior, IMG.aframeLoft, IMG.garden, IMG.entrance],
    amenities: [
      "Hammock deck",
      "Hand-woven textiles",
      "Reading nook",
      "Air-conditioned",
      "Rain shower",
      "Breakfast in orchard",
    ],
    description:
      "A love-letter of a suite, tucked between mango trees. Hand-woven textiles, a hammock deck, and lantern-lit evenings for two.",
  },
];

export function findCottage(slug: string): Cottage | undefined {
  return cottages.find((c) => c.slug === slug);
}

export function formatINR(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
