import { Play } from "lucide-react";
import { reels } from "@/lib/gallery";
import { Link } from "@tanstack/react-router";

export function SectionReels() {
  return (
    <section className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow eyebrow-line !text-gold-soft">Reels</span>
            <h2 className="mt-6 font-serif text-3xl md:text-5xl leading-[1.15]">
              A moving portrait of
              <br />
              <em className="italic text-gold-soft">the property.</em>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="text-[0.7rem] uppercase tracking-[0.3em] text-gold-soft border-b border-gold pb-1 hover:text-gold transition-colors"
          >
            All Photos & Reels →
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:gap-6 grid-cols-2 lg:grid-cols-4">
          {reels.map((r) => (
            <button
              key={r.title}
              type="button"
              className="group relative aspect-[9/16] overflow-hidden bg-ivory/5 border border-ivory/10 text-left"
            >
              <img
                src={r.poster}
                alt={r.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />
              <div className="absolute top-3 right-3 text-[0.6rem] uppercase tracking-[0.24em] bg-forest-deep/70 text-ivory px-2 py-1">
                {r.duration}
              </div>
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 md:h-16 md:w-16 place-items-center rounded-full bg-gold/90 text-forest-deep transition-transform duration-500 group-hover:scale-110">
                  <Play className="h-5 w-5 md:h-6 md:w-6 fill-current" />
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <div className="font-serif text-base md:text-lg leading-snug">
                  {r.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
