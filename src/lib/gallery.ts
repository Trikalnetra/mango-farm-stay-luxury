import img2 from "@/assets/gallery/img_2.webp.asset.json";
import img3 from "@/assets/gallery/img_3.webp.asset.json";
import img4 from "@/assets/gallery/img_4.webp.asset.json";
import img5 from "@/assets/gallery/img_5.webp.asset.json";
import img6 from "@/assets/gallery/img_6.webp.asset.json";
import img7 from "@/assets/gallery/img_7.webp.asset.json";
import img8 from "@/assets/gallery/img_8.webp.asset.json";
import img9 from "@/assets/gallery/img_9.webp.asset.json";
import img10 from "@/assets/gallery/img_10.webp.asset.json";
import img11 from "@/assets/gallery/img_11.webp.asset.json";

export const IMG = {
  aframeFront: img8.url,
  aframeYellow: img7.url,
  aframeInterior: img6.url,
  aframeLoft: img11.url,
  villa: img5.url,
  poolBranded: img3.url,
  poolClassic: img2.url,
  mandap: img4.url,
  entrance: img10.url,
  garden: img9.url,
};

export type GalleryItem = {
  src: string;
  alt: string;
  category: "Stays" | "Pool" | "Celebrations" | "Grounds";
  span?: "tall" | "wide";
};

export const galleryItems: GalleryItem[] = [
  { src: IMG.aframeFront, alt: "A-frame cottage with glass façade", category: "Stays", span: "tall" },
  { src: IMG.poolBranded, alt: "Swimming pool with resort signage", category: "Pool", span: "wide" },
  { src: IMG.mandap, alt: "Wedding mandap under pastel drapes", category: "Celebrations", span: "tall" },
  { src: IMG.aframeInterior, alt: "A-frame cottage interior", category: "Stays" },
  { src: IMG.poolClassic, alt: "Poolside under mango trees", category: "Pool" },
  { src: IMG.aframeYellow, alt: "A-frame cottage with amber accents", category: "Stays" },
  { src: IMG.villa, alt: "Poolside pavilion villa", category: "Stays", span: "wide" },
  { src: IMG.entrance, alt: "Open-air pavilion at entrance", category: "Grounds" },
  { src: IMG.garden, alt: "Tropical garden pathway", category: "Grounds", span: "tall" },
  { src: IMG.aframeLoft, alt: "Double-height A-frame loft interior", category: "Stays" },
];

export const reels = [
  {
    poster: IMG.mandap,
    title: "A haldi morning under pastel drapes",
    duration: "0:32",
  },
  {
    poster: IMG.aframeFront,
    title: "First light on the A-frames",
    duration: "0:24",
  },
  {
    poster: IMG.poolClassic,
    title: "Pool o'clock, mango season",
    duration: "0:18",
  },
  {
    poster: IMG.garden,
    title: "A slow walk through the orchard",
    duration: "0:41",
  },
];

export const testimonials = [
  {
    quote:
      "Located amid a mango farm, it is very pleasant and quiet from the urban hurry. Recommended for family and events — a truly unique property.",
    name: "Praveen K.",
    context: "Family stay · 3 nights",
  },
  {
    quote:
      "We hosted our engagement here and every detail was thought through — from the mandap drapes to the plated dinner under the trees.",
    name: "Ananya & Rohit",
    context: "Engagement · 180 guests",
  },
  {
    quote:
      "The A-frame cottages are magical at dusk. Waking up to birdsong and mangoes on the tree was the reset we needed.",
    name: "Meera S.",
    context: "Weekend getaway",
  },
  {
    quote:
      "Our corporate offsite was seamless. The team runs the property with real warmth and the food kept everyone talking for weeks.",
    name: "Karthik R.",
    context: "Corporate offsite · 60 pax",
  },
];
