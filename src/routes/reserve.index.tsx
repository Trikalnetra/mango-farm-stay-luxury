import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { cottages, formatINR } from "@/lib/cottages";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/reserve/")({
  head: () => ({
    meta: [
      { title: "Reserve Your Stay — Mango Farm Stay" },
      {
        name: "description",
        content:
          "Choose from A-frame cottages, a private pool villa or the Farm Suite. Select your dates and reserve with a deposit or pay in full.",
      },
      { property: "og:title", content: "Reserve — Mango Farm Stay" },
      {
        property: "og:description",
        content:
          "Pick your cottage, dates and guests. Reserve with a 25% deposit or pay in full — everything is a demo.",
      },
      { property: "og:image", content: IMG.villa },
      { property: "og:url", content: "/reserve" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/reserve" }],
  }),
  component: ReserveIndex,
});

function ReserveIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.villa}
        eyebrow="Reserve"
        title={
          <>
            Choose your
            <br />
            <em className="italic text-gold-soft">cottage.</em>
          </>
        }
        subtitle="Pick a stay, choose your dates, and reserve with a 25% deposit or pay in full. This is a demo — no payment is actually processed."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20 md:px-10">
          <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {cottages.map((c) => (
              <article key={c.slug} className="group flex flex-col bg-card">
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img
                    src={c.hero}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                  <h2 className="font-serif text-xl md:text-2xl">{c.name}</h2>
                  <div className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                    From {formatINR(c.price)} / night
                  </div>
                  <div className="text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                    {c.capacity} · {c.bed}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {c.tagline}
                  </p>
                  <Link
                    to="/reserve/$cottage"
                    params={{ cottage: c.slug }}
                    className="mt-2 self-start text-[0.7rem] uppercase tracking-[0.3em] text-forest-deep border-b border-gold pb-1 hover:text-gold transition-colors"
                  >
                    Select Dates →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground">
            Demo experience · No real payment is captured
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
