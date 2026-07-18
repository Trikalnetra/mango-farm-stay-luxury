import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { SectionTestimonials } from "@/components/section-testimonials";
import { SectionReels } from "@/components/section-reels";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mango Farm Stay — A Private Orchard Resort near Hanamkonda" },
      {
        name: "description",
        content:
          "A private farm-stay resort of A-frame cottages, a spring-fed pool and celebration lawns, tucked into a working mango grove in Telangana.",
      },
      { property: "og:title", content: "Mango Farm Stay — Orchard Resort in Telangana" },
      { property: "og:description", content: "A-frame cottages, pool and celebration lawns in a working mango grove." },
      { property: "og:image", content: IMG.aframeFront },
      { name: "twitter:image", content: IMG.aframeFront },
    ],
  }),
  component: Index,
});

const stays = [
  {
    name: "A-Frame Cottage",
    img: IMG.aframeYellow,
    price: "From ₹6,500 / night",
    copy: "Standout triangular cottages with skylights over the orchard canopy — cedar interiors, private decks, and a shared pool a moment away.",
  },
  {
    name: "Pool Villa",
    img: IMG.villa,
    price: "From ₹13,000 / night",
    copy: "A private-pool residence with pitched terracotta roofs, an outdoor lounge, and full glass doors opening to a tropical garden.",
  },
  {
    name: "Farm Suite",
    img: IMG.aframeInterior,
    price: "From ₹8,500 / night",
    copy: "A warm wood pavilion tucked between mango trees — hammocks, hand-woven textiles and lantern-lit evenings for two.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />

      <PageHero
        image={IMG.aframeFront}
        eyebrow="Est. Inavolu · Telangana"
        title={
          <>
            Where mango orchards
            <br />
            <em className="italic text-gold-soft">meet quiet luxury.</em>
          </>
        }
        subtitle="A private farm-stay resort of A-frame cottages, a shimmering pool, and celebration lawns tucked into a working mango grove near Hanamkonda."
      >
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <Link
            to="/stays"
            className="btn-luxe-solid"
            style={{ borderColor: "var(--gold)", background: "var(--gold)", color: "var(--forest-deep)" }}
          >
            Explore Stays
          </Link>
          <Link to="/orchard" className="btn-luxe">
            The Property
          </Link>
        </div>
      </PageHero>

      {/* ABOUT */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 md:gap-16 px-6 py-20 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <span className="eyebrow eyebrow-line">The House</span>
            <h2 className="mt-6 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
              An orchard retreat,
              <br />
              <em className="italic text-forest">considered</em> in every detail.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-6 text-[15px] leading-[1.9] text-muted-foreground">
            <p>
              Set within a working mango farm, our resort is a soft-spoken
              counterpoint to the city — a place of long shadows, honeyed light, and
              evenings spent under trees strung with lanterns.
            </p>
            <p>
              Handcrafted A-frame cottages, a spring-fed swimming pool, open-air
              dining, and a full events lawn make it an equally graceful home for a
              weekend away or a milestone celebration for two hundred.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 md:gap-6 border-t border-border pt-8 md:pt-10">
              {[
                { k: "4.9★", v: "700+ Reviews" },
                { k: "6 Acres", v: "Mango Orchard" },
                { k: "24 / 7", v: "Hospitality" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-serif text-2xl md:text-3xl text-forest-deep">{s.k}</div>
                  <div className="mt-2 text-[0.6rem] md:text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STAYS */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow eyebrow-line">Stays</span>
              <h2 className="mt-6 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                Three ways to <em className="italic text-forest">rest.</em>
              </h2>
            </div>
            <Link
              to="/stays"
              className="text-[0.7rem] uppercase tracking-[0.3em] text-forest-deep border-b border-gold pb-1 hover:text-gold transition-colors"
            >
              View All Stays →
            </Link>
          </div>

          <div className="mt-12 md:mt-16 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {stays.map((s) => (
              <article key={s.name} className="group flex flex-col bg-card">
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                  <h3 className="font-serif text-xl md:text-2xl">{s.name}</h3>
                  <div className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                    {s.price}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {s.copy}
                  </p>
                  <Link
                    to="/reserve"
                    className="mt-2 self-start text-[0.7rem] uppercase tracking-[0.3em] text-forest-deep border-b border-forest-deep/40 pb-1 hover:border-gold hover:text-gold transition-colors"
                  >
                    Reserve
                  </Link>

                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CELEBRATIONS */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 md:gap-16 px-6 py-20 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-6 relative">
            <img
              src={IMG.mandap}
              alt="Wedding mandap at Mango Farm Stay"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-6 -right-3 md:-bottom-8 md:-right-10 hidden sm:block w-32 h-32 md:w-56 md:h-56 border border-gold p-2 md:p-3 bg-ivory">
              <img
                src={IMG.garden}
                alt="Orchard grounds"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8 flex flex-col justify-center">
            <span className="eyebrow eyebrow-line">Celebrations</span>
            <h2 className="mt-6 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
              Weddings, haldis, birthdays —
              <br />
              <em className="italic text-forest">the whole story,</em> under one canopy.
            </h2>
            <p className="mt-6 md:mt-8 text-[15px] leading-[1.9] text-muted-foreground">
              From intimate haldi mornings to full three-day weddings, our team hosts
              every kind of celebration. On-site catering, décor partners, and lawns
              that comfortably seat up to 300.
            </p>
            <ul className="mt-6 md:mt-8 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {[
                "Weddings",
                "Haldi & Mehendi",
                "Birthdays",
                "Corporate Offsites",
                "Baby Showers",
                "Anniversary Parties",
              ].map((i) => (
                <li key={i} className="flex items-center gap-3 text-forest-deep">
                  <span className="h-1 w-1 rounded-full bg-gold shrink-0" />
                  {i}
                </li>
              ))}
            </ul>
            <Link to="/celebrations" className="btn-luxe-solid mt-8 md:mt-10 self-start">
              Plan Your Event
            </Link>
          </div>
        </div>
      </section>

      <SectionTestimonials />
      <SectionReels />

      <SiteFooter />
    </div>
  );
}
