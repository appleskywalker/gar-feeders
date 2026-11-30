/**
 * Default slot values per feeder slug. CREOS /api/public/page-content
 * overrides any of these at runtime via lib/cmsCopy.ts. The HTML files
 * in content/<slug>.html carry matching `{{slot}}` placeholders — do not
 * edit those placeholders by hand; re-run scripts/inject-slots.py after
 * a design update to re-generate both sides.
 *
 * page_key naming: `gar-feeder.<slug>` (matches /cms/page-content pattern).
 */
import type { SlotMap } from './cmsCopy';

export const FEEDER_SLOT_DEFAULTS: Record<string, SlotMap> = 
{
  "ammo-demil": {
    "hero_headline": "Ammo, destroyed on the record.",
    "section_1_title": "What we take",
    "section_2_title": "Dock to new metal",
    "section_3_title": "Who sends us ammunition",
    "section_4_title": "Got a lot to destroy?",
    "section_5_title": "Tell us what you have."
  },
  "ammo-recyclers": {
    "hero_headline": "We recycle what the range leaves behind.",
    "section_1_title": "If it got shot, we’ll take it.",
    "section_2_title": "Most “recyclers” are a stop on the way to someone else’s smelter.",
    "section_3_title": "Four steps, one company.",
    "section_4_title": "Sell it, or keep it and toll.",
    "section_5_title": "If you generate spent metal, we’ll take it off your yard.",
    "section_6_title": "Turn your spent pile back into metal.",
    "section_7_title": "Tell us what you have."
  },
  "ammopopping": {
    "hero_headline": "AMMUNITIONPOPPING",
    "section_1_title": "NOTHING LIVE ISEVER MELTED",
    "section_2_title": "From your range to new metal",
    "section_3_title": "One company, start to finish",
    "section_4_title": "HAVE ROUNDS THATNEED POPPING?",
    "section_5_title": "Tell us what you have."
  },
  "ammunitiondemil": {
    "hero_headline": "AMMUNITIONDEMILITARIZATION",
    "section_1_title": "What we demilitarize",
    "section_2_title": "From your dock to new metal",
    "section_3_title": "NOTHING LIVE IS EVER MELTED",
    "section_4_title": "Who we demil for",
    "section_5_title": "Got a lot to destroy?",
    "section_6_title": "Tell us what you have."
  },
  "cartridge-brass": {
    "hero_headline": "Cartridge brass, the short way to the melt.",
    "section_1_title": "Range brass is never just brass",
    "section_2_title": "No broker. No middle. One furnace.",
    "section_3_title": "Two ways to get paid",
    "section_4_title": "Pickup to ingot",
    "section_5_title": "Open a brass ticket.",
    "section_6_title": "Tell us what you have."
  },
  "cartridgebrassrecyclers": {
    "hero_headline": "Your spent brass, paid as brass.",
    "section_1_title": "Most buyers are a stop on the way to someone else’s smelter.",
    "section_2_title": "Every case paid as what it is",
    "section_3_title": "Buy outright, or toll",
    "section_4_title": "If it gets shot, we’ll take the brass",
    "section_5_title": "Pickup to ingot",
    "section_6_title": "Tell us what you’ve got.",
    "section_7_title": "Tell us what you have."
  },
  "gunrangecleanup": {
    "hero_headline": "Every round you’ve fired is still downrange.",
    "section_1_title": "The metal doesn’t leave your range on its own.",
    "section_2_title": "Outdoor berms & indoor traps.",
    "section_3_title": "Four steps, one contract.",
    "section_4_title": "One contract, start to finish.",
    "section_5_title": "Handled right, documented, insured.",
    "section_6_title": "The metal pays for part of the job.",
    "section_7_title": "Find out what’s in your berm.",
    "section_8_title": "Tell us what you have."
  },
  "gunrangeenvironmental": {
    "hero_headline": "The lead is in the berm. We get it out.",
    "section_1_title": "We own the furnace — so the metal offsets the cost of the job.",
    "section_2_title": "Berms, backstops, and the soil behind them",
    "section_3_title": "What we self-perform — and what we manage",
    "section_4_title": "From berm to furnace",
    "section_5_title": "Let's get the lead out of your range.",
    "section_6_title": "Tell us what you have."
  },
  "offspecammo": {
    "hero_headline": "Off-spec loads. Rejected lots. The rounds nobody else will take.",
    "section_1_title": "Nothing live is ever melted. Popping happens first, every time.",
    "section_2_title": "The lots that get flagged, rejected or recalled",
    "section_3_title": "Popped, then melted",
    "section_4_title": "What operators ask first",
    "section_5_title": "We'll take the rounds no one else will.",
    "section_6_title": "Tell us what you have."
  },
  "outofspecammo": {
    "hero_headline": "Out of tolerance. Out of spec. Destroyed on the record.",
    "section_1_title": "No live round reaches the melt. Ever.",
    "section_2_title": "The loads that can't ship — and can't just be scrapped",
    "section_3_title": "Popped, then melted — on the record",
    "section_4_title": "Destroyed, documented, and credited",
    "section_5_title": "Send us the lot. We'll close it out.",
    "section_6_title": "Tell us what you have."
  },
  "shootingrangeenvironmental": {
    "hero_headline": "The environmental side of a range, handled by one company.",
    "section_1_title": "We own the furnace — so the metal can offset the cost of the job.",
    "section_2_title": "What we self-perform, and what we manage for you",
    "section_3_title": "Everything that stopped downrange",
    "section_4_title": "From berm to furnace",
    "section_5_title": "Tell us what's downrange. We'll handle the rest.",
    "section_6_title": "Tell us what you have."
  }
}
;

export function pageKeyForSlug(slug: string): string {
  return `gar-feeder.${slug}`;
}