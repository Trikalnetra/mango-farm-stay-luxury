import type { ReactNode } from "react";

export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  children,
  height = "tall",
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  height?: "short" | "tall";
}) {
  const h =
    height === "short"
      ? "min-h-[60svh] md:min-h-[70svh]"
      : "min-h-[80svh] md:min-h-[92svh]";
  return (
    <section className={`relative w-full ${h}`}>
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/40 to-forest-deep/90" />
      <div className={`relative z-10 mx-auto flex ${h} max-w-7xl flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-24`}>
        <span className="eyebrow eyebrow-line text-gold-soft">{eyebrow}</span>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
