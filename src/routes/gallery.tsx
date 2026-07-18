import { useEffect, useMemo, useState, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { IMG, galleryItems, reels } from "@/lib/gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Photos, Videos & Reels · Mango Farm Stay" },
      {
        name: "description",
        content:
          "A visual walk through Mango Farm Stay — the A-frame cottages, the pool, the celebration lawns and the orchard.",
      },
      { property: "og:title", content: "Gallery — Mango Farm Stay" },
      {
        property: "og:description",
        content:
          "Photos, videos and reels from the cottages, pool, lawns and orchard.",
      },
      { property: "og:image", content: IMG.mandap },
      { property: "og:url", content: "/gallery" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Tab = "All" | "Photos" | "Reels";
type Filter = "All" | "Stays" | "Pool" | "Celebrations" | "Grounds";

type MediaItem = {
  src: string;
  alt: string;
  caption?: string;
  type: "photo" | "reel";
};

function GalleryPage() {
  const [tab, setTab] = useState<Tab>("All");
  const [filter, setFilter] = useState<Filter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(
    () => galleryItems.filter((g) => filter === "All" || g.category === filter),
    [filter],
  );

  const mediaList = useMemo<MediaItem[]>(() => {
    const photos: MediaItem[] = filteredPhotos.map((g) => ({
      src: g.src,
      alt: g.alt,
      caption: g.category,
      type: "photo",
    }));
    const reelList: MediaItem[] = reels.map((r) => ({
      src: r.poster,
      alt: r.title,
      caption: `Reel · ${r.duration}`,
      type: "reel",
    }));
    if (tab === "Photos") return photos;
    if (tab === "Reels") return reelList;
    return [...photos, ...reelList];
  }, [tab, filteredPhotos]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextMedia = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? i : (i + 1) % mediaList.length,
    );
  }, [mediaList.length]);
  const prevMedia = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? i : (i - 1 + mediaList.length) % mediaList.length,
    );
  }, [mediaList.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextMedia();
      if (e.key === "ArrowLeft") prevMedia();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, closeLightbox, nextMedia, prevMedia]);

  const openPhoto = (src: string) => {
    const idx = mediaList.findIndex((m) => m.src === src && m.type === "photo");
    if (idx >= 0) setLightboxIndex(idx);
  };
  const openReel = (poster: string) => {
    const idx = mediaList.findIndex((m) => m.src === poster && m.type === "reel");
    if (idx >= 0) setLightboxIndex(idx);
  };

  const current = lightboxIndex !== null ? mediaList[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader transparent />
      <PageHero
        image={IMG.mandap}
        eyebrow="Gallery"
        title={
          <>
            Photos, videos
            <br />
            <em className="italic text-gold-soft">and reels.</em>
          </>
        }
        subtitle="A visual walk through the property — the cottages, the pool, the lawns and the orchard."
        height="short"
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2 flex-wrap">
              {(["All", "Photos", "Reels"] as Tab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 md:px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.28em] border transition-colors ${
                    tab === t
                      ? "bg-forest-deep text-ivory border-forest-deep"
                      : "border-forest-deep/25 text-forest-deep hover:border-gold hover:text-gold"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {tab !== "Reels" && (
              <div className="flex gap-2 flex-wrap">
                {(["All", "Stays", "Pool", "Celebrations", "Grounds"] as Filter[]).map(
                  (f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`text-[0.62rem] uppercase tracking-[0.28em] pb-1 border-b transition-colors ${
                        filter === f
                          ? "text-gold border-gold"
                          : "text-forest-deep/70 border-transparent hover:text-gold"
                      }`}
                    >
                      {f}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>

          {tab !== "Reels" && (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {filteredPhotos.map((g) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => openPhoto(g.src)}
                  aria-label={`Open ${g.alt}`}
                  className={`group relative overflow-hidden bg-sand ${
                    g.span === "tall"
                      ? "row-span-2 aspect-[3/4] md:aspect-[3/5]"
                      : g.span === "wide"
                      ? "col-span-2 aspect-[16/9]"
                      : "aspect-[4/5]"
                  }`}
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-deep/0 group-hover:bg-forest-deep/25 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-[0.55rem] md:text-[0.6rem] uppercase tracking-[0.24em] text-ivory opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-forest-deep/80 to-transparent pt-10">
                    {g.category}
                  </div>
                </button>
              ))}
            </div>
          )}

          {tab !== "Photos" && (
            <div className={tab === "Reels" ? "mt-10" : "mt-16"}>
              {tab !== "Reels" && (
                <h2 className="font-serif text-2xl md:text-3xl mb-6">Reels</h2>
              )}
              <div className="grid gap-4 md:gap-5 grid-cols-2 md:grid-cols-4">
                {reels.map((r) => (
                  <button
                    key={r.title}
                    type="button"
                    onClick={() => openReel(r.poster)}
                    aria-label={`Play reel: ${r.title}`}
                    className="group relative aspect-[9/16] overflow-hidden bg-forest-deep text-left"
                  >
                    <img
                      src={r.poster}
                      alt={r.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/10 to-transparent" />
                    <div className="absolute top-3 right-3 text-[0.55rem] uppercase tracking-[0.24em] bg-forest-deep/70 text-ivory px-2 py-1">
                      {r.duration}
                    </div>
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/90 text-forest-deep transition-transform group-hover:scale-110">
                        <Play className="h-5 w-5 fill-current" />
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-ivory">
                      <div className="font-serif text-sm md:text-base leading-snug">
                        {r.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[90] bg-forest-deep/95 grid place-items-center p-4 animate-in fade-in"
          onClick={closeLightbox}
        >
          <button
            aria-label="Close"
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-10 grid h-11 w-11 place-items-center text-ivory border border-ivory/30 hover:bg-ivory/10 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              prevMedia();
            }}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 grid h-11 w-11 place-items-center text-ivory border border-ivory/30 hover:bg-ivory/10 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              nextMedia();
            }}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 grid h-11 w-11 place-items-center text-ivory border border-ivory/30 hover:bg-ivory/10 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className={`relative ${current.type === "reel" ? "aspect-[9/16] h-[85vh] max-h-[85vh]" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.alt}
              className={
                current.type === "reel"
                  ? "h-full w-full object-cover"
                  : "max-h-[85vh] max-w-[92vw] object-contain"
              }
            />
            {current.type === "reel" && (
              <div className="absolute bottom-4 left-4 right-4 text-ivory">
                <div className="text-[0.55rem] uppercase tracking-[0.28em] text-gold-soft mb-2">
                  Demo reel
                </div>
                <div className="font-serif text-lg leading-snug">{current.alt}</div>
              </div>
            )}
          </div>

          <div className="absolute bottom-5 left-0 right-0 text-center text-[0.6rem] uppercase tracking-[0.28em] text-ivory/70">
            {current.caption} · {(lightboxIndex ?? 0) + 1} / {mediaList.length}
          </div>
        </div>
      )}
    </div>
  );
}
