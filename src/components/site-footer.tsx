import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-forest-deep text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 md:px-10 md:py-20">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border border-gold/60 text-gold font-serif text-xl italic">
              M
            </span>
            <span className="font-serif text-xl tracking-wide">Mango Farm Stay Resort</span>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
            A hidden orchard escape in Inavolu — private A-frame cottages, a
            spring-fed pool, and a full-service celebration venue for life's
            brightest moments.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-[0.65rem] uppercase tracking-[0.28em]">
            {[
              { label: "Stays", to: "/stays" as const },
              { label: "Celebrations", to: "/celebrations" as const },
              { label: "Gallery", to: "/gallery" as const },
              { label: "Journal", to: "/journal" as const },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="border-b border-ivory/20 pb-1 hover:text-gold hover:border-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow eyebrow-line !text-gold-soft">Visit</div>
          <p className="mt-5 text-sm leading-relaxed text-ivory/70">
            Ussthepudem Road, Inavolu,
            <br />
            Hanamkonda, Telangana 506301
          </p>
        </div>
        <div>
          <div className="eyebrow eyebrow-line !text-gold-soft">Reservations</div>
          <p className="mt-5 text-sm leading-relaxed text-ivory/70">
            +91 90000 00000
            <br />
            stay@mangofarm.in
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center justify-center border border-gold text-gold px-5 py-3 text-[0.65rem] uppercase tracking-[0.28em] hover:bg-gold hover:text-forest-deep transition-colors"
          >
            Enquire Now
          </Link>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-[0.6rem] uppercase tracking-[0.28em] text-ivory/50 md:px-10">
          <span>© 2026 Mango Farm Stay Resort. All rights reserved.</span>
          <span>Crafted with care · Hanamkonda, India</span>
        </div>
      </div>
    </footer>
  );
}
