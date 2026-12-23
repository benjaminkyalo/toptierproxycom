#!__YEAR2027_KEEP_0__ node
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

async function loadTs(rel) {
  const mod = await import(pathToFileURL(resolve(root, rel)).href);
  return mod;
}

async function run() {
  const { providers } = await loadTs("src__YEAR2027_KEEP_1__");
  const { guides } = await loadTs("src__YEAR2027_KEEP_2__");
  const { countries, allCityPairs } = await loadTs("src__YEAR2027_KEEP_3__");
  const { useCases } = await loadTs("src__YEAR2027_KEEP_4__");
  const { blogPosts } = await loadTs("src__YEAR2027_KEEP_5__");
  const { comparisonSummaries } = await loadTs("src__YEAR2027_KEEP_6__");

  const items = [
    __YEAR2027_KEEP_7__ Static pages
    { __YEAR2027_KEEP_70__, title: "ToptierProxy.com — Best Proxy Providers 2027", description: "Independent reviews, rankings and comparisons of the top proxy providers.", url: "/", type: "page" },
    { __YEAR2027_KEEP_71__, title: "Proxy Provider Reviews 2027", description: "In-depth hands-on reviews of every major proxy provider.", url: "__YEAR2027_KEEP_8__", type: "page" },
    { __YEAR2027_KEEP_72__, title: "Proxy Guides & Tutorials 2027", description: "Expert proxy guides covering residential, datacenter, ISP and mobile proxies.", url: "__YEAR2027_KEEP_9__", type: "page" },
    { __YEAR2027_KEEP_73__, title: "Proxy Servers by Country", description: "Find the best proxy providers for every country.", url: "__YEAR2027_KEEP_10__", type: "page" },
    { __YEAR2027_KEEP_74__, title: "Compare Proxy Providers", description: "Side-by-side proxy provider comparison.", url: "__YEAR2027_KEEP_11__", type: "page" },
    { __YEAR2027_KEEP_75__, title: "Proxy Blog", description: "Latest proxy news, tutorials and expert tips.", url: "__YEAR2027_KEEP_12__", type: "page" },
    { __YEAR2027_KEEP_76__, title: "Proxy Use Cases", description: "How proxies are used for scraping, SEO, ad verification and more.", url: "__YEAR2027_KEEP_13__", type: "page" },

    __YEAR2027_KEEP_14__ Standalone tool__YEAR2027_KEEP_15__ reviews (not part of the main providers array)
    { __YEAR2027_KEEP_77__, title: "GoLogin Review 2027", description: "Independent GoLogin review - antidetect browser pricing, features and alternatives.", url: "__YEAR2027_KEEP_16__", type: "review", keywords: "gologin review antidetect browser pricing multilogin" },
    { __YEAR2027_KEEP_78__, title: "Multilogin Review 2027", description: "Independent Multilogin review - source-level fingerprinting, pricing and alternatives.", url: "__YEAR2027_KEEP_17__", type: "review", keywords: "multilogin review antidetect browser pricing gologin" },
    { __YEAR2027_KEEP_79__, title: "2Captcha Review 2027", description: "Independent 2Captcha review - CAPTCHA solving API pricing, accuracy and alternatives.", url: "__YEAR2027_KEEP_18__", type: "review", keywords: "2captcha review captcha solver api pricing" },
    { __YEAR2027_KEEP_80__, title: "Scrapy Review 2027", description: "Independent Scrapy review - Python web scraping framework costs, setup and comparisons.", url: "__YEAR2027_KEEP_19__", type: "review", keywords: "scrapy review python web scraping framework" },
    { __YEAR2027_KEEP_81__, title: "Thordata Review 2027", description: "Independent Thordata review - 125M+ residential proxies, pricing from $0.65__YEAR2027_KEEP_20__, pros and cons.", url: "__YEAR2027_KEEP_21__", type: "review", keywords: "thordata review proxy pricing residential isp mobile datacenter" },
    { __YEAR2027_KEEP_82__, title: "Proxy-Seller Review 2027", description: "Proxy-Seller review — residential $1.3__YEAR2027_KEEP_22__, ISP $0.98__YEAR2027_KEEP_23__, mobile $10__YEAR2027_KEEP_24__, IPv4 $0.49__YEAR2027_KEEP_25__, IPv6 $0.02__YEAR2027_KEEP_26__ across 220+ locations.", url: "__YEAR2027_KEEP_27__", type: "review", keywords: "proxy seller review pricing residential isp mobile ipv4 ipv6 socks5 affiliate legit" },

    __YEAR2027_KEEP_28__ Providers
    ...providers.map(p => ({
      id: `review-${p.slug}`,
      title: `${p.name} Review 2027`,
      description: `${p.shortDescription} Pool: ${p.poolSize||""}. Best for: ${p.bestFor}. Rating: ${p.rating}__YEAR2027_KEEP_29__`,
      url: `__YEAR2027_KEEP_30__`,
      type: "review",
      keywords: `${p.name} review pricing alternatives ${p.proxyTypes.join(" ")}`
    })),

    __YEAR2027_KEEP_31__ VS matchups
    ...comparisonSummaries.map((article) => ({
      id: `vs-${article.slug}`, title: article.title, description: article.description,
      url: `__YEAR2027_KEEP_32__`, type: "vs", keywords: article.keywords,
    })),

    __YEAR2027_KEEP_33__ Guides
    ...guides.map(g => ({
      id: `guide-${g.slug}`,
      title: g.title,
      description: g.intro,
      url: `__YEAR2027_KEEP_34__`,
      type: "guide",
      keywords: g.body
    })),

    __YEAR2027_KEEP_35__ Countries
    ...countries.map(c => ({
      id: `country-${c.slug}`,
      title: `Best ${c.name} Proxies 2027`,
      description: `${c.poolDepth} available. ${c.notes}`,
      url: `__YEAR2027_KEEP_36__`,
      type: "country",
      keywords: `${c.name} ${c.primaryKeywords.join(" ")} ${c.carriers.join(" ")}`
    })),

    __YEAR2027_KEEP_37__ Best pages
    ...countries.map(c => ({
      id: `best-${c.slug}`,
      title: `Best Proxies for ${c.name} 2027`,
      description: `Top proxy providers with ${c.name} IP addresses.`,
      url: `__YEAR2027_KEEP_38__`,
      type: "country",
      keywords: `${c.name} proxy best residential datacenter`
    })),

    __YEAR2027_KEEP_39__ Cities
    ...allCityPairs.map(x => ({
      id: `city-${x.countrySlug}-${x.citySlug}`,
      title: `Best ${x.city} Proxies 2027`,
      description: `Proxy providers with ${x.city}, ${x.country.name} IP addresses.`,
      url: `__YEAR2027_KEEP_40__`,
      type: "country",
      keywords: `${x.city} ${x.country.name} proxy residential ip`
    })),

    __YEAR2027_KEEP_41__ Use cases
    ...useCases.map(u => ({
      id: `usecase-${u.slug}`,
      title: u.title,
      description: u.intro,
      url: `__YEAR2027_KEEP_42__`,
      type: "usecase",
      keywords: u.primaryKeywords.join(" ")
    })),

    __YEAR2027_KEEP_43__ Blog posts
    ...blogPosts.map(b => ({
      id: `blog-${b.slug}`,
      title: b.title,
      description: b.excerpt,
      url: `__YEAR2027_KEEP_44__`,
      type: "blog",
      keywords: `${b.tags.join(" ")} ${b.category} ${b.author}`
    })),

    __YEAR2027_KEEP_45__ Footer items — Direct Complements
    { __YEAR2027_KEEP_83__, title: "VPN Services — NordVPN, ExpressVPN, Surfshark", description: "Best VPN services compared. Proxy vs VPN — which is right for you?", url: "__YEAR2027_KEEP_46__", type: "page" },
    { __YEAR2027_KEEP_84__, title: "CAPTCHA Solvers — 2Captcha, CapSolver, AntiCaptcha", description: "Best CAPTCHA solving services for web scraping automation.", url: "__YEAR2027_KEEP_47__", type: "page" },
    { __YEAR2027_KEEP_85__, title: "Antidetect Browsers — Multilogin, GoLogin, AdsPower", description: "Best antidetect browsers to use with residential proxies.", url: "__YEAR2027_KEEP_48__", type: "page" },
    { __YEAR2027_KEEP_86__, title: "Scraping APIs — ScraperAPI, ZenRows, ScrapingBee", description: "Best scraping APIs compared with proxy providers.", url: "__YEAR2027_KEEP_49__", type: "page" },
    { __YEAR2027_KEEP_87__, title: "Headless Browsers — Browserless, Playwright, Puppeteer", description: "Best headless browsers for web scraping with proxies.", url: "__YEAR2027_KEEP_50__", type: "page" },

    __YEAR2027_KEEP_51__ Footer items — Security & Privacy
    { __YEAR2027_KEEP_88__, title: "Antivirus Software — Norton, Bitdefender, Malwarebytes", description: "Best antivirus software for online security and privacy.", url: "__YEAR2027_KEEP_52__", type: "page" },
    { __YEAR2027_KEEP_89__, title: "Password Managers — 1Password, Bitwarden, Dashlane", description: "Best password managers for online security.", url: "__YEAR2027_KEEP_53__", type: "page" },
    { __YEAR2027_KEEP_90__, title: "DNS Services — Cloudflare 1.1.1.1, NextDNS, Quad9", description: "Best DNS services for privacy and performance.", url: "__YEAR2027_KEEP_54__", type: "page" },
    { __YEAR2027_KEEP_91__, title: "Dark Web Monitoring — Aura, IdentityForce, DeleteMe", description: "Best dark web monitoring services to protect your identity.", url: "__YEAR2027_KEEP_55__", type: "page" },

    __YEAR2027_KEEP_56__ Footer items — Data & Business Tools
    { __YEAR2027_KEEP_92__, title: "SEO Tools — Semrush, Ahrefs, Moz", description: "Best SEO tools that use proxies for rank tracking and competitor analysis.", url: "__YEAR2027_KEEP_57__", type: "page" },
    { __YEAR2027_KEEP_93__, title: "Data Extraction Tools — Octoparse, ParseHub, Import.io", description: "Best no-code data extraction tools for web scraping.", url: "__YEAR2027_KEEP_58__", type: "page" },
    { __YEAR2027_KEEP_94__, title: "Ad Intelligence Tools — AdSpy, BigSpy, PowerAdSpy", description: "Best ad intelligence tools for competitive marketing research.", url: "__YEAR2027_KEEP_59__", type: "page" },

    __YEAR2027_KEEP_60__ Footer items — Developer & Automation Tools
    { __YEAR2027_KEEP_95__, title: "Browser Automation — Selenium, Playwright, Puppeteer", description: "Best browser automation tools to use with rotating proxies.", url: "__YEAR2027_KEEP_61__", type: "page" },
    { __YEAR2027_KEEP_96__, title: "HTTP Clients — curl_cffi, httpx, Requests", description: "Best Python HTTP clients for web scraping with proxies.", url: "__YEAR2027_KEEP_62__", type: "page" },

    __YEAR2027_KEEP_63__ Footer items — E-commerce & Marketing
    { __YEAR2027_KEEP_97__, title: "Price Monitoring Tools — Prisync, Wiser, Skuuudle", description: "Best price monitoring tools for e-commerce intelligence.", url: "__YEAR2027_KEEP_64__", type: "page" },
    { __YEAR2027_KEEP_98__, title: "Affiliate Networks — Impact, ShareASale, CJ Affiliate", description: "Best affiliate networks for proxy and VPN offers.", url: "__YEAR2027_KEEP_65__", type: "page" },

    __YEAR2027_KEEP_66__ Footer items — Research & Intelligence
    { __YEAR2027_KEEP_99__, title: "Market Research Tools — SimilarWeb, SpyFu, iSpionage", description: "Best market research tools powered by proxy data collection.", url: "__YEAR2027_KEEP_67__", type: "page" },
    { __YEAR2027_KEEP_100__, title: "Brand Monitoring — Mention, Brandwatch, Talkwalker", description: "Best brand monitoring tools for online reputation management.", url: "__YEAR2027_KEEP_68__", type: "page" },
  ];

  writeFileSync(
    resolve(root, "public__YEAR2027_KEEP_69__"),
    JSON.stringify(items, null, 0)
  );
  console.log(`✓ Search index generated: ${items.length} items`);
}

run().catch(e => { console.error(e); process.exit(1); });
