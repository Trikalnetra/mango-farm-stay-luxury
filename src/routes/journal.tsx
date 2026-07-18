import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Notes from Mango Farm Stay" },
      {
        name: "description",
        content:
          "Slow reading from the orchard — seasonal recipes, wedding stories and quiet essays from the resort team.",
      },
      { property: "og:title", content: "Journal — Mango Farm Stay" },
      { property: "og:image", content: IMG.aframeInterior },
      { property: "og:description", content: 'Slow reading from the orchard — seasonal recipes, wedding stories and essays from the resort team.' },
      { property: "og:url", content: '/journal' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
  component: JournalPage,
});

const posts = [
  {
    img: IMG.mandap,
    tag: "Weddings",
    date: "May 2026",
    title: "A pastel haldi under six hundred yards of drape",
    excerpt:
      "How we translated a Pinterest board into a real morning — from the drape colours to the flatware on the breakfast tables.",
  },
  {
    img: IMG.aframeInterior,
    tag: "Design",
    date: "April 2026",
    title: "Why we build A-frames, and how we furnish them",
    excerpt:
      "The material choices behind our signature cottage — cedar, terracotta, hand-thrown ceramics, and just enough light.",
  },
  {
    img: IMG.poolClassic,
    tag: "Seasons",
    date: "March 2026",
    title: "The mango calendar, month by month",
    excerpt:
      "When to visit for flowering, for green mango pickles, for the first sweet Kesar of the year.",
  },
  {
    img: IMG.garden,
    tag: "Slow Living",
    date: "February 2026",
    title: "Ten quiet things to do at the orchard",
    excerpt:
      "Filter coffee at sunrise, a swim before lunch, a slow walk between the rows — a guest's guide to doing very little, beautifully.",
  },
  {
    img: IMG.villa,
    tag: "Recipes",
    date: "January 2026",
    title: "Aam ka meetha — our kitchen's mango preserve",
    excerpt:
      "The recipe our head chef uses through the season, and the way it appears on your breakfast toast.",
  },
  {
    img: IMG.aframeFront,
    tag: "Stories",
    date: "December 2025",
    title: "Building the first A-frame",
    excerpt:
      "A short essay on choosing the site, the timber, and the moment the first cottage stood up in the rain.",
  },
];

function JournalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.aframeInterior}
        eyebrow="Journal"
        title={
          <>
            Slow reading
            <br />
            <em className="italic text-gold-soft">from the orchard.</em>
          </>
        }
        subtitle="Seasonal recipes, wedding stories and quiet essays from the resort team."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 md:px-10">
          <div className="grid gap-10 md:gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <article key={p.title} className="group flex flex-col">
                <Link to="/journal" className="block overflow-hidden">
                  <img
                    src={p.img}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                </Link>
                <div className="mt-5 flex items-center gap-3 text-[0.6rem] uppercase tracking-[0.28em]">
                  <span className="text-gold">{p.tag}</span>
                  <span className="h-1 w-1 rounded-full bg-forest-deep/30" />
                  <span className="text-muted-foreground">{p.date}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl md:text-2xl leading-snug group-hover:text-gold transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.excerpt}
                </p>
                <Link
                  to="/journal"
                  className="mt-4 self-start text-[0.65rem] uppercase tracking-[0.3em] text-forest-deep border-b border-forest-deep/40 pb-1 hover:border-gold hover:text-gold transition-colors"
                >
                  Read Essay
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
