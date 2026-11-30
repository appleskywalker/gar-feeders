/**
 * CMS-override fetcher — mirrors the angelomitlocre/frontend helper.
 *
 * Reads editable copy from CREOS (/api/public/page-content/[pageKey])
 * on app.bulldogbrokercre.com with 60s revalidate. Falls back to local
 * defaults on any failure so a CREOS outage never blanks a feeder.
 *
 * Phase 2 (2026-11-30): extends the GAR-feeder HTML shim by substituting
 * `{{slotName}}` placeholders in the HTML at render time. Edits in
 * /cms/page-content propagate within ~1 minute; no code deploy.
 */
export type SlotMap = Record<string, string>;

const CREOS_ORIGIN = 'https://app.bulldogbrokercre.com';

export async function getSlots(pageKey: string, localDefaults: SlotMap): Promise<SlotMap> {
  try {
    const url = `${CREOS_ORIGIN}/api/public/page-content/${encodeURIComponent(pageKey)}`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return localDefaults;
    const json = (await res.json()) as { data?: Record<string, unknown> };
    const remote = json?.data || {};
    const merged: SlotMap = { ...localDefaults };
    for (const [k, v] of Object.entries(remote)) {
      // Treat empty string as INTENTIONAL (hides the slot). undefined or
      // non-string values fall through to local default.
      if (typeof v === 'string') merged[k] = v;
    }
    return merged;
  } catch {
    return localDefaults;
  }
}

/** HTML-escape a value destined for innerHTML substitution. */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Replace every `{{slotName}}` in `html` with the matching slot value
 * from `slots`. Unknown placeholders stay as-is (helpful for debugging —
 * you'll see the raw `{{foo}}` on-page and know a slot is missing).
 *
 * Values are HTML-escaped by default. Opt into raw HTML (for a slot that
 * contains `<strong>` etc.) by naming the slot `*_html`.
 */
export function substituteSlots(html: string, slots: SlotMap): string {
  return html.replace(/\{\{([a-z0-9_]+)\}\}/gi, (match, key: string) => {
    if (!(key in slots)) return match;
    const raw = slots[key];
    return key.endsWith('_html') ? raw : escapeHtml(raw);
  });
}
