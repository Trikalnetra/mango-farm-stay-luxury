# Mango Farm Stay

A luxury multi-page marketing site for **Mango Farm Stay Resort** built with TanStack Start (React 19 + Vite 7 + Tailwind v4).

## Deploy to Cloudflare Pages (via GitHub)

This project is configured to build directly on Cloudflare Pages from your GitHub repo — no local build, no committed `dist`, no extra install needed.

1. Push this repo to GitHub.
2. In Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick your repository and use these settings:

| Setting | Value |
| --- | --- |
| Framework preset | **None** |
| Build command | `npm install && npm run build` |
| Build output directory | `dist` |
| Root directory | *(leave empty)* |
| Environment variables | *(none required)* |

4. Click **Save and Deploy**.

Cloudflare will install dependencies, run the build, and serve the output. Client-side routing (deep links, refresh) is handled by the SPA fallback in `public/_redirects`.

### Prefer Bun locally?

Local development uses either:

```bash
npm install && npm run dev
# or
bun install && bun run dev
```

On Cloudflare Pages, stick with `npm` — it is preinstalled on the Pages build image.

## Project structure

- `src/routes/` — file-based routes (index, stays, celebrations, orchard, gallery, journal, contact, reserve/*).
- `src/components/` — reusable UI (header, footer, booking form, gallery, etc.).
- `src/lib/` — data (cottages, gallery, testimonials).
- `public/` — static assets served as-is (`_redirects`, favicon, `_headers`).

## Notes

- The **Reserve** flow (`/reserve`) is a full demo — no real payment provider is wired.
- The **Booking Enquiry** form validates client-side and simulates a submission. No backend is included; add a Cloudflare Pages Function under `functions/api/booking.ts` later if you want real submissions.
- All images are served from Lovable's asset CDN via `.asset.json` pointers, so the repo stays small.
