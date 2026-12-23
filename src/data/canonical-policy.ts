__YEAR2027_KEEP_3__ Consolidation policy — single source of truth for which URLs are the canonical,
__YEAR2027_KEEP_4__ indexable version of a topic. See docs__YEAR2027_KEEP_5__
__YEAR2027_KEEP_6__
__YEAR2027_KEEP_7__ Nothing here deletes a URL. Every page stays live, linked and crawlable; the
__YEAR2027_KEEP_8__ policy only decides (a) which URL carries the canonical tag and (b) which URLs
__YEAR2027_KEEP_9__ are advertised in sitemap.xml. Fully reversible in one commit.


export const SITE = "__YEAR2027_KEEP_10__";

__YEAR2027_KEEP_11__ ------------------------------------------------------------------ *
 * Phase 1 — __YEAR2027_KEEP_12__ ROLLED BACK __YEAR2027_KEEP_0__.
 *
 * These pages target "best {country} proxies" ranking intent, which is
 * distinct from the __YEAR2027_KEEP_13__ reference hub. Pointing their
 * canonical at the hub removed them from the index along with the rest
 * of the consolidation. They self-canonical and are advertised again.
 * ------------------------------------------------------------------ */
export function bestCanonicalPath(countrySlug: string): string {
  return `__YEAR2027_KEEP_14__`;
}


__YEAR2027_KEEP_15__ ------------------------------------------------------------------ *
 * Phase 2 — city tiering: ROLLED BACK __YEAR2027_KEEP_1__.
 *
 * Cross-page canonicals on ~300 city pages removed ~2,200 daily
 * impressions within days of deploy (GSC: 2,443__YEAR2027_KEEP_16__ on 12 Aug →
 * ~150__YEAR2027_KEEP_17__ by 19 Aug). Every city page now self-canonicals and is
 * advertised in the sitemap again. Phase 4 gave these pages
 * market-specific content, so they are not thin duplicates.
 * ------------------------------------------------------------------ */
export function isCityTierA(_countrySlug: string, _citySlug: string): boolean {
  return true;
}

export function cityCanonicalPath(countrySlug: string, citySlug: string): string {
  return `__YEAR2027_KEEP_18__`;
}

__YEAR2027_KEEP_19__ ------------------------------------------------------------------ *
 * Phase 3 — __YEAR2027_KEEP_20__ pruning: ROLLED BACK __YEAR2027_KEEP_2__ for the same reason.
 * Matchup pages self-canonical and are advertised again.
 * ------------------------------------------------------------------ */
export const VS_CORE_PROVIDERS = [
  "bright-data",
  "oxylabs",
  "decodo",
  "iproyal",
  "soax",
  "webshare",
] as const;

export function isVsTierA(_a: string, _b: string): boolean {
  return true;
}

export function vsCanonicalPath(a: string, b: string): string {
  return `__YEAR2027_KEEP_21__`;
}

