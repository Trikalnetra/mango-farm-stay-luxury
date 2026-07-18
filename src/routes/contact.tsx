import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { BookingForm } from "@/components/booking-form";
import { IMG } from "@/lib/gallery";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Reserve & Enquire — Mango Farm Stay" },
      {
        name: "description",
        content:
          "Enquire about stays, day-visits and full-property bookings at Mango Farm Stay Resort. Our team responds within one working day.",
      },
      { property: "og:title", content: "Reserve — Mango Farm Stay" },
      { property: "og:image", content: IMG.villa },
      { property: "og:description", content: 'Enquire about stays, day-visits and full-property bookings. Our team responds within one working day.' },
      { property: "og:url", content: '/contact' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.villa}
        eyebrow="Reserve"
        title={
          <>
            Your table is waiting
            <br />
            <em className="italic text-gold-soft">under the mango trees.</em>
          </>
        }
        subtitle="Share your dates and we'll write back within a day with availability, tariffs and a tailored proposal."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 md:gap-16 px-6 py-16 md:py-24 md:grid-cols-12 md:px-10">
          <aside className="md:col-span-5 space-y-8">
            <div>
              <span className="eyebrow eyebrow-line">Contact</span>
              <h2 className="mt-5 font-serif text-3xl md:text-4xl leading-tight">
                We reply within
                <br />
                <em className="italic text-forest">one working day.</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.9] text-muted-foreground">
                Whether you're planning a weekend stay or a three-day wedding, we
                tailor every enquiry by hand. Share as much or as little as you'd
                like — we'll take it from there.
              </p>
            </div>
            <ul className="space-y-6">
              <ContactRow
                icon={<Phone className="h-4 w-4" />}
                label="Reservations"
                value="+91 90000 00000"
                href="tel:+919000000000"
              />
              <ContactRow
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value="stay@mangofarm.in"
                href="mailto:stay@mangofarm.in"
              />
              <ContactRow
                icon={<MapPin className="h-4 w-4" />}
                label="Address"
                value={
                  <>
                    Ussthepudem Road, Inavolu,
                    <br />
                    Hanamkonda, Telangana 506301
                  </>
                }
              />
            </ul>
            <div className="border-t border-border pt-6">
              <div className="eyebrow eyebrow-line">Hours</div>
              <p className="mt-4 text-sm text-muted-foreground">
                Reservations desk · 8am – 9pm (IST), every day.
                <br />
                In-house hospitality · 24 / 7.
              </p>
            </div>
          </aside>
          <div className="md:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center border border-gold/60 text-gold">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 font-serif text-lg md:text-xl text-forest-deep break-words">
          {value}
        </div>
      </div>
    </div>
  );
  return (
    <li>
      {href ? (
        <a href={href} className="block group hover:text-gold transition-colors">
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  );
}
