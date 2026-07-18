import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { findCottage, formatINR } from "@/lib/cottages";

export const Route = createFileRoute("/reserve/$cottage")({
  loader: ({ params }) => {
    const cottage = findCottage(params.cottage);
    if (!cottage) throw notFound();
    return { cottage };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Cottage not found — Mango Farm Stay" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const c = loaderData.cottage;
    return {
      meta: [
        { title: `${c.name} — Reserve at Mango Farm Stay` },
        { name: "description", content: c.tagline },
        { property: "og:title", content: `${c.name} — Mango Farm Stay` },
        { property: "og:description", content: c.tagline },
        { property: "og:type", content: "product" },
        { property: "og:image", content: c.hero },
        { property: "og:url", content: `/reserve/${c.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/reserve/${c.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LodgingBusiness",
            name: `${c.name} — Mango Farm Stay`,
            description: c.description,
            image: c.hero,
            priceRange: `${formatINR(c.price)}/night`,
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-6 py-40 text-center">
        <h1 className="font-serif text-4xl">Cottage not found</h1>
        <Link to="/reserve" className="mt-8 inline-block btn-luxe-solid">
          Back to Reserve
        </Link>
      </div>
      <SiteFooter />
    </div>
  ),
  component: CottageReserve,
});

function todayISO(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function CottageReserve() {
  const { cottage } = Route.useLoaderData();
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState(todayISO(1));
  const [checkOut, setCheckOut] = useState(todayISO(3));
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState<string | null>(null);

  const nights = useMemo(() => {
    const a = new Date(checkIn).getTime();
    const b = new Date(checkOut).getTime();
    const n = Math.round((b - a) / 86400000);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [checkIn, checkOut]);

  const total = nights * cottage.price;
  const deposit = Math.round(total * 0.25);

  const handlePayment = (mode: "deposit" | "full") => {
    if (nights <= 0) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError(null);
    navigate({
      to: "/reserve/$cottage/confirm",
      params: { cottage: cottage.slug },
      search: {
        in: checkIn,
        out: checkOut,
        g: guests,
        m: mode,
        amt: mode === "deposit" ? deposit : total,
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-6 pt-32 md:pt-40 md:px-10">
        <Link
          to="/reserve"
          className="text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground hover:text-gold transition-colors"
        >
          ← All Cottages
        </Link>

        <div className="mt-8 grid gap-10 md:gap-16 md:grid-cols-12">
          {/* Left: media + info */}
          <div className="md:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              <img
                src={cottage.hero}
                alt={cottage.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 md:gap-3">
              {cottage.gallery.map((g: string) => (
                <img
                  key={g}
                  src={g}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              ))}

            </div>

            <div className="mt-10">
              <span className="eyebrow eyebrow-line">Cottage</span>
              <h1 className="mt-6 font-serif text-3xl md:text-5xl leading-tight">
                {cottage.name}
              </h1>
              <p className="mt-4 text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                From {formatINR(cottage.price)} / night · {cottage.capacity}
              </p>
              <p className="mt-6 text-[15px] leading-[1.9] text-muted-foreground max-w-2xl">
                {cottage.description}
              </p>

              <h2 className="mt-10 font-serif text-2xl">Amenities</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm max-w-2xl">
                {cottage.amenities.map((a: string) => (
                  <li key={a} className="flex items-center gap-3 text-forest-deep">
                    <span className="h-1 w-1 rounded-full bg-gold shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: booking widget */}
          <aside className="md:col-span-5">
            <div className="md:sticky md:top-32 border border-border bg-card p-6 md:p-8 space-y-5">
              <h2 className="font-serif text-2xl">Select your dates</h2>

              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-2">
                  <span className="text-[0.62rem] uppercase tracking-[0.28em] text-forest-deep/80">
                    Check-in
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    min={todayISO()}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border-b border-forest-deep/25 bg-transparent py-3 px-1 text-sm outline-none focus:border-gold"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[0.62rem] uppercase tracking-[0.28em] text-forest-deep/80">
                    Check-out
                  </span>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border-b border-forest-deep/25 bg-transparent py-3 px-1 text-sm outline-none focus:border-gold"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-[0.62rem] uppercase tracking-[0.28em] text-forest-deep/80">
                  Guests
                </span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                  className="w-full border-b border-forest-deep/25 bg-transparent py-3 px-1 text-sm outline-none focus:border-gold"
                />
              </label>

              <div className="border-t border-border pt-5 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {formatINR(cottage.price)} × {nights || 0} night{nights === 1 ? "" : "s"}
                  </span>
                  <span>{formatINR(total)}</span>
                </div>
                <div className="flex justify-between text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground pt-1">
                  <span>Deposit (25%)</span>
                  <span>{formatINR(deposit)}</span>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs text-destructive">
                  {error}
                </p>
              )}

              <div className="grid gap-3">
                <button
                  onClick={() => handlePayment("deposit")}
                  className="btn-luxe-solid w-full"
                  style={{
                    background: "var(--gold)",
                    color: "var(--forest-deep)",
                    borderColor: "var(--gold)",
                  }}
                >
                  Pay Deposit · {formatINR(deposit)}
                </button>
                <button
                  onClick={() => handlePayment("full")}
                  className="btn-luxe w-full"
                >
                  Pay in Full · {formatINR(total)}
                </button>
              </div>

              <p className="text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground text-center">
                Demo · No real payment processed
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="mt-24">
        <SiteFooter />
      </div>
    </div>
  );
}
