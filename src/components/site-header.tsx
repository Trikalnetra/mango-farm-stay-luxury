import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Stays", to: "/stays" as const },
  { label: "Celebrations", to: "/celebrations" as const },
  { label: "The Orchard", to: "/orchard" as const },
  { label: "Gallery", to: "/gallery" as const },
  { label: "Journal", to: "/journal" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !transparent || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        solid ? "bg-forest-deep/95 backdrop-blur border-b border-ivory/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10 md:py-6">
        <Link to="/" className="flex items-center gap-3 text-ivory min-w-0">
          <span className="grid h-9 w-9 md:h-10 md:w-10 shrink-0 place-items-center border border-gold/60 text-gold font-serif text-lg md:text-xl italic">
            M
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-serif text-base md:text-lg tracking-wide truncate">
              Mango Farm Stay
            </span>
            <span className="text-[0.55rem] md:text-[0.6rem] uppercase tracking-[0.28em] text-gold-soft">
              Resort · Telangana
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-[0.7rem] uppercase tracking-[0.28em] text-ivory/85">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/reserve"
            className="hidden md:inline-flex items-center justify-center border border-gold text-ivory hover:bg-gold hover:text-forest-deep transition-colors px-6 py-3 text-[0.7rem] uppercase tracking-[0.3em]"
          >
            Reserve
          </Link>

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="lg:hidden grid h-10 w-10 place-items-center text-ivory border border-ivory/25"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[80] lg:hidden transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/70 transition-opacity duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          style={{ backgroundColor: "var(--forest-deep, #0f2a1d)" }}
          className={`absolute right-0 top-0 h-full w-[86%] max-w-sm text-ivory shadow-2xl transition-transform duration-500 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-ivory/10">
            <span className="font-serif text-lg tracking-wide">Menu</span>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center border border-ivory/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav
            style={{ backgroundColor: "var(--forest-deep, #0f2a1d)" }}
            className="flex flex-col px-6 py-8 gap-1"
          >
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-4 border-b border-ivory/10 font-serif text-2xl hover:text-gold transition-colors"
                activeProps={{ className: "text-gold" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/reserve"
              className="mt-8 inline-flex items-center justify-center bg-gold text-forest-deep px-6 py-4 text-[0.7rem] uppercase tracking-[0.3em]"
            >
              Reserve Your Stay
            </Link>
          </nav>
        </div>
      </div>

    </header>
  );
}
