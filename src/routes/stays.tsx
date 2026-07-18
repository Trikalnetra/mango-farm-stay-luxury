import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/stays")({
  head: () => ({
    meta: [
      { title: "Stays — Mango Farm Stay Resort" },
      {
        name: "description",
        content:
          "A-frame cottages, a pool villa and warm farm suites — three considered ways to rest inside a working mango orchard in Telangana.",
      },
      { property: "og:title", content: "Stays — Mango Farm Stay Resort" },
      { property: "og:image", content: IMG.aframeFront },
      { property: "og:description", content: 'Three considered ways to rest inside a working mango orchard — A-frame cottages, a pool villa and warm farm suites.' },
      { property: "og:url", content: '/stays' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/stays" }],
  }),
  component: StaysPage,
});

const stays = [
  {
    name: "The A-Frame Cottage",
    img: IMG.aframeYellow,
    interior: IMG.aframeInterior,
    price: "From ₹6,500 / night",
    sleeps: "Sleeps 2 + 1",
    copy: "Standout triangular cottages with cedar interiors, skylights over the orchard canopy and private decks that catch the morning sun. Our signature stay.",
    features: ["King bed", "Private deck", "Rain shower", "Orchard view", "AC & fan"],
  },
  {
    name: "The Pool Villa",
    img: IMG.villa,
    interior: IMG.poolBranded,
    price: "From ₹13,000 / night",
    sleeps: "Sleeps 4",
    copy: "A private-pool residence with pitched terracotta roofs, an outdoor lounge and full glass doors opening onto a tropical garden. Ideal for a family or two couples.",
    features: ["Two bedrooms", "Private pool", "Outdoor lounge", "Kitchenette", "Poolside dining"],
  },
  {
    name: "The Farm Suite",
    img: IMG.aframeLoft,
    interior: IMG.aframeInterior,
    price: "From ₹8,500 / night",
    sleeps: "Sleeps 2 + 2",
    copy: "A warm double-height wooden loft tucked between mango trees — hammocks, hand-woven textiles and lantern-lit evenings. Our most romantic room.",
    features: ["Loft bedroom", "Living area", "Reading nook", "Bathtub", "Balcony"],
  },
];

function StaysPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.aframeYellow}
        eyebrow="Our Stays"
        title={
          <>
            Three ways
            <br />
            <em className="italic text-gold-soft">to rest.</em>
          </>
        }
        subtitle="Every cottage is hand-detailed — cedar interiors, quiet linens, and windows that open onto the orchard canopy."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 md:px-10 space-y-20 md:space-y-32">
          {stays.map((s, i) => (
            <article
              key={s.name}
              className="grid gap-8 md:gap-14 md:grid-cols-12 items-center"
            >
              <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="relative">
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <img
                    src={s.interior}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="hidden md:block absolute -bottom-8 -right-8 w-48 h-48 lg:w-64 lg:h-64 object-cover border-4 border-ivory shadow-xl"
                  />
                </div>
              </div>
              <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <span className="eyebrow eyebrow-line">0{i + 1} · {s.sleeps}</span>
                <h2 className="mt-5 font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
                  {s.name}
                </h2>
                <div className="mt-3 text-[0.7rem] uppercase tracking-[0.3em] text-gold">
                  {s.price}
                </div>
                <p className="mt-5 text-[15px] leading-[1.9] text-muted-foreground">
                  {s.copy}
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-forest-deep">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-gold shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-luxe-solid mt-8 inline-flex">
                  Enquire About This Stay
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
