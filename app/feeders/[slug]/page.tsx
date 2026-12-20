import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BY_SLUG, FEEDERS } from '@/lib/feeders';
import { getSlots, substituteSlots } from '@/lib/cmsCopy';
import { FEEDER_SLOT_DEFAULTS, pageKeyForSlug } from '@/lib/feeder-slots';

// Render per-request so CMS slot edits in /cms/page-content propagate
// within 60s (lib/cmsCopy.ts revalidate). Without force-dynamic, Next.js
// would SSG these from generateStaticParams and bake default copy in.
export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return FEEDERS.map(f => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const feeder = BY_SLUG[slug];
  if (!feeder) return {};
  const origin = `https://${feeder.host}`;
  // CMS can override seo_title + seo_description. Falls back to the
  // static values in lib/feeders.ts.
  const slots = await getSlots(pageKeyForSlug(slug), {
    ...(FEEDER_SLOT_DEFAULTS[slug] || {}),
    seo_title: feeder.seoTitle,
    seo_description: feeder.seoDescription,
  });
  const title = slots.seo_title || feeder.seoTitle;
  const description = slots.seo_description || feeder.seoDescription;
  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      url: origin + '/',
      title,
      description,
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

/**
 * Read the feeder's original HTML file from content/<slug>.html.
 * Extract just the body content (between <body>...</body>) and the
 * <head> extras (fonts + inline <style>) so we can inject both into
 * the Next.js shell without clobbering Next's own tags.
 */
async function loadFeederHtml(slug: string): Promise<{ headExtras: string; jsonLd: string; body: string } | null> {
  try {
    const path = join(process.cwd(), 'content', `${slug}.html`);
    const html = await readFile(path, 'utf-8');
    const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    const head = headMatch ? headMatch[1] : html;

    // Extract <style>...</style> blocks from <head> — preserve the
    // feeder's unique CSS. Also extract Google-Fonts <link> tags.
    const headExtras: string[] = [];
    const styleRe = /<style[^>]*>[\s\S]*?<\/style>/gi;
    const linkRe  = /<link[^>]*(fonts\.googleapis|fonts\.gstatic)[^>]*>/gi;
    for (const m of html.matchAll(styleRe)) headExtras.push(m[0]);
    for (const m of html.matchAll(linkRe))  headExtras.push(m[0]);

    // Re-emit JSON-LD (Service / FAQPage / etc.) from the feeder <head> —
    // the shell owns <head> via generateMetadata, so without this the
    // feeder's structured data never reaches the rendered page. Pulled from
    // the head region only, so body content isn't double-injected.
    const ldRe = /<script[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi;
    const jsonLd = [...head.matchAll(ldRe)].map(m => m[0]).join('\n');

    // Extract <body>...</body>
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (!bodyMatch) return null;
    return { headExtras: headExtras.join('\n'), jsonLd, body: bodyMatch[1] };
  } catch {
    return null;
  }
}

export default async function FeederPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const feeder = BY_SLUG[slug];
  if (!feeder) notFound();

  const content = await loadFeederHtml(slug);
  if (!content) notFound();

  // Phase 2: load CMS slot overrides and substitute `{{slot}}` placeholders
  // in the HTML. Defaults live in lib/feeder-slots.ts; CREOS overrides via
  // /api/public/page-content/gar-feeder.<slug>. Edits in /cms/page-content
  // propagate within ~60s (lib/cmsCopy.ts revalidate).
  const slots = await getSlots(pageKeyForSlug(slug), FEEDER_SLOT_DEFAULTS[slug] || {});
  const resolvedBody = substituteSlots(content.body, slots);
  const resolvedHeadExtras = substituteSlots(content.headExtras, slots);
  const resolvedJsonLd = substituteSlots(content.jsonLd, slots);

  return (
    <>
      {/* Preserve the feeder's inline <style> and Google-Fonts link in head */}
      <div
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: resolvedHeadExtras }}
        suppressHydrationWarning
        hidden
      />
      {/* Re-emit the feeder's JSON-LD (Service / FAQPage) for crawlers */}
      {resolvedJsonLd ? (
        <div
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: resolvedJsonLd }}
          suppressHydrationWarning
        />
      ) : null}
      <div
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: resolvedBody }}
        suppressHydrationWarning
      />
    </>
  );
}
