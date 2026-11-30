# gar-feeders

Next.js app serving 11 GAR feeder landing sites behind one process. Each
hostname → its slug via middleware; each feeder brings its own
hand-designed HTML (preserved from `~/Desktop/GAR/garittenhouse/landing/`)
inside a Next.js shell that adds proper SEO (canonical, per-host
sitemap, OG tags).

## Hosts served (all point to port 3020 via nginx)

- ammopopping.com
- ammunitiondemil.com
- ammo-demil.com
- ammo-recyclers.com
- cartridgebrassrecyclers.com
- cartridge-brass.com
- shootingrangeenvironmental.com
- gunrangeenvironmental.com
- offspecammo.com
- outofspecammo.com
- gunrangecleanup.com

See [lib/feeders.ts](lib/feeders.ts) for the metadata table.

## Pattern

- `middleware.ts` rewrites `<host>/<path>` → `/feeders/<slug>/<path>`
- `app/feeders/[slug]/page.tsx` reads `content/<slug>.html`, splits
  head extras (fonts + inline `<style>`) from body, and injects the
  body via `dangerouslySetInnerHTML` so each feeder's unique variant
  (A–J+I) stays pixel-perfect.
- `app/sitemap.ts` + `app/robots.ts` are host-aware (one URL per
  hostname sitemap).
- Deploy = `bash deploy.sh` on the puffcast droplet.

## Follow-up (not done today)

Per [[feedback_all_sites_cms_driven]] 2026-11-22, body copy on each
feeder should move into CREOS `page_content` slots so edits don't
require a code deploy. Today's migration moved the site onto Next.js
infra — slot extraction is tracked as task #367.
