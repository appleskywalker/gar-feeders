#!/usr/bin/env python3
"""
For each feeder HTML in content/, find the h1 and every h2, replace
their inner text with {{slot}} placeholders, and emit a TypeScript
defaults file keyed by slug.

Idempotency: if a heading already contains `{{`, skip it.
"""
import os, re, json, sys, html as htmllib

ROOT = os.path.dirname(os.path.abspath(__file__))
# Resolve the repo root relative to this script (scratchpad is outside repo).
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CONTENT_DIR = os.path.join(REPO, "content")

HEAD_RE = re.compile(r"(<h([12])\b[^>]*>)(.*?)(</h\2>)", re.S | re.I)

def clean_text(inner: str) -> str:
    """Strip tags & decode entities to get the human-readable default."""
    text = re.sub(r"<[^>]+>", "", inner)
    text = htmllib.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

defaults_by_slug: dict[str, dict[str, str]] = {}

for fname in sorted(os.listdir(CONTENT_DIR)):
    if not fname.endswith(".html"):
        continue
    slug = fname[:-5]
    path = os.path.join(CONTENT_DIR, fname)
    with open(path) as f:
        html = f.read()

    slots: dict[str, str] = {}
    state = {"h2_count": 0}
    def repl(m: re.Match) -> str:
        open_tag, level, inner, close_tag = m.group(1), m.group(2), m.group(3), m.group(4)
        # Already converted? Skip.
        if "{{" in inner:
            return m.group(0)
        default = clean_text(inner)
        if not default:
            return m.group(0)
        if level == "1":
            key = "hero_headline"
        else:
            state["h2_count"] += 1
            key = f"section_{state['h2_count']}_title"
        slots[key] = default
        return f"{open_tag}{{{{{key}}}}}{close_tag}"

    new_html = HEAD_RE.sub(repl, html)
    if new_html != html:
        with open(path, "w") as f:
            f.write(new_html)
    defaults_by_slug[slug] = slots
    print(f"  {slug}: {len(slots)} slots")

# Emit TypeScript defaults file.
ts_out = os.path.join(REPO, "lib", "feeder-slots.ts")
lines = [
    "/**",
    " * Default slot values per feeder slug. CREOS /api/public/page-content",
    " * overrides any of these at runtime via lib/cmsCopy.ts. The HTML files",
    " * in content/<slug>.html carry matching `{{slot}}` placeholders — do not",
    " * edit those placeholders by hand; re-run scripts/inject-slots.py after",
    " * a design update to re-generate both sides.",
    " *",
    " * page_key naming: `gar-feeder.<slug>` (matches /cms/page-content pattern).",
    " */",
    "import type { SlotMap } from './cmsCopy';",
    "",
    "export const FEEDER_SLOT_DEFAULTS: Record<string, SlotMap> = ",
]
# Emit as pretty JSON (valid TS object literal).
lines.append(json.dumps(defaults_by_slug, indent=2, ensure_ascii=False))
lines.append(";")
lines.append("")
lines.append("export function pageKeyForSlug(slug: string): string {")
lines.append("  return `gar-feeder.${slug}`;")
lines.append("}")
with open(ts_out, "w") as f:
    f.write("\n".join(lines))
print(f"\nWrote: {ts_out}")
