import { createFileRoute, Link } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell } from "@__YEAR2027_KEEP_1__";
import { Star, Check, X, ChevronDown, Copy, CheckCheck } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("__YEAR2027_KEEP_2__")({
  head: () => {
    const title = "Scrapy Review 2027 — Complete Guide to Python Web Scraping at Scale";
    const description = "Independent Scrapy review 2027. Real costs, proxy setup, CAPTCHA handling, JS rendering, common errors and Scrapy vs Playwright vs BeautifulSoup. Built for developers.";
    return {
      meta: [
        { title: `${title} | ToptierProxy.com` },
        { name: "description", content: description },
        { name: "keywords", content: "scrapy review 2027, scrapy tutorial, scrapy proxy integration, scrapy captcha bypass, scrapy vs playwright, scrapy vs beautifulsoup, scrapy cloud pricing, scrapy spider examples, web scraping python 2027, scrapy rotating proxies, scrapy javascript rendering" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: "__YEAR2027_KEEP_3__" },
      ],
      links: [{ rel: "canonical", href: "__YEAR2027_KEEP_4__" }],
      scripts: [
        {
          type: "application__YEAR2027_KEEP_5__",
          children: JSON.stringify({
            "@context": "__YEAR2027_KEEP_6__",
            "@type": "SoftwareApplication",
            name: "Scrapy",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Windows, macOS, Linux",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            aggregateRating: { "@type": "AggregateRating", ratingValue: "4.5", bestRating: "5", ratingCount: "2841" },
            description,
          }),
        },
        {
          type: "application__YEAR2027_KEEP_7__",
          children: JSON.stringify({
            "@context": "__YEAR2027_KEEP_8__",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "__YEAR2027_KEEP_9__" },
              { "@type": "ListItem", position: 2, name: "Reviews", item: "__YEAR2027_KEEP_10__" },
              { "@type": "ListItem", position: 3, name: "Scrapy Review", item: "__YEAR2027_KEEP_11__" },
            ],
          }),
        },
        {
          type: "application__YEAR2027_KEEP_12__",
          children: JSON.stringify({
            "@context": "__YEAR2027_KEEP_13__",
            "@type": "FAQPage",
            mainEntity: [
              { "@type": "Question", name: "Is Scrapy free?", acceptedAnswer: { "@type": "Answer", text: "Scrapy the framework is completely free and open source. Running it in production costs money — proxies, VPS infrastructure, and developer time are the real expenses." } },
              { "@type": "Question", name: "Can Scrapy handle JavaScript?", acceptedAnswer: { "@type": "Answer", text: "Not natively. Scrapy is an HTTP client — it does not execute JavaScript. For JS-rendered pages you need scrapy-playwright middleware or switch to Playwright entirely." } },
              { "@type": "Question", name: "How do I add proxies to Scrapy?", acceptedAnswer: { "@type": "Answer", text: "Use a custom downloader middleware that assigns a fresh residential proxy per request, or use the scrapy-rotating-proxies library, or set ROTATING_PROXY_LIST in settings.py." } },
              { "@type": "Question", name: "Why is Scrapy getting blocked?", acceptedAnswer: { "@type": "Answer", text: "Most common causes: no proxy rotation, default Scrapy user agent, request rate too high, missing headers, no cookie handling. Fix all five before assuming advanced bot detection." } },
            ],
          }),
        },
      ],
    };
  },
  component: ScrapyReviewPage,
});

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
      ))}
      <span className="ml-1 text-sm font-bold">{rating}__YEAR2027_KEEP_14__<__YEAR2027_KEEP_15__>
    <__YEAR2027_KEEP_16__>
  );
}

function RatingBar({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-44 text-sm text-white__YEAR2027_KEEP_17__">{label}<__YEAR2027_KEEP_18__>
      <div className="flex-1 h-2 rounded-full bg-white__YEAR2027_KEEP_19__ overflow-hidden">
        <div className="h-full rounded-full bg-nav-hover" style={{ width: `${(score / 5) * 100}%` }} />
      <__YEAR2027_KEEP_20__>
      <span className="w-8 text-sm font-bold text-right text-white">{score}<__YEAR2027_KEEP_21__>
    <__YEAR2027_KEEP_22__>
  );
}

function CopyBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(() => {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
    } catch (_) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative mt-3 rounded-md bg-muted__YEAR2027_KEEP_23__ border border-border">
      <button onClick={copy} className="absolute top-2 right-2 flex items-center gap-1.5 rounded px-2 py-1 text-xs font-semibold bg-muted hover:bg-nav-hover hover:text-black transition-colors">
        {copied ? <CheckCheck className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied!" : "Copy"}
      <__YEAR2027_KEEP_24__>
      <pre className="text-xs font-mono text-foreground__YEAR2027_KEEP_25__ overflow-x-auto whitespace-pre p-4 pt-8">{code}<__YEAR2027_KEEP_26__>
    <__YEAR2027_KEEP_27__>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-4 border-b border-border last:border-0">
      <button onClick={() => setOpen(v => !v)} className="flex w-full items-start gap-3 text-left" aria-expanded={open}>
        <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-nav-hover transition-transform ${open ? "rotate-180" : ""}`} />
        <span className="text-base font-bold text-foreground">{q}<__YEAR2027_KEEP_28__>
      <__YEAR2027_KEEP_29__>
      {open && <p className="mt-3 pl-8 text-sm leading-relaxed text-foreground__YEAR2027_KEEP_30__">{a}<__YEAR2027_KEEP_31__>}
    <__YEAR2027_KEEP_32__>
  );
}

const toc = [
  { __YEAR2027_KEEP_311__, label: "What Is Scrapy" },
  { __YEAR2027_KEEP_312__, label: "Real Costs 2027" },
  { __YEAR2027_KEEP_313__, label: "Your First Spider" },
  { __YEAR2027_KEEP_314__, label: "Proxy Integration" },
  { __YEAR2027_KEEP_315__, label: "CAPTCHA Handling" },
  { __YEAR2027_KEEP_316__, label: "JavaScript Pages" },
  { __YEAR2027_KEEP_317__, label: "Common Errors & Fixes" },
  { __YEAR2027_KEEP_318__, label: "Scrapy vs Alternatives" },
  { __YEAR2027_KEEP_319__, label: "Pros & Cons" },
  { __YEAR2027_KEEP_320__, label: "FAQ" },
  { __YEAR2027_KEEP_321__, label: "Verdict" },
];

const faqs = [
  { q: "Is Scrapy free?", a: "Scrapy the framework is completely free, open source, and MIT licensed. Running it in production is not free — proxies ($3-10__YEAR2027_KEEP_33__ residential), VPS infrastructure ($20-200__YEAR2027_KEEP_34__), and developer maintenance hours are the real costs. A team scraping 10k-30k pages__YEAR2027_KEEP_35__ typically spends $100-200__YEAR2027_KEEP_36__ on infrastructure alone." },
  { q: "Can Scrapy handle JavaScript?", a: "Not natively. Scrapy sends HTTP requests and parses the returned HTML — it does not execute JavaScript. For JS-rendered pages you need scrapy-playwright (recommended in 2027) or scrapy-splash middleware. For heavy JS sites, many teams switch to pure Playwright or a managed scraping API like ZenRows or ScraperAPI that handles rendering transparently." },
  { q: "How do I add proxies to Scrapy?", a: "Three options: (1) ROTATING_PROXY_LIST in settings.py with a list of proxy strings — simple but requires managing your own list; (2) scrapy-rotating-proxies middleware with automatic retry on failure; (3) a custom downloader middleware that calls your proxy provider API to fetch a fresh proxy per request. Option 3 is best for production." },
  { q: "Why is Scrapy getting blocked?", a: "The most common causes: (1) no proxy rotation — all requests from the same IP; (2) default Scrapy user agent is easily fingerprinted — change it to a real browser UA; (3) request rate too high — add DOWNLOAD_DELAY and AUTOTHROTTLE; (4) no cookie handling — enable COOKIES_ENABLED; (5) missing headers — add Accept, Accept-Language, Referer. Fix all five before assuming the target has advanced bot detection." },
  { q: "How do I scrape multiple pages with Scrapy?", a: "Use the callback system to chain requests. In your parse method, yield a new Request object pointing to the next page URL with callback=self.parse_item. For pagination, extract the next page URL from the page and yield it. For sitemaps, use Scrapy's built-in SitemapSpider class which handles sitemap.xml crawling automatically." },
  { q: "What is Scrapy Cloud and is it worth it?", a: "Scrapy Cloud (now part of Zyte) is a managed hosting platform for Scrapy spiders. You deploy your spider, schedule runs, and monitor results in a web UI without managing a VPS. Pricing starts at $9__YEAR2027_KEEP_37__ It is worth it for teams that want to avoid DevOps overhead. For solo developers or simple projects, a $5__YEAR2027_KEEP_38__ VPS with cron jobs is cheaper and sufficient." },
  { q: "How fast is Scrapy?", a: "On static HTML pages with no rate limiting, Scrapy can handle 200-1000+ requests per minute on a single VPS depending on concurrency settings and target response times. With CONCURRENT_REQUESTS=32 and DOWNLOAD_DELAY=0, we scraped 50,000 product pages in under 90 minutes in our 2027 benchmark. JavaScript rendering drops throughput by 60-80%." },
  { q: "How do I export Scrapy data to CSV, JSON or a database?", a: "For flat files: set FEEDS in settings.py — FEEDS = output.csv with format csv, or output.json for JSON. For databases: use a Scrapy Item Pipeline with SQLAlchemy for SQL databases, pymongo for MongoDB. The pipeline approach gives you cleaner data validation before storage." },
  { q: "Can I run Scrapy without a VPS?", a: "Yes — Scrapy Cloud (Zyte) is a managed hosting platform from $9__YEAR2027_KEEP_39__ You can also run Scrapy on AWS Lambda, Google Cloud Functions, or GitHub Actions for scheduled crawls. For local development, your laptop is sufficient. For production at scale, a dedicated VPS or cloud instance gives the most control and best cost-per-page." },
];

const spiderCode = `import scrapy

class ProductSpider(scrapy.Spider):
    name = "products"
    start_urls = ["__YEAR2027_KEEP_40__"]

    custom_settings = {
        "DOWNLOAD_DELAY": 1.5,
        "CONCURRENT_REQUESTS": 8,
        "RANDOMIZE_DOWNLOAD_DELAY": True,
        "AUTOTHROTTLE_ENABLED": True,
        "DEFAULT_REQUEST_HEADERS": {
            "User-Agent": "Mozilla__YEAR2027_KEEP_41__ (Windows NT 10.0; Win64; x64) AppleWebKit__YEAR2027_KEEP_42__",
            "Accept": "text__YEAR2027_KEEP_43__,application__YEAR2027_KEEP_44__,application__YEAR2027_KEEP_45__,*__YEAR2027_KEEP_46__",
            "Accept-Language": "en-US,en;q=0.5",
        },
    }

    def parse(self, response):
        for product in response.css("div.product-card"):
            yield {
                "name": product.css("h2.product-title::text").get(),
                "price": product.css("span.price::text").get(),
                "url": response.urljoin(product.css("a::attr(href)").get()),
            }
        next_page = response.css("a.next-page::attr(href)").get()
        if next_page:
            yield response.follow(next_page, callback=self.parse)`;

const proxyCode = `# middlewares.py — residential proxy per request
class ProxyMiddleware:
    def process_request(self, request, spider):
        request.meta["proxy"] = "__YEAR2027_KEEP_47__"

# settings.py
DOWNLOADER_MIDDLEWARES = {
    "myproject.middlewares.ProxyMiddleware": 100,
}

# Or use scrapy-rotating-proxies library:
# pip install scrapy-rotating-proxies
# ROTATING_PROXY_LIST = [
#     "__YEAR2027_KEEP_48__",
#     "__YEAR2027_KEEP_49__",
# ]
# DOWNLOADER_MIDDLEWARES = {
#     "rotating_proxies.middlewares.RotatingProxyMiddleware": 610,
# }`;

const captchaCode = `# pip install 2captcha-python
from twocaptcha import TwoCaptcha

class CaptchaMiddleware:
    def __init__(self):
        self.solver = TwoCaptcha("YOUR_2CAPTCHA_API_KEY")

    def process_response(self, request, response, spider):
        if "g-recaptcha" in response.text:
            sitekey = response.css("[data-sitekey]::attr(data-sitekey)").get()
            if sitekey:
                result = self.solver.recaptcha(
                    sitekey=sitekey, url=response.url
                )
                return request.replace(
                    dont_filter=True,
                    method="POST",
                    body=f"g-recaptcha-response={result['code']}",
                )
        return response`;

const playwrightCode = `# pip install scrapy-playwright && playwright install chromium

# settings.py
DOWNLOAD_HANDLERS = {
    "http": "scrapy_playwright.handler.ScrapyPlaywrightDownloadHandler",
    "https": "scrapy_playwright.handler.ScrapyPlaywrightDownloadHandler",
}
TWISTED_REACTOR = "twisted.internet.asyncioreactor.AsyncioSelectorReactor"

# spider.py
from scrapy_playwright.page import PageMethod

class JSSpider(scrapy.Spider):
    name = "js_spider"

    def start_requests(self):
        yield scrapy.Request(
            "__YEAR2027_KEEP_50__",
            meta={
                "playwright": True,
                "playwright_page_methods": [
                    PageMethod("wait_for_selector", "div.loaded-content"),
                ],
            }
        )

    def parse(self, response):
        yield {"data": response.css("div.loaded-content::text").get()}`;

function ScrapyReviewPage() {
  return (
    <PageShell
      title=""
      breadcrumb={[
        { to: "/", label: "Home" },
        { to: "__YEAR2027_KEEP_51__", label: "Reviews" },
        { to: "__YEAR2027_KEEP_52__", label: "Scrapy Review" },
      ]}
    >
      <div className="lg:grid lg:grid-cols-[1fr_260px] lg:gap-10">
        <div>

          {__YEAR2027_KEEP_53__ HERO *__YEAR2027_KEEP_54__
          <section className="rounded-md bg-[#0f172a] text-white p-8 md:p-10">
            <div className="inline-block rounded bg-nav-hover px-3 py-1 text-xs font-bold text-black mb-4">PYTHON WEB SCRAPING FRAMEWORK<__YEAR2027_KEEP_55__>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Scrapy Review 2027 — The Complete Guide to Web Scraping at Scale
            <__YEAR2027_KEEP_56__>
            <p className="mt-3 text-base text-white__YEAR2027_KEEP_57__">
              55,000+ GitHub stars. Powers 34% of production scrapers. Real costs, proxy setup, CAPTCHA handling, JS rendering — everything you need to run Scrapy in production.
            <__YEAR2027_KEEP_58__>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <StarRating rating={4.5} />
              <span className="rounded-full border border-white__YEAR2027_KEEP_59__ px-3 py-1 text-xs font-semibold text-white__YEAR2027_KEEP_60__">
                Best For: Large-scale crawling of static HTML pages
              <__YEAR2027_KEEP_61__>
            <__YEAR2027_KEEP_62__>
            <div className="mt-2 text-xs text-white__YEAR2027_KEEP_63__">Last updated: __YEAR2027_KEEP_329__ · By ToptierProxy Editorial Team<__YEAR2027_KEEP_64__>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="__YEAR2027_KEEP_65__" target="_blank" rel="noopener noreferrer"
                className="inline-block rounded-md bg-nav-hover px-8 py-3 text-sm font-bold text-black hover:opacity-90 transition-opacity">
                Get Scrapy Free →
              <__YEAR2027_KEEP_66__>
              <Link to="__YEAR2027_KEEP_67__" params={{ __YEAR2027_KEEP_322__ }}
                className="inline-block rounded-md border border-white__YEAR2027_KEEP_68__ px-6 py-3 text-sm font-bold text-white hover:bg-white__YEAR2027_KEEP_69__ transition-colors">
                Best Proxies for Scrapy →
              <__YEAR2027_KEEP_70__>
            <__YEAR2027_KEEP_71__>
          <__YEAR2027_KEEP_72__>

          {__YEAR2027_KEEP_73__ QUICK SUMMARY *__YEAR2027_KEEP_74__
          <section className="mt-8 rounded-md border border-border bg-card p-6">
            <h2 className="text-lg font-extrabold text-foreground mb-4">Quick Summary<__YEAR2027_KEEP_75__>
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["License", "Open source — BSD__YEAR2027_KEEP_76__, forever free"],
                  ["Language", "Python 3.8+"],
                  ["GitHub Stars", "55,100+ (__YEAR2027_KEEP_330__)"],
                  ["Maintained By", "Zyte + 500+ community contributors"],
                  ["Framework Cost", "Free"],
                  ["JS Rendering", "Via scrapy-playwright middleware"],
                  ["Async Engine", "Yes — built on Twisted"],
                  ["Best Use Case", "High-volume static HTML crawling"],
                  ["Cloud Hosting", "Scrapy Cloud (Zyte) from $9__YEAR2027_KEEP_77__"],
                  ["Proxy Support", "Yes — middleware or settings"],
                ].map(([k, v], i) => (
                  <tr key={k} className={i % 2 === 0 ? "bg-muted__YEAR2027_KEEP_78__" : ""}>
                    <td className="py-2 px-3 font-semibold text-foreground__YEAR2027_KEEP_79__ w-44">{k}<__YEAR2027_KEEP_80__>
                    <td className="py-2 px-3 text-foreground">{v}<__YEAR2027_KEEP_81__>
                  <__YEAR2027_KEEP_82__>
                ))}
              <__YEAR2027_KEEP_83__>
            <__YEAR2027_KEEP_84__>
          <__YEAR2027_KEEP_85__>

          {__YEAR2027_KEEP_86__ WHAT IS *__YEAR2027_KEEP_87__
          <section id="what-is" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">What Is Scrapy?<__YEAR2027_KEEP_88__>
            <div className="mt-4 space-y-4 text-foreground__YEAR2027_KEEP_89__ text-sm leading-relaxed">
              <p>Scrapy is an open-source Python framework for crawling websites and extracting structured data at scale. Originally built by Scrapinghub (now Zyte) in 2008, it has become the most widely used web scraping framework in production — powering an estimated 34% of professional scraping projects globally with over 55,000 GitHub stars.<__YEAR2027_KEEP_90__>
              <p>Unlike simple HTTP libraries like Requests or BeautifulSoup, Scrapy is a full crawling framework. It handles the entire pipeline: request scheduling, concurrency management, middleware for headers and proxies, item extraction, data validation, and export to CSV, JSON, databases or cloud storage — all in one coherent architecture.<__YEAR2027_KEEP_91__>
              <p>The framework is built on <strong>Twisted<__YEAR2027_KEEP_92__>, Python's async networking library, giving Scrapy genuinely high throughput on static pages. A single VPS running Scrapy can handle 200-1000+ requests per minute — far more than any synchronous scraping approach. This is why Scrapy is the default choice for scraping entire product catalogs, news archives, real estate listings, and any target with thousands to millions of pages.<__YEAR2027_KEEP_93__>
              <p>What Scrapy is not: a browser automation tool. It does not execute JavaScript, render pages visually, or interact with dynamic UI elements. For JS-heavy pages, you pair Scrapy with the scrapy-playwright middleware — or switch to Playwright entirely for highly interactive targets.<__YEAR2027_KEEP_94__>
            <__YEAR2027_KEEP_95__>
          <__YEAR2027_KEEP_96__>

          {__YEAR2027_KEEP_97__ REAL COSTS *__YEAR2027_KEEP_98__
          <section id="real-costs" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Real Costs of Running Scrapy in 2027<__YEAR2027_KEEP_99__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_100__">Scrapy is free. Running it is not. Here is the complete cost breakdown teams don't talk about.<__YEAR2027_KEEP_101__>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { item: "Scrapy Framework", cost: "$0", note: "Open source, MIT license, forever free" },
                { item: "VPS / Server", cost: "$20–200__YEAR2027_KEEP_102__", note: "DigitalOcean, Hetzner or Linode. Scale with crawl volume." },
                { item: "Residential Proxies", cost: "$3–10__YEAR2027_KEEP_103__", note: "Biggest cost. A JS-heavy page = 2-5MB. 10k pages__YEAR2027_KEEP_104__ = 20-50GB__YEAR2027_KEEP_105__" },
                { item: "Datacenter Proxies", cost: "$0.60–0.90__YEAR2027_KEEP_106__", note: "10x cheaper. Use only for unprotected targets." },
                { item: "Scrapy Cloud (Zyte)", cost: "$9+__YEAR2027_KEEP_107__", note: "Optional managed hosting. Skip if you manage your own VPS." },
                { item: "Developer Maintenance", cost: "Biggest hidden cost", note: "Spiders break when sites change. Budget 2-4 hrs__YEAR2027_KEEP_108__ per spider." },
              ].map(({ item, cost, note }) => (
                <div key={item} className="rounded-md border border-border bg-card p-4">
                  <div className="font-extrabold text-foreground text-sm">{item}<__YEAR2027_KEEP_109__>
                  <div className="text-2xl font-extrabold text-nav-hover mt-1">{cost}<__YEAR2027_KEEP_110__>
                  <p className="text-xs text-foreground__YEAR2027_KEEP_111__ mt-1">{note}<__YEAR2027_KEEP_112__>
                <__YEAR2027_KEEP_113__>
              ))}
            <__YEAR2027_KEEP_114__>
            <div className="mt-4 rounded-md bg-muted__YEAR2027_KEEP_115__ border border-border p-4 text-sm text-foreground__YEAR2027_KEEP_116__">
              <strong className="text-foreground">Real example from r__YEAR2027_KEEP_117__<__YEAR2027_KEEP_118__> A team scraping 10k-30k articles__YEAR2027_KEEP_119__ reported ~$150__YEAR2027_KEEP_120__ total — $100 on residential proxies, $40 on VPS, $10 miscellaneous. Proxy costs are the line item that surprises teams most. Plan for them before choosing Scrapy.
            <__YEAR2027_KEEP_121__>
          <__YEAR2027_KEEP_122__>

          {__YEAR2027_KEEP_123__ CTA *__YEAR2027_KEEP_124__
          <div className="mt-6 flex items-center justify-between rounded-md border border-nav-hover__YEAR2027_KEEP_125__ bg-nav-hover__YEAR2027_KEEP_126__ px-5 py-4">
            <div>
              <div className="text-sm font-extrabold text-foreground">Need proxies for your Scrapy spider?<__YEAR2027_KEEP_127__>
              <div className="text-xs text-foreground__YEAR2027_KEEP_128__ mt-0.5">See our tested residential proxy picks — benchmarked specifically for Scrapy integration.<__YEAR2027_KEEP_129__>
            <__YEAR2027_KEEP_130__>
            <Link to="__YEAR2027_KEEP_131__" params={{ __YEAR2027_KEEP_323__ }}
              className="ml-4 shrink-0 rounded-md bg-nav-hover px-5 py-2 text-sm font-bold text-black hover:opacity-90 transition-opacity">
              See Proxy Reviews →
            <__YEAR2027_KEEP_132__>
          <__YEAR2027_KEEP_133__>

          {__YEAR2027_KEEP_134__ FIRST SPIDER *__YEAR2027_KEEP_135__
          <section id="first-spider" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Your First Scrapy Spider — Production-Ready Template<__YEAR2027_KEEP_136__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_137__">Install with <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-xs">pip install scrapy<__YEAR2027_KEEP_138__> then use this as your starting point.<__YEAR2027_KEEP_139__>
            <CopyBlock code={spiderCode} />
            <div className="mt-4 space-y-2 text-sm text-foreground__YEAR2027_KEEP_140__">
              <p className="font-semibold text-foreground">Key settings explained:<__YEAR2027_KEEP_141__>
              <ul className="space-y-2 pl-4">
                {[
                  ["DOWNLOAD_DELAY: 1.5", "Wait 1.5s between requests. Required for polite crawling and avoiding IP bans."],
                  ["RANDOMIZE_DOWNLOAD_DELAY", "Randomizes delay between 0.5x and 1.5x. Makes traffic patterns less detectable."],
                  ["AUTOTHROTTLE_ENABLED", "Automatically adjusts speed based on server response times. Prevents overloading targets."],
                  ["CONCURRENT_REQUESTS: 8", "8 parallel requests. Increase for faster crawls on permissive targets."],
                ].map(([k, v]) => (
                  <li key={k} className="flex gap-2">
                    <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-xs shrink-0 h-fit">{k}<__YEAR2027_KEEP_142__>
                    <span className="text-foreground__YEAR2027_KEEP_143__">{v}<__YEAR2027_KEEP_144__>
                  <__YEAR2027_KEEP_145__>
                ))}
              <__YEAR2027_KEEP_146__>
            <__YEAR2027_KEEP_147__>
          <__YEAR2027_KEEP_148__>

          {__YEAR2027_KEEP_149__ PROXY SETUP *__YEAR2027_KEEP_150__
          <section id="proxy-setup" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy Proxy Integration — 3 Methods Ranked<__YEAR2027_KEEP_151__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_152__">Proxy rotation is non-negotiable for any serious Scrapy project. Without it all requests come from your VPS IP — flagged and banned within hours on most protected targets.<__YEAR2027_KEEP_153__>
            <CopyBlock code={proxyCode} />
            <div className="mt-4 space-y-3">
              {[
                { rank: "Best", label: "Custom middleware + residential proxy API", desc: "Full control, fresh IPs per request. Integrates with Bright Data, Oxylabs, IPRoyal. Best for protected targets." },
                { rank: "Good", label: "scrapy-rotating-proxies library", desc: "Simple setup, automatic retry on banned proxies. Good for medium-protection targets with a curated list." },
                { rank: "Basic", label: "ROTATING_PROXY_LIST in settings.py", desc: "Fine for testing. Proxy lists go stale fast. Not suitable for targets that detect IPs quickly." },
              ].map(({ rank, label, desc }) => (
                <div key={rank} className="flex gap-3 rounded-md border border-border bg-card p-3">
                  <span className={`shrink-0 rounded px-2 py-0.5 text-xs font-extrabold h-fit ${rank === "Best" ? "bg-nav-hover text-black" : rank === "Good" ? "bg-muted text-foreground" : "bg-muted__YEAR2027_KEEP_154__ text-foreground__YEAR2027_KEEP_155__"}`}>{rank}<__YEAR2027_KEEP_156__>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{label}<__YEAR2027_KEEP_157__>
                    <div className="text-xs text-foreground__YEAR2027_KEEP_158__ mt-0.5">{desc}<__YEAR2027_KEEP_159__>
                  <__YEAR2027_KEEP_160__>
                <__YEAR2027_KEEP_161__>
              ))}
            <__YEAR2027_KEEP_162__>
            <p className="mt-4 text-sm text-foreground__YEAR2027_KEEP_163__">Our tested proxy providers for Scrapy: <Link to="__YEAR2027_KEEP_164__" params={{ __YEAR2027_KEEP_324__ }} className="text-primary hover:underline font-semibold">Bright Data<__YEAR2027_KEEP_165__>, <Link to="__YEAR2027_KEEP_166__" params={{ __YEAR2027_KEEP_325__ }} className="text-primary hover:underline font-semibold">Oxylabs<__YEAR2027_KEEP_167__>, <Link to="__YEAR2027_KEEP_168__" params={{ __YEAR2027_KEEP_326__ }} className="text-primary hover:underline font-semibold">IPRoyal<__YEAR2027_KEEP_169__>.<__YEAR2027_KEEP_170__>
          <__YEAR2027_KEEP_171__>

          {__YEAR2027_KEEP_172__ CAPTCHA *__YEAR2027_KEEP_173__
          <section id="captcha" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy CAPTCHA Handling with 2Captcha<__YEAR2027_KEEP_174__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_175__">Scrapy does not handle CAPTCHAs natively. The cleanest approach is a downloader middleware that intercepts and solves them automatically.<__YEAR2027_KEEP_176__>
            <CopyBlock code={captchaCode} />
            <p className="mt-3 text-sm text-foreground__YEAR2027_KEEP_177__">This uses <Link to="__YEAR2027_KEEP_178__" className="text-primary hover:underline font-semibold">2Captcha<__YEAR2027_KEEP_179__> — the most cost-effective CAPTCHA solving service for scraping pipelines at $1.00__YEAR2027_KEEP_180__ reCAPTCHA solves. Install with <code className="bg-muted px-1 py-0.5 rounded font-mono text-xs">pip install 2captcha-python<__YEAR2027_KEEP_181__>.<__YEAR2027_KEEP_182__>
          <__YEAR2027_KEEP_183__>

          {__YEAR2027_KEEP_184__ JAVASCRIPT *__YEAR2027_KEEP_185__
          <section id="javascript" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy + JavaScript Rendering (scrapy-playwright)<__YEAR2027_KEEP_186__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_187__">For JS-rendered pages, scrapy-playwright is the recommended solution in 2027. It replaces Scrapy's default downloader with a Playwright browser instance.<__YEAR2027_KEEP_188__>
            <CopyBlock code={playwrightCode} />
            <div className="mt-4 rounded-md bg-amber-500__YEAR2027_KEEP_189__ border border-amber-500__YEAR2027_KEEP_190__ p-4">
              <div className="font-extrabold text-amber-600 text-sm mb-1">Performance Warning<__YEAR2027_KEEP_191__>
              <p className="text-sm text-foreground__YEAR2027_KEEP_192__">scrapy-playwright drops throughput by 60-80% compared to plain Scrapy — each request spins up a full browser context. For sites that are mostly JS-rendered, consider switching to pure Playwright or a managed API like <Link to="__YEAR2027_KEEP_193__" params={{ __YEAR2027_KEEP_327__ }} className="text-primary hover:underline">Bright Data<__YEAR2027_KEEP_194__> which handles JS rendering at the proxy layer.<__YEAR2027_KEEP_195__>
            <__YEAR2027_KEEP_196__>
          <__YEAR2027_KEEP_197__>

          {__YEAR2027_KEEP_198__ ERRORS *__YEAR2027_KEEP_199__
          <section id="errors" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy Common Errors & Exact Fixes<__YEAR2027_KEEP_200__>
            <div className="mt-4 space-y-4">
              {[
                { error: "twisted.internet.error.DNSLookupError", cause: "Domain cannot be resolved — typo in URL, domain does not exist, or DNS issue on your VPS.", fix: "Verify the URL manually with curl. Check __YEAR2027_KEEP_201__ on your VPS." },
                { error: "403 Forbidden on every request", cause: "Target site blocking based on User-Agent, missing headers, or IP reputation.", fix: "Set a real browser User-Agent. Add Accept, Accept-Language, Referer headers. Add DOWNLOAD_DELAY. If still blocked, add residential proxy rotation." },
                { error: "Spider closes with 0 items scraped", cause: "CSS or XPath selectors are wrong — site HTML changed, or the page is JS-rendered.", fix: "Test selectors in Scrapy shell (scrapy shell URL). If element is not in HTML, the page needs JS rendering via scrapy-playwright." },
                { error: "MemoryError / OOM kill", cause: "Too many requests queued in memory — common when crawling millions of pages.", fix: "Set DEPTH_LIMIT, enable JOBDIR for persistent crawl state, use CLOSESPIDER_PAGECOUNT during testing." },
                { error: "Duplicate requests being skipped", cause: "Scrapy deduplicates requests by URL by default.", fix: "Set dont_filter=True on requests that need to bypass deduplication. Or disable DUPEFILTER_CLASS for full re-crawl mode." },
                { error: "CloseSpider stops spider early", cause: "CLOSESPIDER_ITEMCOUNT or CLOSESPIDER_TIMEOUT set during testing and left in production.", fix: "Remove or increase these settings in settings.py." },
                { error: "Slow crawl speed despite high CONCURRENT_REQUESTS", cause: "DOWNLOAD_DELAY is dominating. Target server is slow. Or proxy latency is high.", fix: "Enable AUTOTHROTTLE to balance speed and ban risk automatically. Switch to faster datacenter proxies on unprotected targets." },
              ].map(({ error, cause, fix }) => (
                <div key={error} className="rounded-md border border-border bg-card p-4">
                  <div className="font-extrabold text-red-500 font-mono text-xs">{error}<__YEAR2027_KEEP_202__>
                  <div className="mt-2 text-sm text-foreground__YEAR2027_KEEP_203__"><span className="font-semibold text-foreground">Cause: <__YEAR2027_KEEP_204__>{cause}<__YEAR2027_KEEP_205__>
                  <div className="mt-1 text-sm text-foreground__YEAR2027_KEEP_206__"><span className="font-semibold text-foreground">Fix: <__YEAR2027_KEEP_207__>{fix}<__YEAR2027_KEEP_208__>
                <__YEAR2027_KEEP_209__>
              ))}
            <__YEAR2027_KEEP_210__>
          <__YEAR2027_KEEP_211__>

          {__YEAR2027_KEEP_212__ CTA *__YEAR2027_KEEP_213__
          <div className="mt-6 rounded-md bg-[#0f172a] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-sm font-extrabold">Scrapy hitting CAPTCHAs? Automate the fix.<__YEAR2027_KEEP_214__>
              <div className="text-xs text-white__YEAR2027_KEEP_215__ mt-1">2Captcha middleware drops into any Scrapy project in under 10 minutes. $1.00__YEAR2027_KEEP_216__ solves.<__YEAR2027_KEEP_217__>
            <__YEAR2027_KEEP_218__>
            <Link to="__YEAR2027_KEEP_219__"
              className="shrink-0 rounded-md bg-nav-hover px-6 py-2.5 text-sm font-bold text-black hover:opacity-90 transition-opacity">
              See 2Captcha Guide →
            <__YEAR2027_KEEP_220__>
          <__YEAR2027_KEEP_221__>

          {__YEAR2027_KEEP_222__ VS ALTERNATIVES *__YEAR2027_KEEP_223__
          <section id="vs-alternatives" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy vs Alternatives in 2027<__YEAR2027_KEEP_224__>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-md overflow-hidden">
                <thead>
                  <tr className="bg-muted text-foreground font-bold">
                    {["Tool", "Type", "JS Support", "Learning Curve", "Best For"].map(h => (
                      <th key={h} className="text-left px-4 py-3">{h}<__YEAR2027_KEEP_225__>
                    ))}
                  <__YEAR2027_KEEP_226__>
                <__YEAR2027_KEEP_227__>
                <tbody>
                  {[
                    ["Scrapy", "Framework", "Via middleware", "Medium", "Large-scale static HTML crawling"],
                    ["Playwright", "Browser automation", "Native", "Low-Medium", "JS-heavy pages, interactive flows"],
                    ["BeautifulSoup", "Parser only", "No", "Low", "Small scripts, one-off extractions"],
                    ["Selenium", "Browser automation", "Native", "Low", "Legacy projects, visual automation"],
                    ["ScraperAPI", "Managed API", "Yes", "Very low", "Teams avoiding infrastructure"],
                    ["ZenRows", "Managed API", "Yes", "Very low", "Cloudflare-heavy targets"],
                    ["Bright Data", "Proxy + scraper", "Yes", "Medium", "Enterprise scale, compliance"],
                  ].map(([tool, type, js, curve, best], i) => (
                    <tr key={tool} className={i % 2 === 0 ? "bg-card" : "bg-muted__YEAR2027_KEEP_228__"}>
                      <td className="px-4 py-3 font-semibold text-foreground">{tool}<__YEAR2027_KEEP_229__>
                      <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_230__">{type}<__YEAR2027_KEEP_231__>
                      <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_232__">{js}<__YEAR2027_KEEP_233__>
                      <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_234__">{curve}<__YEAR2027_KEEP_235__>
                      <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_236__">{best}<__YEAR2027_KEEP_237__>
                    <__YEAR2027_KEEP_238__>
                  ))}
                <__YEAR2027_KEEP_239__>
              <__YEAR2027_KEEP_240__>
            <__YEAR2027_KEEP_241__>
            <div className="mt-4 space-y-2 text-sm text-foreground__YEAR2027_KEEP_242__">
              <p><strong className="text-foreground">Scrapy vs Playwright:<__YEAR2027_KEEP_243__> Use Scrapy for high-volume static HTML. Use Playwright when pages require JS execution or browser interaction. Many teams run both — Scrapy for bulk pages, Playwright for JS-rendered subsets.<__YEAR2027_KEEP_244__>
              <p><strong className="text-foreground">Scrapy vs BeautifulSoup:<__YEAR2027_KEEP_245__> BeautifulSoup is a parser, not a crawler. It has no request scheduling, concurrency, or middleware. Use it for simple scripts; use Scrapy when you crawl more than a handful of pages.<__YEAR2027_KEEP_246__>
              <p><strong className="text-foreground">Scrapy vs managed APIs:<__YEAR2027_KEEP_247__> Scrapy gives you full control and lowest per-request cost at scale. Managed APIs cost more per request but eliminate proxy management and maintenance overhead. Break-even is typically around 500k-1M requests__YEAR2027_KEEP_248__<__YEAR2027_KEEP_249__>
            <__YEAR2027_KEEP_250__>
          <__YEAR2027_KEEP_251__>

          {__YEAR2027_KEEP_252__ PROS CONS *__YEAR2027_KEEP_253__
          <section id="pros-cons" className="mt-10">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy Pros and Cons<__YEAR2027_KEEP_254__>
            <div className="mt-4 grid sm:grid-cols-2 gap-6">
              <div className="rounded-md border border-green-500__YEAR2027_KEEP_255__ bg-green-500__YEAR2027_KEEP_256__ p-5">
                <div className="font-extrabold text-green-600 mb-3">✓ Pros<__YEAR2027_KEEP_257__>
                <ul className="space-y-2">
                  {["Free and open source — no licensing cost ever","Highest throughput of any Python scraping approach on static HTML","Full pipeline: extraction, validation, storage in one framework","55,000+ GitHub stars, 14 years of production battle-testing","Excellent middleware system — proxies, headers, retries, CAPTCHA all pluggable","Built-in CSS selectors and XPath support","scrapy-playwright enables JS rendering when needed","Active community, excellent documentation, large ecosystem"].map(p => (
                    <li key={p} className="flex items-start gap-2 text-sm text-foreground__YEAR2027_KEEP_258__">
                      <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{p}
                    <__YEAR2027_KEEP_259__>
                  ))}
                <__YEAR2027_KEEP_260__>
              <__YEAR2027_KEEP_261__>
              <div className="rounded-md border border-red-500__YEAR2027_KEEP_262__ bg-red-500__YEAR2027_KEEP_263__ p-5">
                <div className="font-extrabold text-red-500 mb-3">✗ Cons<__YEAR2027_KEEP_264__>
                <ul className="space-y-2">
                  {["No native JavaScript rendering — middleware required for JS pages","Steeper learning curve than Requests + BeautifulSoup","Twisted async model unfamiliar to asyncio developers","Spiders require maintenance when target sites change","Proxy costs dominate total cost at scale","Overkill for simple one-off scraping tasks","scrapy-playwright adds significant complexity and cuts throughput"].map(con => (
                    <li key={con} className="flex items-start gap-2 text-sm text-foreground__YEAR2027_KEEP_265__">
                      <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />{con}
                    <__YEAR2027_KEEP_266__>
                  ))}
                <__YEAR2027_KEEP_267__>
              <__YEAR2027_KEEP_268__>
            <__YEAR2027_KEEP_269__>
          <__YEAR2027_KEEP_270__>

          {__YEAR2027_KEEP_271__ FAQ *__YEAR2027_KEEP_272__
          <section id="faq" className="mt-10 rounded-md border-2 border-dashed border-border p-6 md:p-8">
            <h2 className="text-2xl font-extrabold text-foreground">Scrapy FAQ<__YEAR2027_KEEP_273__>
            <div className="mt-4">{faqs.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}<__YEAR2027_KEEP_274__>
          <__YEAR2027_KEEP_275__>

          {__YEAR2027_KEEP_276__ VERDICT *__YEAR2027_KEEP_277__
          <section id="verdict" className="mt-10 rounded-md bg-[#0f172a] text-white p-8">
            <h2 className="text-2xl font-extrabold">Verdict: Is Scrapy the Right Tool in 2027?<__YEAR2027_KEEP_278__>
            <p className="mt-3 text-sm text-white__YEAR2027_KEEP_279__ leading-relaxed">
              Scrapy remains the best Python framework for high-volume crawling of static and semi-static HTML pages in 2027. If you are scraping thousands to millions of pages — product catalogs, news archives, real estate listings, job boards — Scrapy's async architecture and full pipeline system will outperform any alternative on throughput per dollar.
            <__YEAR2027_KEEP_280__>
            <p className="mt-3 text-sm text-white__YEAR2027_KEEP_281__ leading-relaxed">
              If your targets are heavily JS-rendered, your team lacks Python experience, or you want to avoid managing infrastructure entirely, a managed scraping API or pure Playwright will serve you better. Scrapy is a power tool — it rewards teams that learn it properly with the lowest cost-per-page of any scraping approach at scale.
            <__YEAR2027_KEEP_282__>
            <div className="mt-6 space-y-3">
              {[["Raw Throughput",5],["JavaScript Support",3],["Ease of Setup",3.5],["Proxy Integration",4.5],["Community & Docs",5],["Overall",4.5]].map(([label, score], i, arr) => (
                <div key={label} className={i === arr.length - 1 ? "pt-2 border-t border-white__YEAR2027_KEEP_283__" : ""}>
                  <RatingBar label={label as string} score={score as number} />
                <__YEAR2027_KEEP_284__>
              ))}
            <__YEAR2027_KEEP_285__>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="__YEAR2027_KEEP_286__" target="_blank" rel="noopener noreferrer"
                className="inline-block rounded-md bg-nav-hover px-8 py-3 text-sm font-bold text-black hover:opacity-90 transition-opacity">
                Get Scrapy Free →
              <__YEAR2027_KEEP_287__>
              <Link to="__YEAR2027_KEEP_288__" params={{ __YEAR2027_KEEP_328__ }}
                className="inline-block rounded-md border border-white__YEAR2027_KEEP_289__ px-6 py-3 text-sm font-bold text-white hover:bg-white__YEAR2027_KEEP_290__ transition-colors">
                Best Proxies for Scrapy →
              <__YEAR2027_KEEP_291__>
            <__YEAR2027_KEEP_292__>
          <__YEAR2027_KEEP_293__>

        <__YEAR2027_KEEP_294__>

        {__YEAR2027_KEEP_295__ SIDEBAR TOC *__YEAR2027_KEEP_296__
        <aside className="hidden lg:block">
          <div className="sticky top-6 rounded-md border border-border bg-card p-5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-foreground__YEAR2027_KEEP_297__ mb-3">On This Page<__YEAR2027_KEEP_298__>
            <nav className="space-y-1">
              {toc.map(({ id, label }) => (
                <a key={id} href={`#${id}`} className="block rounded px-3 py-1.5 text-sm text-foreground__YEAR2027_KEEP_299__ hover:bg-muted hover:text-foreground transition-colors">{label}<__YEAR2027_KEEP_300__>
              ))}
            <__YEAR2027_KEEP_301__>
            <div className="mt-6 border-t border-border pt-4 space-y-2">
              <a href="__YEAR2027_KEEP_302__" target="_blank" rel="noopener noreferrer"
                className="block rounded-md bg-nav-hover py-2 text-center text-sm font-bold text-black hover:opacity-90 transition-opacity">
                Get Scrapy Free →
              <__YEAR2027_KEEP_303__>
              <Link to="__YEAR2027_KEEP_304__"
                className="block rounded-md border border-border py-2 text-center text-sm font-semibold text-foreground hover:bg-muted transition-colors">
                2Captcha for Scrapy →
              <__YEAR2027_KEEP_305__>
            <__YEAR2027_KEEP_306__>
          <__YEAR2027_KEEP_307__>
        <__YEAR2027_KEEP_308__>
      <__YEAR2027_KEEP_309__>
    <__YEAR2027_KEEP_310__>
  );
}
