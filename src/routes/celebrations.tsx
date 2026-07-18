import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/celebrations")({
  head: () => ({
    meta: [
      { title: "Celebrations & Weddings — Mango Farm Stay" },
      {
        name: "description",
        content:
          "Weddings, haldis, birthdays and corporate offsites hosted amid a working mango orchard. Lawns that seat up to 300, full-service catering and décor.",
      },
      { property: "og:title", content: "Celebrations at Mango Farm Stay" },
      { property: "og:image", content: IMG.mandap },
      { property: "og:description", content: 'Weddings, haldis and offsites amid a working mango orchard, with lawns for up to 300 guests.' },
      { property: "og:url", content: '/celebrations' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/celebrations" }],
  }),
  component: CelebrationsPage,
});

const occasions = [
  { name: "Weddings", copy: "Two- to three-day weddings with mandap, sangeet and reception areas across the property." },
  { name: "Haldi & Mehendi", copy: "Bright morning ceremonies under drapes with breakfast tables tucked into the orchard." },
  { name: "Engagement & Anniversaries", copy: "Intimate seated dinners with candlelight, cake and a lantern-lit lawn." },
  { name: "Birthdays & Baby Showers", copy: "Themed setups on the pool deck or garden, from 20 to 150 guests." },
  { name: "Corporate Offsites", copy: "Full property buyouts with breakout lawns, a working room and outdoor dining." },
  { name: "Milestone Celebrations", copy: "Anniversaries, retirements and family reunions with full hospitality." },
];

function CelebrationsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.mandap}
        eyebrow="Celebrations"
        title={
          <>
            The whole story,
            <br />
            <em className="italic text-gold-soft">under one canopy.</em>
          </>
        }
        subtitle="From intimate haldi mornings to full three-day weddings, our team hosts every kind of celebration with quiet, precise hospitality."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 md:gap-16 px-6 py-16 md:py-24 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <span className="eyebrow eyebrow-line">The Venue</span>
            <h2 className="mt-6 font-serif text-3xl md:text-5xl leading-tight">
              A property
              <br />
              <em className="italic text-forest">designed to host.</em>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-[15px] leading-[1.9] text-muted-foreground">
            <p>
              Our celebration lawns comfortably seat up to 300 guests, with a
              covered pavilion, dressing suites, and an all-weather back-up plan.
              A dedicated events team walks with you from first enquiry to send-off.
            </p>
            <div className="grid grid-cols-3 gap-4 md:gap-6 border-t border-border pt-8">
              {[
                { k: "300", v: "Seated Capacity" },
                { k: "6 Acres", v: "Event Grounds" },
                { k: "12", v: "On-site Rooms" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-serif text-2xl md:text-3xl text-forest-deep">{s.k}</div>
                  <div className="mt-2 text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 md:px-10">
          <span className="eyebrow eyebrow-line">Occasions</span>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight max-w-2xl">
            Every occasion, <em className="italic text-forest">handled.</em>
          </h2>
          <div className="mt-12 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((o, i) => (
              <div key={o.name} className="bg-ivory border border-border p-6 md:p-8">
                <div className="text-gold font-serif text-lg">0{i + 1}</div>
                <h3 className="mt-3 font-serif text-xl md:text-2xl">{o.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {o.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-forest-deep text-ivory">
        <img
          src={IMG.mandap}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 md:py-28 text-center md:px-10">
          <span className="eyebrow eyebrow-line !text-gold-soft justify-center">
            Let's Plan
          </span>
          <h2 className="mt-6 font-serif text-3xl md:text-5xl leading-tight">
            Share your date. <br />
            <em className="italic text-gold-soft">We'll build the day.</em>
          </h2>
          <Link
            to="/contact"
            className="btn-luxe-solid mt-8 inline-flex"
            style={{ background: "var(--gold)", color: "var(--forest-deep)", borderColor: "var(--gold)" }}
          >
            Plan Your Celebration
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
