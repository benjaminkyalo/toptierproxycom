__YEAR2027_KEEP_0__ Shared internal linking component - used across blog, guides, use-cases, reviews, vs pages.
__YEAR2027_KEEP_1__ Automatically links the FIRST occurrence of each keyword to the right internal page.
__YEAR2027_KEEP_2__ NOTE: findLink() below is also imported directly by scripts__YEAR2027_KEEP_3__ (via tsx)
__YEAR2027_KEEP_4__ so the static prerendered HTML and the live React app share ONE keyword map,
__YEAR2027_KEEP_5__ instead of two copies that can silently drift out of sync.

export const INTERNAL_LINKS: Record<string, string> = {
  __YEAR2027_KEEP_6__ Guides
  "best residential proxies": "__YEAR2027_KEEP_7__",
  "residential proxies": "__YEAR2027_KEEP_8__",
  "residential proxy": "__YEAR2027_KEEP_9__",
  "best datacenter proxies": "__YEAR2027_KEEP_10__",
  "datacenter proxies": "__YEAR2027_KEEP_11__",
  "datacenter proxy": "__YEAR2027_KEEP_12__",
  "best ISP proxies": "__YEAR2027_KEEP_13__",
  "ISP proxies": "__YEAR2027_KEEP_14__",
  "ISP proxy": "__YEAR2027_KEEP_15__",
  "static residential proxies": "__YEAR2027_KEEP_16__",
  "best mobile proxies": "__YEAR2027_KEEP_17__",
  "mobile proxies": "__YEAR2027_KEEP_18__",
  "mobile proxy": "__YEAR2027_KEEP_19__",
  "4G__YEAR2027_KEEP_20__ proxies": "__YEAR2027_KEEP_21__",
  "best sneaker proxies": "__YEAR2027_KEEP_22__",
  "sneaker proxies": "__YEAR2027_KEEP_23__",
  "sneaker proxy": "__YEAR2027_KEEP_24__",
  "proxies for web scraping": "__YEAR2027_KEEP_25__",
  "web scraping proxies": "__YEAR2027_KEEP_26__",
  "scraping proxy": "__YEAR2027_KEEP_27__",
  "best scraping APIs": "__YEAR2027_KEEP_28__",
  "scraping APIs": "__YEAR2027_KEEP_29__",
  "scraping API": "__YEAR2027_KEEP_30__",
  "Web Scraping API": "__YEAR2027_KEEP_31__",
  "SERP APIs": "__YEAR2027_KEEP_32__",
  "SERP API": "__YEAR2027_KEEP_33__",
  "free proxy trials": "__YEAR2027_KEEP_34__",
  "free proxy trial": "__YEAR2027_KEEP_35__",
  "free trial": "__YEAR2027_KEEP_36__",
  "pay-as-you-go proxies": "__YEAR2027_KEEP_37__",
  "pay-as-you-go proxy": "__YEAR2027_KEEP_38__",
  "enterprise proxies": "__YEAR2027_KEEP_39__",
  "enterprise proxy": "__YEAR2027_KEEP_40__",
  "proxies for beginners": "__YEAR2027_KEEP_41__",
  "beginner proxies": "__YEAR2027_KEEP_42__",
  "SEO proxies": "__YEAR2027_KEEP_43__",
  "SEO proxy": "__YEAR2027_KEEP_44__",
  "ad verification proxies": "__YEAR2027_KEEP_45__",
  "headless browsers": "__YEAR2027_KEEP_46__",
  "headless browser": "__YEAR2027_KEEP_47__",
  __YEAR2027_KEEP_48__ Reviews
  "Bright Data": "__YEAR2027_KEEP_49__",
  "Oxylabs": "__YEAR2027_KEEP_50__",
  "Decodo": "__YEAR2027_KEEP_51__",
  "IPRoyal": "__YEAR2027_KEEP_52__",
  "SOAX": "__YEAR2027_KEEP_53__",
  "NetNut": "__YEAR2027_KEEP_54__",
  "Webshare": "__YEAR2027_KEEP_55__",
  "Rayobyte": "__YEAR2027_KEEP_56__",
  "ProxyEmpire": "__YEAR2027_KEEP_57__",
  "Nimbleway": "__YEAR2027_KEEP_58__",
  "Infatica": "__YEAR2027_KEEP_59__",
  "Proxy-Cheap": "__YEAR2027_KEEP_60__",
  __YEAR2027_KEEP_61__ Use cases
  "proxy rating": "__YEAR2027_KEEP_62__",
  "proxy ratings": "__YEAR2027_KEEP_63__",
  "Trust Score": "__YEAR2027_KEEP_64__",
  "proxy scores": "__YEAR2027_KEEP_65__",
  "how proxies are rated": "__YEAR2027_KEEP_66__",
  "web scraping": "__YEAR2027_KEEP_67__",
  "price monitoring": "__YEAR2027_KEEP_68__",
  "ad verification": "__YEAR2027_KEEP_69__",
  "SEO monitoring": "__YEAR2027_KEEP_70__",
  "lead generation": "__YEAR2027_KEEP_71__",
  "brand protection": "__YEAR2027_KEEP_72__",
  "social media management": "__YEAR2027_KEEP_73__",
  "sneaker copping": "__YEAR2027_KEEP_74__",
  "market research": "__YEAR2027_KEEP_75__",
  "AI training data": "__YEAR2027_KEEP_76__",
  "travel fare": "__YEAR2027_KEEP_77__",
  "streaming proxies": "__YEAR2027_KEEP_78__",
  __YEAR2027_KEEP_79__ Missing high-impression GSC keywords
  "best proxies": "__YEAR2027_KEEP_80__",
  "best proxy": "__YEAR2027_KEEP_81__",
  "proxy provider": "__YEAR2027_KEEP_82__",
  "proxy providers": "__YEAR2027_KEEP_83__",
  "top proxy providers": "__YEAR2027_KEEP_84__",
  "residential proxy providers": "__YEAR2027_KEEP_85__",
  "datacenter proxy provider": "__YEAR2027_KEEP_86__",
  "datacenter proxy providers": "__YEAR2027_KEEP_87__",
  "best datacenter proxy": "__YEAR2027_KEEP_88__",
  "best residential proxy": "__YEAR2027_KEEP_89__",
  "best mobile proxy": "__YEAR2027_KEEP_90__",
  "best ISP proxy": "__YEAR2027_KEEP_91__",
  "isp proxies": "__YEAR2027_KEEP_92__",
  "isp proxy": "__YEAR2027_KEEP_93__",
  "seo proxy": "__YEAR2027_KEEP_94__",
  "proxies for seo": "__YEAR2027_KEEP_95__",
  "proxies for rank tracking": "__YEAR2027_KEEP_96__",
  "rank tracking": "__YEAR2027_KEEP_97__",
  "serp tracking": "__YEAR2027_KEEP_98__",
  "ad fraud": "__YEAR2027_KEEP_99__",
  "sneaker bots": "__YEAR2027_KEEP_100__",
  "reddit scraping": "__YEAR2027_KEEP_101__",
  "scrape reddit": "__YEAR2027_KEEP_102__",
  "llm training": "__YEAR2027_KEEP_103__",
  "ai data collection": "__YEAR2027_KEEP_104__",
  "proxy comparison": "__YEAR2027_KEEP_105__",
  "compare proxies": "__YEAR2027_KEEP_106__",
  "how we test": "__YEAR2027_KEEP_107__",
  "our methodology": "__YEAR2027_KEEP_108__",
  "free proxy": "__YEAR2027_KEEP_109__",
  "cheap proxy": "__YEAR2027_KEEP_110__",
  "cheap proxies": "__YEAR2027_KEEP_111__",
  "buy proxy": "__YEAR2027_KEEP_112__",
  "comparison page": "__YEAR2027_KEEP_113__",
  "our comparison page": "__YEAR2027_KEEP_114__",
  "country pages": "__YEAR2027_KEEP_115__",
  "per-country pages": "__YEAR2027_KEEP_116__",
  "our disclaimers": "__YEAR2027_KEEP_117__",
  "scraper API comparison": "__YEAR2027_KEEP_118__",
  "free tier": "__YEAR2027_KEEP_119__",
  "free proxy list": "__YEAR2027_KEEP_120__",
  "free proxy lists": "__YEAR2027_KEEP_121__",
  "free proxy checker": "__YEAR2027_KEEP_122__",
};

__YEAR2027_KEEP_123__ Pure logic, no JSX - shared by the React component below AND by
__YEAR2027_KEEP_124__ scripts__YEAR2027_KEEP_125__ (imported directly via tsx) for static HTML generation.
export function findLink(text: string): { before: string; keyword: string; url: string; after: string } | null {
  const keywords = Object.keys(INTERNAL_LINKS).sort((a, b) => b.length - a.length);
  for (const keyword of keywords) {
    const idx = text.indexOf(keyword);
    if (idx !== -1) {
      const url = INTERNAL_LINKS[keyword];
      const before = text.slice(0, idx);
      const after = text.slice(idx + keyword.length);
      return { before, keyword, url, after };
    }
  }
  return null;
}

export type LinkSegment = { text: string; url?: string };

__YEAR2027_KEEP_126__ Multi-keyword linker. Links up to `max` DISTINCT destinations per paragraph
__YEAR2027_KEEP_127__ (never the same URL twice, never a self-link back to `currentPath`), always
__YEAR2027_KEEP_128__ preferring the longest matching keyword so "best residential proxies" wins
__YEAR2027_KEEP_129__ over "residential proxies". Shared with scripts__YEAR2027_KEEP_130__ so the static
__YEAR2027_KEEP_131__ HTML and the hydrated React output contain identical anchors.
export function findLinks(text: string, options?: { max?: number; currentPath?: string }): LinkSegment[] {
  const max = options?.max ?? 3;
  const currentPath = options?.currentPath;
  const keywords = Object.keys(INTERNAL_LINKS).sort((a, b) => b.length - a.length);

  type Hit = { start: number; end: number; url: string };
  const hits: Hit[] = [];
  const usedUrls = new Set<string>();
  const taken: [number, number][] = [];

  for (const keyword of keywords) {
    if (hits.length >= max) break;
    const url = INTERNAL_LINKS[keyword];
    if (usedUrls.has(url)) continue;
    if (currentPath && url === currentPath) continue;
    const idx = text.indexOf(keyword);
    if (idx === -1) continue;
    const start = idx;
    const end = idx + keyword.length;
    if (taken.some(([s, e]) => start < e && end > s)) continue;
    hits.push({ start, end, url });
    taken.push([start, end]);
    usedUrls.add(url);
  }

  if (hits.length === 0) return [{ text }];

  hits.sort((a, b) => a.start - b.start);
  const segments: LinkSegment[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.start > cursor) segments.push({ text: text.slice(cursor, hit.start) });
    segments.push({ text: text.slice(hit.start, hit.end), url: hit.url });
    cursor = hit.end;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments;
}

export function LinkedParagraph({ text, max = 3 }: { text: string; max?: number }) {
  const currentPath = typeof window !== "undefined" ? window.location.pathname.replace(__YEAR2027_KEEP_132__, "") || "/" : undefined;
  const segments = findLinks(text, { max, currentPath });
  return (
    <p>
      {segments.map((s, i) =>
        s.url ? (
          <a
            key={i}
            href={s.url}
            className="font-semibold text-primary underline decoration-primary__YEAR2027_KEEP_133__ underline-offset-4 hover:decoration-primary"
          >
            {s.text}
          <__YEAR2027_KEEP_134__>
        ) : (
          <span key={i}>{s.text}<__YEAR2027_KEEP_135__>
        ),
      )}
    <__YEAR2027_KEEP_136__>
  );
}

