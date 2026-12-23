__YEAR2027_KEEP_2__ Shared schema.org helpers for answer engines (Google AI Overviews, ChatGPT
__YEAR2027_KEEP_3__ Search, Perplexity, Gemini, Alexa__YEAR2027_KEEP_4__ voice answers).
__YEAR2027_KEEP_5__
__YEAR2027_KEEP_6__ Two node types live here:
__YEAR2027_KEEP_7__   1. WebPage + speakable  — marks the short, quotable answer on a page so
__YEAR2027_KEEP_8__      voice__YEAR2027_KEEP_9__ surfaces read the right sentence instead of guessing.
__YEAR2027_KEEP_10__   2. Dataset              — describes our hands-on benchmark tables as real
__YEAR2027_KEEP_11__      research data, which is the shape answer engines prefer to cite.
__YEAR2027_KEEP_12__
__YEAR2027_KEEP_13__ Nothing here renders UI; it only emits JSON-LD.

const ORG = {
  "@type": "Organization",
  name: "ToptierProxy.com",
  url: "__YEAR2027_KEEP_14__",
} as const;

__YEAR2027_KEEP_15__ Elements whose text is safe to read aloud as the page's answer. */
export const SPEAKABLE_SELECTORS = ["h1", ".tt-speakable"];

export function speakableSpec(selectors: string[] = SPEAKABLE_SELECTORS) {
  return {
    "@type": "SpeakableSpecification",
    cssSelector: selectors,
  };
}

__YEAR2027_KEEP_16__
 * A WebPage node carrying `speakable`, so answer engines know which part of
 * the page is the concise answer to the query.
 */
export function speakablePage(opts: {
  url: string;
  name: string;
  description: string;
  dateModified?: string;
  selectors?: string[];
}) {
  return {
    "@context": "__YEAR2027_KEEP_17__",
    "@type": "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: "ToptierProxy.com",
      url: "__YEAR2027_KEEP_18__",
    },
    publisher: ORG,
    speakable: speakableSpec(opts.selectors),
  };
}

export interface MeasuredVariable {
  name: string;
  description?: string;
  unitText?: string;
  minValue?: number;
  maxValue?: number;
}

__YEAR2027_KEEP_19__
 * A Dataset node describing a benchmark / comparison table on the page.
 * Answer engines quote tabular test data more than prose, and Dataset markup
 * is what tells them the numbers are first-party measurements.
 */
export function benchmarkDataset(opts: {
  url: string;
  name: string;
  description: string;
  variableMeasured: MeasuredVariable[];
  keywords?: string[];
  __YEAR2027_KEEP_20__ ISO 8601 interval, e.g. "__YEAR2027_KEEP_0____YEAR2027_KEEP_21__" */
  temporalCoverage?: string;
  dateModified?: string;
  measurementTechnique?: string;
  __YEAR2027_KEEP_22__ Number of rows in the table, surfaced as size metadata. */
  rowCount?: number;
  spatialCoverage?: string;
}) {
  return {
    "@context": "__YEAR2027_KEEP_23__",
    "@type": "Dataset",
    "@id": `${opts.url}#dataset`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    license: "__YEAR2027_KEEP_24__",
    isAccessibleForFree: true,
    creator: ORG,
    publisher: ORG,
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.temporalCoverage ? { temporalCoverage: opts.temporalCoverage } : {}),
    ...(opts.spatialCoverage ? { spatialCoverage: opts.spatialCoverage } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords } : {}),
    measurementTechnique:
      opts.measurementTechnique ??
      "Hands-on testing on paid provider accounts against live anti-bot protected targets (Cloudflare, DataDome, PerimeterX, Akamai), scored with the published ToptierProxy 225-criterion methodology.",
    variableMeasured: opts.variableMeasured.map((v) => ({
      "@type": "PropertyValue",
      name: v.name,
      ...(v.description ? { description: v.description } : {}),
      ...(v.unitText ? { unitText: v.unitText } : {}),
      ...(v.minValue !== undefined ? { minValue: v.minValue } : {}),
      ...(v.maxValue !== undefined ? { maxValue: v.maxValue } : {}),
    })),
    ...(opts.rowCount ? { size: `${opts.rowCount} rows` } : {}),
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text__YEAR2027_KEEP_25__",
        contentUrl: opts.url,
      },
    ],
    citation: "__YEAR2027_KEEP_26__",
    includedInDataCatalog: {
      "@type": "DataCatalog",
      name: "ToptierProxy Proxy & Scraping Benchmarks",
      url: "__YEAR2027_KEEP_27__",
    },
    isBasedOn: "__YEAR2027_KEEP_28__",
  };
}
