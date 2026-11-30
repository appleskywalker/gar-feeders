/**
 * The 11 GAR feeder landing sites. Each is a single-page HTML landing
 * (preserved verbatim from ~/Desktop/GAR/garittenhouse/landing/<host>/
 * so the hand-designed variant stays pixel-perfect) wrapped in a
 * Next.js shell for proper SEO metadata + canonical + sitemap +
 * redirects.
 *
 * Follow-up: extract each feeder's body copy into CREOS page-content
 * slots so edits don't require a code deploy (memory rule
 * [[feedback_all_sites_cms_driven]], 2026-11-22). Today's migration
 * puts the SITE on Next.js; the slot extraction is a per-feeder
 * follow-up.
 */
export type Feeder = {
  /** Hostname without www. (apex only — nginx handles www->apex 301). */
  host: string;
  /** Slug under app/feeders/<slug>/. Must be [a-z0-9-]. */
  slug: string;
  /** HTML <title>. */
  seoTitle: string;
  /** HTML meta description. */
  seoDescription: string;
  /** The gar-usa.com service page this feeder funnels to. */
  ctaHref: string;
  /** Design variant letter (A-J+I) from [[project_gar_landing_domains]]. */
  variant: string;
};

export const FEEDERS: Feeder[] = [
  {
    host: 'ammopopping.com',
    slug: 'ammopopping',
    seoTitle: 'Ammo Popping — Live-round ammunition demil & destruction | GAR',
    seoDescription: 'Proprietary popping furnace for live-round demil. Nothing live is ever melted. Certificate of destruction on every lot.',
    ctaHref: 'https://gar-usa.com/bullet-popping/',
    variant: 'A',
  },
  {
    host: 'ammunitiondemil.com',
    slug: 'ammunitiondemil',
    seoTitle: 'Ammunition Demil — Spec-sheet grade live round destruction | GAR',
    seoDescription: 'Live rounds, rejected lots, surplus, duds → inert metal → certificate of destruction. Defense-industrial demil specification.',
    ctaHref: 'https://gar-usa.com/bullet-popping/',
    variant: 'B',
  },
  {
    host: 'ammo-demil.com',
    slug: 'ammo-demil',
    seoTitle: 'Ammo, destroyed on the record | GAR Demil',
    seoDescription: 'Editorial field-manual approach to ammo destruction. Furnace work, documented. Nothing live is ever melted.',
    ctaHref: 'https://gar-usa.com/bullet-popping/',
    variant: 'C',
  },
  {
    host: 'ammo-recyclers.com',
    slug: 'ammo-recyclers',
    seoTitle: 'Ammo Recyclers — Closed-loop range metal reclaim | GAR',
    seoDescription: 'Brass, steel, aluminum, lead from the berm, live rounds — one company, pickup to ingot.',
    ctaHref: 'https://gar-usa.com/range-brass-recycling/#quote',
    variant: 'F',
  },
  {
    host: 'cartridgebrassrecyclers.com',
    slug: 'cartridgebrassrecyclers',
    seoTitle: 'Cartridge Brass Recyclers — Paid as brass, not scrap | GAR',
    seoDescription: 'We own the furnace. Range brass sorted and paid separately from steel and aluminum. Buy outright or toll — certified scale tickets.',
    ctaHref: 'https://gar-usa.com/range-brass-recycling/#quote',
    variant: 'D',
  },
  {
    host: 'cartridge-brass.com',
    slug: 'cartridge-brass',
    seoTitle: 'Cartridge Brass — The short way to the melt | GAR Metals Desk',
    seoDescription: 'Weigh-station precision. Brass, steel, aluminum, live-rounds — priced on a sort-and-weigh ticket. No broker.',
    ctaHref: 'https://gar-usa.com/range-brass-recycling/#quote',
    variant: 'E',
  },
  {
    host: 'shootingrangeenvironmental.com',
    slug: 'shootingrangeenvironmental',
    seoTitle: 'Shooting Range Environmental — Compliance dossier approach | GAR',
    seoDescription: 'Self-perform recovery vs managed remediation — the ledger stays honest. HAZWOPER-certified, pollution-liability insured.',
    ctaHref: 'https://gar-usa.com/shooting-range-cleanup/#quote',
    variant: 'H',
  },
  {
    host: 'gunrangeenvironmental.com',
    slug: 'gunrangeenvironmental',
    seoTitle: 'Gun Range Environmental — Berm remediation, done right | GAR',
    seoDescription: 'Field-tone remediation. Topsoil → impact zone → recovered lead → rebuilt backstop. Terracotta-earth approach, HAZWOPER-certified.',
    ctaHref: 'https://gar-usa.com/shooting-range-cleanup/#quote',
    variant: 'I',
  },
  {
    host: 'offspecammo.com',
    slug: 'offspecammo',
    seoTitle: 'Off-Spec Ammo — Reject-tag disposition for manufacturing rejects | GAR',
    seoDescription: 'Rounds other vendors turned away. QA reject-tag disposition — rendered inert, metal recovered, cert issued.',
    ctaHref: 'https://gar-usa.com/bullet-popping/',
    variant: 'J',
  },
  {
    host: 'outofspecammo.com',
    slug: 'outofspecammo',
    seoTitle: 'Out-of-Spec Ammo — Destruction for rejected manufacturing lots | GAR',
    seoDescription: 'Rejected manufacturing lots, surplus rounds, failed QC — destroyed to spec with chain-of-custody. GAR demil.',
    ctaHref: 'https://gar-usa.com/bullet-popping/',
    variant: 'J2',
  },
  {
    host: 'gunrangecleanup.com',
    slug: 'gunrangecleanup',
    seoTitle: 'Gun Range Cleanup — Field-ops HAZWOPER compliance | GAR',
    seoDescription: 'Earth berms, bullet traps, brass, live+dud rounds. We recover. We manage licensed specialists for remediation. HAZWOPER-certified.',
    ctaHref: 'https://gar-usa.com/shooting-range-cleanup/#quote',
    variant: 'G',
  },
];

export const BY_HOST: Record<string, Feeder> = Object.fromEntries(
  FEEDERS.map(f => [f.host, f])
);

export const BY_SLUG: Record<string, Feeder> = Object.fromEntries(
  FEEDERS.map(f => [f.slug, f])
);

/** Normalize a host header (strip port, lowercase, strip www.) to apex. */
export function hostToApex(host: string | null | undefined): string {
  if (!host) return '';
  return host.toLowerCase().split(':')[0].replace(/^www\./, '');
}

/** Look up a feeder by incoming host header (handles www. variants). */
export function feederForHost(host: string | null | undefined): Feeder | null {
  const apex = hostToApex(host);
  return BY_HOST[apex] || null;
}
