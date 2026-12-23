import { createFileRoute, Link } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";

export const Route = createFileRoute("__YEAR2027_KEEP_2__")({
  head: () => ({
    meta: [
      { title: "Proxy Resources & Tools — ToptierProxy.com" },
      { name: "description", content: "Free proxy tools, calculators, glossaries and reference guides — everything you need to choose, configure and benchmark proxies." },
      { property: "og:title", content: "Proxy Resources & Tools" },
      { property: "og:description", content: "Free proxy tools, calculators and reference guides." },
      { tagName: "link", rel: "canonical", href: "__YEAR2027_KEEP_3__" },
      { property: "og:url", content: "__YEAR2027_KEEP_4__" },
      { property: "og:site_name", content: "ToptierProxy.com" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    ],
  }),
  component: ResourcesPage,
});

const resources = [
  { title: "Browser Fingerprint Checker", desc: "Live WebRTC leak test plus canvas, WebGL and device fingerprint.", to: "__YEAR2027_KEEP_5__" },
  { title: "What Is My Proxy IP", desc: "See the IP, country and ISP websites actually see.", to: "__YEAR2027_KEEP_6__" },
  { title: "User-Agent Generator", desc: "Copy real, current 2027 browser user agent strings.", to: "__YEAR2027_KEEP_7__" },
  { title: "Proxy Glossary", desc: "Every proxy term explained in plain English.", to: "__YEAR2027_KEEP_8__" },
  { title: "Bandwidth Cost Calculator", desc: "Estimate monthly proxy spend from your scrape volume.", to: "__YEAR2027_KEEP_9__" },
  { title: "Proxy Type Cheatsheet", desc: "Residential vs datacenter vs ISP vs mobile - when to use what.", to: "__YEAR2027_KEEP_10__" },
  { title: "Anti-Bot Reference", desc: "How Cloudflare, DataDome, PerimeterX and Akamai actually work.", to: "__YEAR2027_KEEP_11__" },
  { title: "HTTP vs SOCKS5 Guide", desc: "When each protocol matters - and when it doesn't.", to: "__YEAR2027_KEEP_12__" },
  { title: "Sticky vs Rotating Sessions", desc: "Pick the right session strategy for your workload.", to: "__YEAR2027_KEEP_13__" },
];

function ResourcesPage() {
  return (
    <PageShell title="Resources & tools" intro="Free tools, calculators and reference guides for picking, configuring and benchmarking proxies." breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_14__", label: "Resources" }]}>
      <div className="grid gap-4 md:grid-cols-2">
        {resources.map((r) => (
          <a key={r.to} href={r.to} className="rounded-md border border-border bg-card p-6 shadow-card hover:shadow-card-hover">
            <h2 className="text-lg font-bold">{r.title}<__YEAR2027_KEEP_15__>
            <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_16__">{r.desc}<__YEAR2027_KEEP_17__>
          <__YEAR2027_KEEP_18__>
        ))}
      <__YEAR2027_KEEP_19__>
      <Prose>
        <h2>Why we built these tools<__YEAR2027_KEEP_20__>
        <p>Picking the right proxy is hard because the industry intentionally keeps things confusing. Every tool on this page exists to make one specific decision easier — whether that's understanding terminology, estimating cost or picking the right protocol.<__YEAR2027_KEEP_21__>
      <__YEAR2027_KEEP_22__>
    <__YEAR2027_KEEP_23__>
  );
}
