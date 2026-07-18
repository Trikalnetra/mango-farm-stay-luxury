import { testimonials } from "@/lib/gallery";

export function SectionTestimonials() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow eyebrow-line justify-center">Guest Notes</span>
          <h2 className="mt-6 font-serif text-3xl md:text-5xl leading-[1.15]">
            Kind words from
            <br />
            <em className="italic text-forest">under the mango trees.</em>
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between bg-ivory border border-border p-6 md:p-8 h-full"
            >
              <div className="text-gold font-serif text-4xl leading-none">“</div>
              <blockquote className="mt-2 font-serif italic text-lg md:text-xl leading-snug text-forest-deep">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border">
                <div className="font-serif text-base text-forest-deep">{t.name}</div>
                <div className="text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground mt-1">
                  {t.context}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
