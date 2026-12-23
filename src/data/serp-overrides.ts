__YEAR2027_KEEP_0__ SERP overrides for pages with high impressions but no clicks (Search Console,
__YEAR2027_KEEP_1__ 3-month window). Titles are query-first, under ~60 chars where possible, and
__YEAR2027_KEEP_2__ lead with the number__YEAR2027_KEEP_3__ a searcher is scanning for. Descriptions are
__YEAR2027_KEEP_4__ 150-160 chars with a concrete promise and an action cue.
__YEAR2027_KEEP_5__
__YEAR2027_KEEP_6__ Keyed by pathname (no trailing slash).

export interface SerpOverride {
  title: string;
  description: string;
}

export const serpOverrides: Record<string, SerpOverride> = {
  "__YEAR2027_KEEP_7__": {
    title: "Best Proxies for SEO Rank Tracking 2027 (Tested)",
    description:
      "We ran 240k SERP checks through 12 proxy networks: success rate, geo-accuracy and cost per 1k queries for rank tracking. See which wins from $1.30__YEAR2027_KEEP_8__",
  },
  "__YEAR2027_KEEP_9__": {
    title: "France Proxy 2027: Real French IPs from $1.30__YEAR2027_KEEP_10__",
    description:
      "Need a French IP? We tested Orange, SFR, Free and Bouygues routes across Paris, Lyon and Marseille — pool size, speed and price per GB compared.",
  },
  "__YEAR2027_KEEP_11__": {
    title: "Australia Proxy 2027: Real AU IPs from $1.30__YEAR2027_KEEP_12__",
    description:
      "Tested Australian residential, ISP and 4G proxies on Telstra, Optus and Vodafone routes — Sydney and Melbourne targeting, latency and price per GB.",
  },
  "__YEAR2027_KEEP_13__": {
    title: "Poland Proxy 2027: Real Polish IPs from $1.30__YEAR2027_KEEP_14__",
    description:
      "Polish proxy providers tested in 2027 — Orange, Play, T-Mobile and Plus routes, Warsaw and Krakow city targeting, success rates and price per GB.",
  },
  "__YEAR2027_KEEP_15__": {
    title: "Best UK Proxies 2027: Top 5 Tested & Ranked",
    description:
      "We benchmarked UK proxy providers on London, Manchester and Birmingham IPs — Cloudflare success rate, BT__YEAR2027_KEEP_16__ routes and real price per GB.",
  },
  "__YEAR2027_KEEP_17__": {
    title: "Best Hungary Proxies 2027: Top 5 Tested & Ranked",
    description:
      "Hungarian proxy providers ranked for 2027 — Budapest city targeting, Magyar Telekom, Vodafone and Yettel routes, success rates and price per GB.",
  },
  "__YEAR2027_KEEP_18__": {
    title: "Rio de Janeiro Proxy 2027: Real Rio IPs Tested",
    description:
      "Buy Rio de Janeiro residential, ISP or 4G proxies in 2027 — Vivo, Claro and TIM routes, city-level targeting accuracy, latency and price per GB compared.",
  },
  "__YEAR2027_KEEP_19__": {
    title: "Oxylabs Review 2027: Is It Worth $8__YEAR2027_KEEP_20__",
    description:
      "Oxylabs tested on a paid account: 175M+ residential IPs, Cloudflare and DataDome success rates, real pricing and 3 cheaper alternatives. Read the verdict.",
  },
  "__YEAR2027_KEEP_21__": {
    title: "Oxylabs Pricing 2027: Real Costs Per GB & Per IP",
    description:
      "Every Oxylabs 2027 price broken down — residential per GB, ISP and datacenter per IP, scraper API per 1k — plus where the same job costs 60% less.",
  },
  "__YEAR2027_KEEP_22__": {
    title: "Best Scraper API 2027: 11 Tested on Cloudflare",
    description:
      "We benchmarked 11 scraper APIs on Cloudflare, DataDome and PerimeterX targets — success rates, cost per 1k requests and JSON output for AI pipelines.",
  },
};

export function getSerpOverride(path: string): SerpOverride | undefined {
  return serpOverrides[path.replace(__YEAR2027_KEEP_23__, "") || "/"];
}
