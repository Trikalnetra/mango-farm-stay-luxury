import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/orchard")({
  head: () => ({
    meta: [
      { title: "The Orchard — Mango Farm Stay" },
      {
        name: "description",
        content:
          "A working six-acre mango grove in Inavolu — with a spring-fed pool, celebration lawns and slow, sun-dappled walks between the trees.",
      },
      { property: "og:title", content: "The Orchard — Mango Farm Stay" },
      { property: "og:image", content: IMG.garden },
      { property: "og:description", content: 'A working six-acre mango grove with a spring-fed pool, celebration lawns and slow walks between the trees.' },
      { property: "og:url", content: '/orchard' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/orchard" }],
  }),
  component: OrchardPage,
});

const chapters = [
  {
    img: IMG.garden,
    eyebrow: "The Grounds",
    title: "Six acres of working mango grove.",
    copy: "Rows of Kesar and Banganapalli trees, palms lining the drive, and hidden pockets of heliconia and ferns. Guests are welcome to walk the orchard at their own pace.",
  },
  {
    img: IMG.poolBranded,
    eyebrow: "The Pool",
    title: "A spring-fed pool under the canopy.",
    copy: "Our tiled swimming pool sits beside the pavilion, sheltered by mango branches. Fresh towels, poolside lunch and shaded loungers throughout the day.",
  },
  {
    img: IMG.entrance,
    eyebrow: "The Pavilion",
    title: "An open-air heart of the property.",
    copy: "A terracotta-roofed pavilion where guests gather — for filter coffee at sunrise, buffet lunches under fans, and cocktail hour before dinner.",
  },
  {
    img: IMG.poolClassic,
    eyebrow: "The Retreat",
    title: "Long shadows, honeyed light.",
    copy: "Our brief is quiet. No loud bars, no clatter — only the sound of the orchard, the pool and the trees moving in the evening breeze.",
  },
];

function OrchardPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.garden}
        eyebrow="The Orchard"
        title={
          <>
            A working grove,
            <br />
            <em className="italic text-gold-soft">a private retreat.</em>
          </>
        }
        subtitle="Six acres of mango trees, a spring-fed pool, and celebration lawns tucked into the countryside near Hanamkonda."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 md:px-10 space-y-20 md:space-y-28">
          {chapters.map((c, i) => (
            <div
              key={c.title}
              className="grid gap-8 md:gap-16 md:grid-cols-12 items-center"
            >
              <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={c.img}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <span className="eyebrow eyebrow-line">{c.eyebrow}</span>
                <h2 className="mt-5 font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
                  {c.title}
                </h2>
                <p className="mt-5 text-[15px] leading-[1.9] text-muted-foreground">
                  {c.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
