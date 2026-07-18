import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { z } from "zod";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { findCottage, formatINR } from "@/lib/cottages";

const searchSchema = z.object({
  in: z.string(),
  out: z.string(),
  g: z.coerce.number().int().min(1).default(2),
  m: z.enum(["deposit", "full"]),
  amt: z.coerce.number().int().min(0),
});

export const Route = createFileRoute("/reserve/$cottage/confirm")({
  validateSearch: (s) => searchSchema.parse(s),
  loader: ({ params }) => {
    const cottage = findCottage(params.cottage);
    if (!cottage) throw notFound();
    return { cottage };
  },
  head: () => ({
    meta: [
      { title: "Booking Confirmed — Mango Farm Stay" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Confirm,
});

function orderRef() {
  return "MFS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

function Confirm() {
  const { cottage } = Route.useLoaderData();
  const { in: checkIn, out: checkOut, g, m, amt } = Route.useSearch();
  const ref = orderRef();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-6 pt-40 pb-24 md:px-10 text-center">
        <span className="eyebrow eyebrow-line justify-center">Reservation Held</span>
        <h1 className="mt-8 font-serif text-4xl md:text-6xl leading-tight">
          Thank you.
          <br />
          <em className="italic text-forest">Your cottage is on hold.</em>
        </h1>
        <p className="mt-6 text-[15px] leading-[1.9] text-muted-foreground max-w-xl mx-auto">
          A confirmation has been prepared for {cottage.name}. This is a demo
          experience — no real payment has been processed.
        </p>

        <div className="mt-12 border border-gold/40 bg-ivory/60 p-8 md:p-10 text-left space-y-4">
          <Row k="Reference" v={ref} />
          <Row k="Cottage" v={cottage.name} />
          <Row k="Check-in" v={new Date(checkIn).toDateString()} />
          <Row k="Check-out" v={new Date(checkOut).toDateString()} />
          <Row k="Guests" v={String(g)} />
          <Row k="Payment" v={m === "deposit" ? "25% Deposit" : "Paid in Full"} />
          <div className="border-t border-forest-deep/20 pt-4 flex justify-between items-baseline">
            <span className="text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground">
              Amount charged (demo)
            </span>
            <span className="font-serif text-2xl text-forest-deep">{formatINR(amt)}</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-luxe">
            Return Home
          </Link>
          <Link to="/reserve" className="btn-luxe-solid">
            Book Another Cottage
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground">
        {k}
      </span>
      <span className="text-forest-deep font-medium text-right">{v}</span>
    </div>
  );
}
