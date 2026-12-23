import { createFileRoute, Link } from "@tanstack__YEAR2027_KEEP_1__";
import { PageShell } from "@__YEAR2027_KEEP_2__";
import { useState } from "react";
import { Star, ExternalLink, Check, X, Copy, Globe2, ShieldCheck, Clock, Building2 } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@__YEAR2027_KEEP_3__";
import { ProviderLogo } from "@__YEAR2027_KEEP_4__";

const AFF = "__YEAR2027_KEEP_5__";
const PROMO = "HEAT_RES";
const RATING = 4.3;

const TITLE = "PROXYS.IO Review 2027: Pricing, Pool Size & 35% Promo Code";
const DESC =
  "PROXYS.IO review: residential from $1.50__YEAR2027_KEEP_6__, 100M+ IPs in 195 countries, mobile in 14 countries, static IPv4__YEAR2027_KEEP_7__ per address, plus the HEAT_RES 35% code.";
const URL = "__YEAR2027_KEEP_8__";

const CLD = "__YEAR2027_KEEP_9__";
const IMG = {
  screen1: `${CLD}__YEAR2027_KEEP_10__,q_auto,w_1280__YEAR2027_KEEP_11__`,
  screen2: `${CLD}__YEAR2027_KEEP_12__,q_auto,w_1280__YEAR2027_KEEP_13__`,
};

__YEAR2027_KEEP_14__ Traffic-billed products (per GB). */
const TRAFFIC = [
  {
    product: "Residential rotating",
    price: "$1.50__YEAR2027_KEEP_15__",
    terms: "30, 60 or 90 day plans",
    notes: "No IP or session cap. Country, region and city targeting. Rotation timer 2-60 minutes.",
  },
  {
    product: "Mobile rotating (3G__YEAR2027_KEEP_16__)",
    price: "Calculated in cart",
    terms: "Pay-as-you-go over 30, 60 or 90 days",
    notes: "PROXYS.IO prices mobile traffic with a volume slider at checkout instead of publishing a single per-GB figure.",
  },
];

__YEAR2027_KEEP_17__ Everything billed per address per month. */
const PER_ADDRESS = [
  { product: "Individual IPv6", price: 0.13, best: "Cheap bulk addresses for targets that accept IPv6" },
  { product: "Dynamic IP", price: 0.27, best: "Low-cost rotating address for light automation" },
  { product: "Shared IPv4 (up to 3 users)", price: 0.67, best: "Budget datacenter work where sharing is acceptable" },
  { product: "Foreign individual IPv4", price: 1.47, best: "Dedicated non-local IPv4 for geo-specific tasks" },
  { product: "IPv4 with Windows OS fingerprint", price: 1.87, best: "Sessions where the OS fingerprint should read as Windows" },
  { product: "Premium static residential IPv4", price: 3.6, best: "Long-lived accounts needing a stable residential identity" },
  { product: "Dedicated mobile IPv4, unlimited traffic", price: 56.79, best: "Private channel, session-heavy mobile work" },
];

const MOBILE_COUNTRIES = [
  "United States", "United Kingdom", "France", "Spain", "Poland", "Romania", "Bulgaria",
  "Estonia", "Moldova", "Armenia", "Ukraine", "Indonesia", "Thailand",
];

const STATIC_COUNTRIES = [
  "Ukraine", "United Kingdom", "United States", "Germany", "India", "Poland", "Spain", "Belarus",
  "Netherlands", "Kazakhstan", "France", "Turkey", "Romania", "Italy", "Brazil", "Canada",
  "Slovenia", "Lithuania", "Bangladesh", "Argentina", "Sweden", "Hong Kong", "Australia", "South Africa",
];

const PROS = [
  "Residential rotating from $1.50__YEAR2027_KEEP_18__, below most mainstream residential pricing",
  "100M+ residential addresses across 195 countries with country, region and city targeting",
  "HTTP, HTTPS and SOCKS5 issued together on every plan, no protocol upsell",
  "Per-address products from $0.13__YEAR2027_KEEP_19__ sit alongside traffic plans, so you can mix billing models",
  "Up to 100 saved targeting parameter sets per account and a 2-60 minute rotation timer",
  "Trading since 2016 under a registered UK company",
];

const CONS = [
  "Mobile traffic pricing is calculated by a cart slider rather than published as a starting rate",
  "Mobile pools run roughly 2,000-5,000 addresses per country and carrier combination",
  "Refund window is 24 hours, shorter than the multi-day trials some rivals offer",
  "Minimum static rental is one month, so there is no hourly or daily static testing option",
  "We have not independently benchmarked its success rates, so specifications here are provider-reported",
];

const USE_CASES: { title: string; body: string; link: { label: string; to: string; params?: Record<string, string> } }[] = [
  {
    title: "City-level residential scraping",
    body: "The residential product targets country, region and city and lets you store up to 100 parameter sets, which is the practical way to run one crawler across many localities without rebuilding the request config each time. At $1.50__YEAR2027_KEEP_20__ the bandwidth cost of retries hurts less than on premium networks, though you should still measure cost per successful response rather than cost per gigabyte.",
    link: { label: "web scraping use case", to: "__YEAR2027_KEEP_21__", params: { __YEAR2027_KEEP_221__ } },
  },
  {
    title: "Local SERP and rank tracking",
    body: "Search results are localised well below country level, so a national ranking is often an average that no individual city actually sees. Region and city targeting on a residential exit gives defensible local rank data, and the rotation timer can be stretched to 60 minutes so a tracker keeps one address for a batch of queries.",
    link: { label: "SEO rank monitoring", to: "__YEAR2027_KEEP_22__", params: { __YEAR2027_KEEP_222__ } },
  },
  {
    title: "Account management on static residential IPv4",
    body: "Premium static residential IPv4 at $3.60 per address per month is the product to use when an account must keep the same consumer-looking identity for weeks. Static rental has a one month minimum, so plan the address count before you buy rather than churning addresses mid-month.",
    link: { label: "social media proxies", to: "__YEAR2027_KEEP_23__", params: { __YEAR2027_KEEP_223__ } },
  },
  {
    title: "Carrier-specific mobile testing",
    body: "Mobile covers 14 countries with city and carrier selection inside each, and a single country plus carrier combination holds roughly 2,000-5,000 addresses. That is enough for app and ad checks on a named carrier, but it is a narrow pool for session-heavy jobs pinned to one location, so spread work across carriers where the task allows.",
    link: { label: "ad verification proxies", to: "__YEAR2027_KEEP_24__", params: { __YEAR2027_KEEP_224__ } },
  },
  {
    title: "Bulk low-cost address work on IPv6",
    body: "Individual IPv6 addresses from $0.13 per month are the cheapest entry point here by a wide margin. They only help when the target actually answers over IPv6, which many large sites still do not, so test a handful against your real target before buying a block.",
    link: { label: "datacenter proxy guide", to: "__YEAR2027_KEEP_25__", params: { __YEAR2027_KEEP_225__ } },
  },
  {
    title: "Cost modelling against measured alternatives",
    body: "Headline per-gigabyte price is not the number that decides your bill: blocked requests are billed bandwidth too. Run your monthly volume through our calculator, which uses our own measured success rates for the providers we benchmark, then compare the result with the $1.50__YEAR2027_KEEP_26__ residential entry point here.",
    link: { label: "true cost calculator", to: "__YEAR2027_KEEP_27__", params: { __YEAR2027_KEEP_226__ } },
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Is PROXYS.IO legit?",
    a: "PROXYS.IO is operated by ONLINE CONNECT LTD, a UK-registered company with company number 15419378, registered at 85 Great Portland Street, First Floor, London, W1W 7LT, and the service has been trading since 2016. A named legal entity, a public product catalogue with per-product pricing and a stated refund window are the basics we look for. We have not run PROXYS.IO through our own benchmark suite yet, so every performance and pool figure on this page is provider-reported rather than independently measured by us.",
  },
  {
    q: "How much does PROXYS.IO cost per GB?",
    a: "Residential rotating traffic starts at $1.50 per GB, sold in 30, 60 and 90 day plans with no IP or session cap. Mobile rotating traffic is also pay-as-you-go over 30, 60 and 90 days, but PROXYS.IO calculates the mobile rate with a volume slider in the cart instead of publishing a single starting figure, so check the cart for your volume before budgeting. Every other product is billed per address per month, not per gigabyte.",
  },
  {
    q: "What does the HEAT_RES promo code do?",
    a: "HEAT_RES gives 35% off residential proxies on pay-per-traffic pricing. Apply it at checkout on a residential traffic plan; it does not apply to the per-address static, dynamic, IPv6 or dedicated mobile products. Promo terms are set by the provider and can change, so confirm the discount is showing in the cart total before you pay.",
  },
  {
    q: "How large is the PROXYS.IO residential pool?",
    a: "The provider reports over 100 million ISP addresses across 195 countries, targetable by country, region and city, with up to 100 saved parameter sets per account and rotation on a 2 to 60 minute timer. Pool size claims across this industry are self-reported and count addresses seen over a period rather than addresses available at one moment, so treat the figure as scale positioning and test availability in the specific city you care about.",
  },
  {
    q: "Which countries have mobile proxies?",
    a: "Mobile covers 14 countries with city and carrier selection inside each, including the United States, United Kingdom, France, Spain, Poland, Romania, Bulgaria, Estonia, Moldova, Armenia, Ukraine, Indonesia and Thailand. A single country plus carrier combination holds roughly 2,000 to 5,000 addresses, which is worth knowing before you pin a session-heavy job to one narrow location.",
  },
  {
    q: "Does PROXYS.IO support SOCKS5?",
    a: "Yes. HTTP, HTTPS and SOCKS5 are issued together on every plan, so there is no separate protocol tier to buy. That matters for tooling that only speaks SOCKS5, and for non-HTTP workloads where an HTTP-only proxy would be a dead end.",
  },
  {
    q: "What is the refund policy?",
    a: "PROXYS.IO states a 24 hour refund window, and the minimum rental period on static addresses is one month. A 24 hour window is short, so treat the first day as an active test: run your real target, your real concurrency and your real geography rather than a generic connectivity check, and decide inside that window.",
  },
  {
    q: "How does PROXYS.IO compare with the providers you benchmark?",
    a: "On price, its $1.50__YEAR2027_KEEP_28__ residential entry point undercuts most of the residential networks in our __YEAR2027_KEEP_229__ benchmark. On evidence, those networks have measured success rates and response times from our own testing and PROXYS.IO does not yet, so the honest comparison is cheaper on paper, unproven in our lab. If your workload targets heavily protected sites, compare true cost per successful request in our calculator before switching.",
  },
];

export const Route = createFileRoute("__YEAR2027_KEEP_29__")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "proxys.io review, proxys io review, is proxys.io legit, proxys.io pricing, proxys.io promo code, HEAT_RES code, residential proxies from 1.50 per gb, cheap residential proxies 2027, mobile proxies by carrier, static residential ipv4, individual ipv6 proxies, socks5 residential proxy, proxys.io alternative, proxys.io vs bright data",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "ToptierProxy.com" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application__YEAR2027_KEEP_30__",
        children: JSON.stringify([
          {
            "@context": "__YEAR2027_KEEP_31__",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "__YEAR2027_KEEP_32__" },
              { "@type": "ListItem", position: 2, name: "Reviews", item: "__YEAR2027_KEEP_33__" },
              { "@type": "ListItem", position: 3, name: "PROXYS.IO Review", item: URL },
            ],
          },
          {
            "@context": "__YEAR2027_KEEP_34__",
            "@type": "Review",
            name: TITLE,
            url: URL,
            itemReviewed: {
              "@type": "Product",
              name: "PROXYS.IO",
              description:
                "Residential and mobile rotating proxies billed by traffic, plus static IPv4, IPv6, dynamic and dedicated mobile addresses billed per address per month, with HTTP, HTTPS and SOCKS5 on every plan.",
              brand: { "@type": "Brand", name: "PROXYS.IO" },
              offers: [
                {
                  "@type": "Offer",
                  name: "Residential rotating, per GB",
                  price: "1.50",
                  priceCurrency: "USD",
                  url: URL,
                  availability: "__YEAR2027_KEEP_35__",
                },
                ...PER_ADDRESS.map((p) => ({
                  "@type": "Offer",
                  name: `${p.product}, per address per month`,
                  price: p.price.toFixed(2),
                  priceCurrency: "USD",
                  url: URL,
                  availability: "__YEAR2027_KEEP_36__",
                })),
              ],
            },
            reviewRating: { "@type": "Rating", ratingValue: String(RATING), bestRating: "5", worstRating: "1" },
            author: { "@type": "Organization", name: "ToptierProxy.com" },
            publisher: { "@type": "Organization", name: "ToptierProxy.com" },
            datePublished: "__YEAR2027_KEEP_0__",
          },
          {
            "@context": "__YEAR2027_KEEP_37__",
            "@type": "Organization",
            name: "PROXYS.IO",
            legalName: "ONLINE CONNECT LTD",
            url: "__YEAR2027_KEEP_38__",
            email: "mail@proxys.io",
            foundingDate: "2016",
            identifier: "15419378",
            address: {
              "@type": "PostalAddress",
              streetAddress: "85 Great Portland Street, First Floor",
              addressLocality: "London",
              postalCode: "W1W 7LT",
              addressCountry: "GB",
            },
          },
          {
            "@context": "__YEAR2027_KEEP_39__",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          {
            "@context": "__YEAR2027_KEEP_40__",
            "@type": "WebPage",
            url: URL,
            name: TITLE,
            speakable: { "@type": "SpeakableSpecification", cssSelector: [".tt-speakable"] },
          },
        ]),
      },
    ],
  }),
  component: ProxysIoReview,
});

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const diff = rating - i;
        if (diff >= 1) return <Star key={i} className="h-5 w-5 fill-warning text-warning" />;
        if (diff >= 0.5)
          return (
            <span key={i} className="relative inline-block h-5 w-5">
              <Star className="absolute inset-0 h-5 w-5 text-muted-foreground" />
              <span className="absolute inset-0 w-1__YEAR2027_KEEP_41__ overflow-hidden">
                <Star className="h-5 w-5 fill-warning text-warning" />
              <__YEAR2027_KEEP_42__>
            <__YEAR2027_KEEP_43__>
          );
        return <Star key={i} className="h-5 w-5 text-muted-foreground" />;
      })}
      <span className="ml-1 text-sm font-bold">{rating}__YEAR2027_KEEP_44__<__YEAR2027_KEEP_45__>
    <__YEAR2027_KEEP_46__>
  );
}

function CTA({ label = "Visit PROXYS.IO", className = "" }: { label?: string; className?: string }) {
  return (
    <a
      href={AFF}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-bold text-primary-foreground shadow-lg transition-opacity hover:opacity-90 ${className}`}
    >
      {label} <ExternalLink className="h-4 w-4" />
    <__YEAR2027_KEEP_47__>
  );
}

function PromoCode({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(PROMO).then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          },
          () => setCopied(false),
        );
      }}
      aria-label={`Copy PROXYS.IO promo code ${PROMO}`}
      className={`inline-flex items-center gap-2 rounded-md border-2 border-dashed border-primary bg-primary__YEAR2027_KEEP_48__ font-mono font-bold text-primary transition-colors hover:bg-primary__YEAR2027_KEEP_49__ ${
        compact ? "h-10 px-4 text-sm" : "h-12 px-6 text-base"
      }`}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "Code copied" : PROMO}
    <__YEAR2027_KEEP_50__>
  );
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 text-2xl font-bold text-foreground md:text-3xl">
      {children}
    <__YEAR2027_KEEP_51__>
  );
}

function Figure({ src, alt, caption, eager = false }: { src: string; alt: string; caption: string; eager?: boolean }) {
  return (
    <figure className="mt-6">
      <img
        src={src}
        alt={alt}
        width={1280}
        height={694}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="w-full rounded-md border border-border bg-card shadow-card"
      />
      <figcaption className="mt-2 text-xs text-muted-foreground">{caption}<__YEAR2027_KEEP_52__>
    <__YEAR2027_KEEP_53__>
  );
}

function ProxysIoReview() {
  return (
    <PageShell
      title=""
      breadcrumb={[
        { to: "/", label: "Home" },
        { to: "__YEAR2027_KEEP_54__", label: "Reviews" },
      ]}
    >
      {__YEAR2027_KEEP_55__ Hero *__YEAR2027_KEEP_56__
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <div className="flex items-center gap-4">
            <ProviderLogo provider={{ __YEAR2027_KEEP_227__, name: "PROXYS.IO" }} size="lg" eager />
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                PROXYS.IO Review 2027
              <__YEAR2027_KEEP_57__>
              <div className="mt-2 flex items-center gap-3">
                <StarRating rating={RATING} />
                <span className="text-sm text-muted-foreground">Provider-reported specs, not yet lab-tested by us<__YEAR2027_KEEP_58__>
              <__YEAR2027_KEEP_59__>
            <__YEAR2027_KEEP_60__>
          <__YEAR2027_KEEP_61__>

          <p className="tt-speakable mt-6 text-lg leading-relaxed text-foreground__YEAR2027_KEEP_62__">
            PROXYS.IO sells rotating residential traffic from <strong>$1.50 per GB<__YEAR2027_KEEP_63__> across a reported{" "}
            <strong>100 million+ ISP addresses in 195 countries<__YEAR2027_KEEP_64__>, and pairs it with something most residential
            networks do not offer: a full catalogue of addresses billed per address per month, starting at{" "}
            <strong>$0.13 for an individual IPv6<__YEAR2027_KEEP_65__> and running up to a{" "}
            <strong>$56.79 dedicated mobile IPv4 with unlimited traffic<__YEAR2027_KEEP_66__>. HTTP, HTTPS and SOCKS5 come together on
            every plan. It is a good fit if you want cheap city-targetable residential bandwidth plus a handful of stable
            static identities on one invoice, and a weaker fit if you need published mobile per-GB pricing, a long refund
            window, or independent benchmark evidence before you commit.
          <__YEAR2027_KEEP_67__>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Globe2, label: "195 countries", sub: "Residential coverage" },
              { icon: ShieldCheck, label: "100M+ IPs", sub: "Provider-reported pool" },
              { icon: Clock, label: "2-60 min", sub: "Rotation timer" },
              { icon: Building2, label: "Since 2016", sub: "UK-registered company" },
            ].map((f) => (
              <div key={f.label} className="rounded-md border border-border bg-card p-4 shadow-card">
                <f.icon className="h-5 w-5 text-primary" />
                <p className="mt-2 text-sm font-bold text-foreground">{f.label}<__YEAR2027_KEEP_68__>
                <p className="text-xs text-muted-foreground">{f.sub}<__YEAR2027_KEEP_69__>
              <__YEAR2027_KEEP_70__>
            ))}
          <__YEAR2027_KEEP_71__>
        <__YEAR2027_KEEP_72__>

        {__YEAR2027_KEEP_73__ Offer card *__YEAR2027_KEEP_74__
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-md border-2 border-primary bg-card p-6 shadow-card">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Reader offer<__YEAR2027_KEEP_75__>
            <p className="mt-2 text-2xl font-extrabold text-foreground">35% off residential<__YEAR2027_KEEP_76__>
            <p className="mt-1 text-sm text-muted-foreground">
              Applies to residential proxies on pay-per-traffic pricing. Enter the code at checkout.
            <__YEAR2027_KEEP_77__>
            <div className="mt-4">
              <PromoCode />
            <__YEAR2027_KEEP_78__>
            <CTA className="mt-4 w-full" />
            <p className="mt-3 text-xs text-muted-foreground">
              Affiliate link. We may earn a commission at no extra cost to you. See our{" "}
              <Link to="__YEAR2027_KEEP_79__" className="underline hover:text-primary">
                disclaimers
              <__YEAR2027_KEEP_80__>
              .
            <__YEAR2027_KEEP_81__>
          <__YEAR2027_KEEP_82__>
        <__YEAR2027_KEEP_83__>
      <__YEAR2027_KEEP_84__>

      <Figure
        src={IMG.screen1}
        alt="PROXYS.IO website showing its proxy product range and pricing entry points"
        caption="The PROXYS.IO product range: traffic-billed residential and mobile plans alongside per-address IPv4, IPv6 and dynamic products."
        eager
      />

      {__YEAR2027_KEEP_85__ Pricing *__YEAR2027_KEEP_86__
      <section className="mt-14">
        <H2 id="pricing">PROXYS.IO pricing in 2027<__YEAR2027_KEEP_87__>
        <p className="mt-3 max-w-3xl text-foreground__YEAR2027_KEEP_88__">
          PROXYS.IO runs two separate billing models, and mixing them up is the easiest way to misread its pricing. Two
          products are metered by traffic; everything else is a monthly rental per address.
        <__YEAR2027_KEEP_89__>

        <h3 className="mt-8 text-xl font-bold text-foreground">Billed by traffic<__YEAR2027_KEEP_90__>
        <div className="mt-4 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left font-bold">Product<__YEAR2027_KEEP_91__>
                <th className="px-4 py-3 text-left font-bold">Price<__YEAR2027_KEEP_92__>
                <th className="px-4 py-3 text-left font-bold">Plan lengths<__YEAR2027_KEEP_93__>
                <th className="px-4 py-3 text-left font-bold">Notes<__YEAR2027_KEEP_94__>
              <__YEAR2027_KEEP_95__>
            <__YEAR2027_KEEP_96__>
            <tbody className="divide-y divide-border">
              {TRAFFIC.map((t) => (
                <tr key={t.product}>
                  <td className="px-4 py-3 font-semibold text-foreground">{t.product}<__YEAR2027_KEEP_97__>
                  <td className="px-4 py-3 font-bold text-primary">{t.price}<__YEAR2027_KEEP_98__>
                  <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_99__">{t.terms}<__YEAR2027_KEEP_100__>
                  <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_101__">{t.notes}<__YEAR2027_KEEP_102__>
                <__YEAR2027_KEEP_103__>
              ))}
            <__YEAR2027_KEEP_104__>
          <__YEAR2027_KEEP_105__>
        <__YEAR2027_KEEP_106__>
        <p className="mt-3 text-sm text-muted-foreground">
          We are not quoting a mobile per-GB figure because PROXYS.IO does not publish one: the rate is produced by a
          volume slider in the cart. Check the cart total for your own volume before budgeting.
        <__YEAR2027_KEEP_107__>

        <h3 className="mt-10 text-xl font-bold text-foreground">Billed per address, per month<__YEAR2027_KEEP_108__>
        <div className="mt-4 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left font-bold">Product<__YEAR2027_KEEP_109__>
                <th className="px-4 py-3 text-left font-bold">From (per address / month)<__YEAR2027_KEEP_110__>
                <th className="px-4 py-3 text-left font-bold">Best for<__YEAR2027_KEEP_111__>
              <__YEAR2027_KEEP_112__>
            <__YEAR2027_KEEP_113__>
            <tbody className="divide-y divide-border">
              {PER_ADDRESS.map((p) => (
                <tr key={p.product}>
                  <td className="px-4 py-3 font-semibold text-foreground">{p.product}<__YEAR2027_KEEP_114__>
                  <td className="px-4 py-3 font-bold text-primary">${p.price.toFixed(2)}<__YEAR2027_KEEP_115__>
                  <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_116__">{p.best}<__YEAR2027_KEEP_117__>
                <__YEAR2027_KEEP_118__>
              ))}
            <__YEAR2027_KEEP_119__>
          <__YEAR2027_KEEP_120__>
        <__YEAR2027_KEEP_121__>
        <ul className="mt-4 space-y-2 text-sm text-foreground__YEAR2027_KEEP_122__">
          <li>HTTP, HTTPS and SOCKS5 are issued together on every plan.<__YEAR2027_KEEP_123__>
          <li>Minimum static rental period is one month.<__YEAR2027_KEEP_124__>
          <li>The refund window is 24 hours from purchase.<__YEAR2027_KEEP_125__>
        <__YEAR2027_KEEP_126__>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <CTA label="Check current PROXYS.IO pricing" />
          <PromoCode compact />
        <__YEAR2027_KEEP_127__>
      <__YEAR2027_KEEP_128__>

      {__YEAR2027_KEEP_129__ Coverage *__YEAR2027_KEEP_130__
      <section className="mt-14">
        <H2 id="coverage">Pool size and country coverage<__YEAR2027_KEEP_131__>
        <div className="mt-4 grid gap-6 lg:grid-cols-3">
          <div className="rounded-md border border-border bg-card p-5 shadow-card">
            <h3 className="text-lg font-bold text-foreground">Residential<__YEAR2027_KEEP_132__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_133__">
              Over 100 million ISP addresses across 195 countries, targetable by country, region and city. Up to 100
              saved parameter sets per account, and rotation on a 2 to 60 minute timer with no IP or session cap.
            <__YEAR2027_KEEP_134__>
          <__YEAR2027_KEEP_135__>
          <div className="rounded-md border border-border bg-card p-5 shadow-card">
            <h3 className="text-lg font-bold text-foreground">Mobile<__YEAR2027_KEEP_136__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_137__">
              14 countries with city and carrier selection inside each. A single country plus carrier combination holds
              roughly 2,000 to 5,000 addresses, which is the number that matters for session-heavy work in one narrow
              location.
            <__YEAR2027_KEEP_138__>
            <p className="mt-3 text-xs text-muted-foreground">{MOBILE_COUNTRIES.join(", ")}<__YEAR2027_KEEP_139__>
          <__YEAR2027_KEEP_140__>
          <div className="rounded-md border border-border bg-card p-5 shadow-card">
            <h3 className="text-lg font-bold text-foreground">Static IPv4<__YEAR2027_KEEP_141__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_142__">
              Static addresses are available in 24 countries, rented monthly per address rather than metered by traffic.
            <__YEAR2027_KEEP_143__>
            <p className="mt-3 text-xs text-muted-foreground">{STATIC_COUNTRIES.join(", ")}<__YEAR2027_KEEP_144__>
          <__YEAR2027_KEEP_145__>
        <__YEAR2027_KEEP_146__>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground">
          Pool and coverage figures on this page are reported by PROXYS.IO. Every provider in this market counts
          addresses seen over a period rather than addresses live at one instant, so treat the number as scale
          positioning and verify availability in the specific city or carrier you need. Compare against the networks we
          have measured in our{" "}
          <Link to="__YEAR2027_KEEP_147__" className="font-semibold text-primary hover:underline">
            __YEAR2027_KEEP_230__ benchmark report
          <__YEAR2027_KEEP_148__>
          .
        <__YEAR2027_KEEP_149__>
        <Figure
          src={IMG.screen2}
          alt="PROXYS.IO proxy configuration and location targeting interface"
          caption="Location and rotation settings: residential targeting narrows to city level, and saved parameter sets keep configurations reusable."
        />
      <__YEAR2027_KEEP_150__>

      {__YEAR2027_KEEP_151__ Pros / cons *__YEAR2027_KEEP_152__
      <section className="mt-14">
        <H2 id="verdict">Where PROXYS.IO wins and where it does not<__YEAR2027_KEEP_153__>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="rounded-md border border-border bg-card p-6 shadow-card">
            <h3 className="text-lg font-bold text-foreground">Strengths<__YEAR2027_KEEP_154__>
            <ul className="mt-4 space-y-3">
              {PROS.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-foreground__YEAR2027_KEEP_155__">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{p}<__YEAR2027_KEEP_156__>
                <__YEAR2027_KEEP_157__>
              ))}
            <__YEAR2027_KEEP_158__>
          <__YEAR2027_KEEP_159__>
          <div className="rounded-md border border-border bg-card p-6 shadow-card">
            <h3 className="text-lg font-bold text-foreground">Limitations<__YEAR2027_KEEP_160__>
            <ul className="mt-4 space-y-3">
              {CONS.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-foreground__YEAR2027_KEEP_161__">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <span>{c}<__YEAR2027_KEEP_162__>
                <__YEAR2027_KEEP_163__>
              ))}
            <__YEAR2027_KEEP_164__>
          <__YEAR2027_KEEP_165__>
        <__YEAR2027_KEEP_166__>
      <__YEAR2027_KEEP_167__>

      {__YEAR2027_KEEP_168__ Use cases *__YEAR2027_KEEP_169__
      <section className="mt-14">
        <H2 id="use-cases">What PROXYS.IO is good for<__YEAR2027_KEEP_170__>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {USE_CASES.map((u) => (
            <div key={u.title} className="rounded-md border border-border bg-card p-6 shadow-card">
              <h3 className="text-lg font-bold text-foreground">{u.title}<__YEAR2027_KEEP_171__>
              <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_172__">{u.body}<__YEAR2027_KEEP_173__>
              <Link
                to={u.link.to}
                params={u.link.params}
                className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
              >
                Read our {u.link.label} &rarr;
              <__YEAR2027_KEEP_174__>
            <__YEAR2027_KEEP_175__>
          ))}
        <__YEAR2027_KEEP_176__>
      <__YEAR2027_KEEP_177__>

      {__YEAR2027_KEEP_178__ Company *__YEAR2027_KEEP_179__
      <section className="mt-14">
        <H2 id="company">Company and policies<__YEAR2027_KEEP_180__>
        <div className="mt-4 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <tbody className="divide-y divide-border">
              {[
                ["Operator", "ONLINE CONNECT LTD"],
                ["Company number", "15419378"],
                ["Registered address", "85 Great Portland Street, First Floor, London, W1W 7LT, United Kingdom"],
                ["Trading since", "2016"],
                ["Protocols", "HTTP, HTTPS and SOCKS5 on every plan"],
                ["Minimum static rental", "One month"],
                ["Refund window", "24 hours"],
                ["Reader discount", "HEAT_RES, 35% off residential pay-per-traffic plans"],
                ["Contact", "mail@proxys.io"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <th scope="row" className="w-56 bg-muted px-4 py-3 text-left font-bold">
                    {k}
                  <__YEAR2027_KEEP_181__>
                  <td className="px-4 py-3 text-foreground__YEAR2027_KEEP_182__">{v}<__YEAR2027_KEEP_183__>
                <__YEAR2027_KEEP_184__>
              ))}
            <__YEAR2027_KEEP_185__>
          <__YEAR2027_KEEP_186__>
        <__YEAR2027_KEEP_187__>
      <__YEAR2027_KEEP_188__>

      {__YEAR2027_KEEP_189__ FAQ *__YEAR2027_KEEP_190__
      <section className="mt-14">
        <H2 id="faq">PROXYS.IO FAQ<__YEAR2027_KEEP_191__>
        <Accordion type="single" collapsible className="mt-4">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`}>
              <AccordionTrigger className="text-left font-bold">{f.q}<__YEAR2027_KEEP_192__>
              <AccordionContent className="text-sm leading-relaxed text-foreground__YEAR2027_KEEP_193__">{f.a}<__YEAR2027_KEEP_194__>
            <__YEAR2027_KEEP_195__>
          ))}
        <__YEAR2027_KEEP_196__>
      <__YEAR2027_KEEP_197__>

      {__YEAR2027_KEEP_198__ Closing CTA *__YEAR2027_KEEP_199__
      <section className="mt-14 rounded-md border border-border bg-card p-8 text-center shadow-card">
        <h2 className="text-2xl font-bold text-foreground">Ready to test PROXYS.IO?<__YEAR2027_KEEP_200__>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-foreground__YEAR2027_KEEP_201__">
          Start on a short residential traffic plan with the HEAT_RES code, run your real target inside the 24 hour
          refund window, and only then commit to static addresses.
        <__YEAR2027_KEEP_202__>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <CTA label="Get 35% off residential" />
          <PromoCode compact />
        <__YEAR2027_KEEP_203__>
        <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <Link to="__YEAR2027_KEEP_204__" className="font-semibold text-primary hover:underline">
            All proxy reviews
          <__YEAR2027_KEEP_205__>
          <Link to="__YEAR2027_KEEP_206__" className="font-semibold text-primary hover:underline">
            Compare providers
          <__YEAR2027_KEEP_207__>
          <Link to="__YEAR2027_KEEP_208__" params={{ __YEAR2027_KEEP_228__ }} className="font-semibold text-primary hover:underline">
            True cost calculator
          <__YEAR2027_KEEP_209__>
          <Link to="__YEAR2027_KEEP_210__" className="font-semibold text-primary hover:underline">
            How we test
          <__YEAR2027_KEEP_211__>
        <__YEAR2027_KEEP_212__>
      <__YEAR2027_KEEP_213__>

      {__YEAR2027_KEEP_214__ Mobile action bar *__YEAR2027_KEEP_215__
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-3 shadow-lg lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-wider text-primary">35% off residential<__YEAR2027_KEEP_216__>
          <p className="truncate text-xs text-muted-foreground">Code HEAT_RES at checkout<__YEAR2027_KEEP_217__>
        <__YEAR2027_KEEP_218__>
        <CTA label="Visit" className="h-10 px-5" />
      <__YEAR2027_KEEP_219__>
    <__YEAR2027_KEEP_220__>
  );
}
