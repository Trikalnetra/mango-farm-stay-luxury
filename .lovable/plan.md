
## Goal

Make the repo a clean, GitHub → Cloudflare Pages deploy with no backend, fix the mobile menu, add a full mock Reserve flow, wire up a gallery lightbox with video/reel previews, and add proper per-route SEO. Booking form stays client-side (demo) with better a11y.

## 1. Cloudflare Pages readiness (static SPA)

Reason: no backend allowed, and Cloudflare Pages via GitHub is simplest with a static SPA build. Switching off SSR removes the Workers/Nitro runtime requirement, so Cloudflare Pages just serves `dist/`.

- Convert TanStack Start SSR → client-only build. In `vite.config.ts`, disable the nitro/SSR entry (`tanstackStart.server` + `ssr: false` equivalent) so `bun run build` outputs a static `dist/` with `index.html` + assets.
- Remove `src/server.ts`, `src/lib/error-page.ts`, `src/lib/error-capture.ts` wiring from the build (keep files only if still imported client-side; otherwise delete).
- Add `public/_redirects` with `/*  /index.html  200` so client routing works on Cloudflare Pages deep links.
- Add `public/_headers` with sensible cache headers for `/assets/*`.
- Add a `README.md` section: "Deploy to Cloudflare Pages" with:
  - Framework preset: **None**
  - Build command: `bun install && bun run build`
  - Build output directory: `dist`
  - Node/Bun version note
- Do NOT commit a prebuilt `dist/` (per your answer — Cloudflare builds it).
- Verify by running `bun run build` locally in the sandbox and confirming `dist/index.html` exists.

## 2. Fix mobile hamburger menu background

In `src/components/site-header.tsx` the drawer panel uses `bg-forest-deep` but the transition may render before the class applies on some viewports. Fix:
- Ensure the drawer panel has an explicit solid background inline style (`backgroundColor: 'var(--forest-deep)'`) as a fallback.
- Raise z-index above header (`z-[70]`).
- Add `bg-forest-deep` to the drawer nav container as well, not just the outer div.
- Verify the overlay opacity and drawer are on separate stacking contexts.

## 3. Reserve flow (full mock demo)

New routes:
- `/reserve` — landing: list of cottages/rooms as cards (A-Frame, Pool Villa, Farm Suite), each with hero image, price/night, capacity, "Select" CTA.
- `/reserve/$cottage` — cottage detail with:
  - Image, description, amenities
  - Date range picker (check-in / check-out, native `<input type=date>` styled)
  - Guest count
  - Auto-computed nights × rate = total
  - Two payment CTAs: **Pay 25% deposit (₹X)** and **Pay full (₹Y)**
- `/reserve/$cottage/confirm` — mock confirmation screen (order id, dates, amount, "This is a demo — no payment processed"). Booking data passed via search params.

Wire the header "Reserve" button + landing hero CTA to `/reserve`.

State: URL search params only (no persistence). All values held in component state.

## 4. Gallery lightbox with photo/video/reel previews

In `src/routes/gallery.tsx`:
- Extend `galleryItems` in `src/lib/gallery.ts` with an optional `type: "photo" | "video"` and `poster` for videos.
- Replace the existing image-only lightbox with a modal that:
  - Renders `<img>` for photos, `<video controls autoPlay>` for videos/reels
  - Prev/Next arrows, keyboard nav (←/→/Esc), focus trap
  - Caption + category chip
- Reel tiles open in the same lightbox in vertical (9:16) mode.
- Since only images were uploaded, reels use the reel poster images with a "Demo reel" badge; if the user later uploads MP4s, the same component handles them.

## 5. Per-route SEO metadata

For every route (`/`, `/stays`, `/celebrations`, `/orchard`, `/gallery`, `/journal`, `/contact`, `/reserve`, `/reserve/$cottage`), add in each route's `head()`:
- Unique `title` (≤60 chars)
- Unique `description` (≤160 chars)
- `og:title`, `og:description`, `og:type` (`website` root, `article` for journal, `product` for cottage detail)
- `og:url` (relative)
- `og:image` from a relevant hero (leaf routes only)
- `twitter:card = summary_large_image`
- `<link rel="canonical">` on leaf routes only

Also add JSON-LD:
- Root: `Organization` (Mango Farm Stay, address, url)
- `/reserve/$cottage`: `LodgingBusiness` / `Product` schema with priceRange

## 6. Booking form accessibility

In `src/components/booking-form.tsx`:
- Add `aria-describedby` on each field pointing to its error span (with stable `id`).
- Add an **inline error summary** at the top of the form on submit-fail: an `<div role="alert" tabIndex={-1} ref={summaryRef}>` listing each error as a link that focuses the offending field.
- On submit-fail, `.focus()` the summary; on submit success, `.focus()` the success message heading.
- Ensure all fields have `id` matching `htmlFor` on `<label>` (currently wrapping label — switch to explicit `htmlFor`/`id` for screen-reader clarity).
- Add `aria-required` and visible focus rings (Tailwind `focus:ring-2 ring-gold`).
- Keep the existing Zod validation and toast.

Same form is used on `/contact` and (new) inside a "Have a question?" section on `/reserve`.

## 7. Backend/email — NOT included

Per your answer, no backend now. The booking form and the Reserve payment buttons remain client-side demos with success screens. `README.md` will note where to add a real endpoint later (Cloudflare Pages Functions in `/functions/api/*`) without changing UI code.

## 8. Images

All existing uploaded images stay via their `.asset.json` pointers. New Reserve pages reuse `src/lib/gallery.ts` — no re-uploading needed. Gallery gets the full set already loaded.

## Deliverable

After this plan runs, pushing the repo to GitHub and connecting it to Cloudflare Pages with:
- Build command: `bun install && bun run build`
- Output dir: `dist`

…produces a working luxury multi-page site with mock Reserve, working mobile menu, lightbox gallery, SEO tags, and an accessible booking form.

## Technical notes

- Switching off SSR is the key change enabling static Pages hosting. TanStack Router still handles routing client-side; `_redirects` fallback ensures `/reserve/a-frame` refreshes work.
- No new npm packages needed; date input uses native `<input type=date>` so no picker library.
- No environment variables required at build or runtime.
