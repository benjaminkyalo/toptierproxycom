import { createFileRoute, Link, notFound } from "@tanstack__YEAR2027_KEEP_0__";
import { useEffect, useMemo, useState } from "react";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";
import { LongFormSection } from "@__YEAR2027_KEEP_2__";
import { getBlogPost, blogPosts } from "@__YEAR2027_KEEP_3__";
import { providers } from "@__YEAR2027_KEEP_4__";
import { ProviderLogo } from "@__YEAR2027_KEEP_5__";
import { LinkedParagraph } from "@__YEAR2027_KEEP_6__";
import { Calendar, Clock, User, ListOrdered } from "lucide-react";
import { getSerpOverride } from "@__YEAR2027_KEEP_7__";


export const Route = createFileRoute("__YEAR2027_KEEP_8__")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const ov = getSerpOverride(`__YEAR2027_KEEP_9__`);
    return {
      meta: [
        { title: ov ? ov.title : `${post.title} | ToptierProxy.com` },
        { name: "description", content: ov?.description ?? post.description },
        { name: "keywords", content: post.tags.join(", ") },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `__YEAR2027_KEEP_10__` },
        { property: "og:image", content: "__YEAR2027_KEEP_11__" },
        { property: "article:published_time", content: post.datePublished },
        ...(post.dateModified ? [{ property: "article:modified_time", content: post.dateModified }] : []),
        { property: "article:author", content: post.author },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "__YEAR2027_KEEP_12__" },
      ],
      links: [{ rel: "canonical", href: `__YEAR2027_KEEP_13__` }],
      scripts: [
        {
          type: "application__YEAR2027_KEEP_14__",
          children: JSON.stringify([
            {
              "@context": "__YEAR2027_KEEP_15__",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "__YEAR2027_KEEP_16__" },
                { "@type": "ListItem", position: 2, name: "Blog", item: "__YEAR2027_KEEP_17__" },
                { "@type": "ListItem", position: 3, name: post.title, item: `__YEAR2027_KEEP_18__` },
              ],
            },
            {
              "@context": "__YEAR2027_KEEP_19__",
              "@type": "Article",
              headline: post.title,
              description: post.description,
              image: "__YEAR2027_KEEP_20__",
              author: { "@type": "Person", name: post.author },
              publisher: { "@type": "Organization", name: "ToptierProxy.com", url: "__YEAR2027_KEEP_21__", logo: { "@type": "ImageObject", url: "__YEAR2027_KEEP_22__" } },
              datePublished: post.datePublished,
              dateModified: post.dateModified ?? post.datePublished,
              ...(post.sources?.length ? { citation: post.sources.map((s) => s.url) } : {}),
              mainEntityOfPage: { "@type": "WebPage", "@id": `__YEAR2027_KEEP_23__` },
              keywords: post.tags.join(", "),
            },
            ...(post.faq && post.faq.length > 0
              ? [{
                  "@context": "__YEAR2027_KEEP_24__",
                  "@type": "FAQPage",
                  mainEntity: post.faq.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }]
              : []),
          ]),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <PageShell title="Article not found">
      <p>That article doesn't exist.<__YEAR2027_KEEP_25__>
      <Link to="__YEAR2027_KEEP_26__" className="font-bold text-primary underline">Back to all articles<__YEAR2027_KEEP_27__>
    <__YEAR2027_KEEP_28__>
  ),
  errorComponent: ({ error }) => (
    <PageShell title="Something went wrong"><p>{error.message}<__YEAR2027_KEEP_29__><__YEAR2027_KEEP_30__>
  ),
  component: BlogPostPage,
});

function slugifyHeading(s: string) {
  return s.toLowerCase().replace(__YEAR2027_KEEP_31__, "-").replace(__YEAR2027_KEEP_32__, "");
}

function useReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setPct(total > 0 ? Math.min(100, Math.max(0, (h.scrollTop / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return pct;
}

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: NonNullable<ReturnType<typeof getBlogPost>> };
  const progress = useReadingProgress();

  const related = useMemo(() => {
    __YEAR2027_KEEP_33__ Prefer posts that share tags or category
    const others = blogPosts.filter((p) => p.slug !== post.slug);
    const scored = others.map((p) => {
      const shared = p.tags.filter((t) => post.tags.includes(t)).length;
      const catBonus = p.category === post.category ? 1 : 0;
      return { p, score: shared * 2 + catBonus };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 6).map((s) => s.p);
  }, [post]);

  __YEAR2027_KEEP_34__ Curated internal links by tag — deep-links to guides, use-cases, countries, reviews
  const exploreLinks = useMemo(() => {
    const tagStr = (post.tags.join(" ") + " " + post.title).toLowerCase();
    const has = (...ks: string[]) => ks.some((k) => tagStr.includes(k));
    const links: { label: string; href: string; kind: string }[] = [];
    if (has("residential")) links.push({ label: "Best Residential Proxies 2027", href: "__YEAR2027_KEEP_35__", kind: "Guide" });
    if (has("datacenter")) links.push({ label: "Best Datacenter Proxies 2027", href: "__YEAR2027_KEEP_36__", kind: "Guide" });
    if (has("isp", "static")) links.push({ label: "Best ISP Proxies 2027", href: "__YEAR2027_KEEP_37__", kind: "Guide" });
    if (has("mobile", "instagram", "tiktok")) links.push({ label: "Best Mobile Proxies 2027", href: "__YEAR2027_KEEP_38__", kind: "Guide" });
    if (has("scraping", "scrape", "cloudflare", "anti-bot")) links.push({ label: "Best Proxies for Web Scraping", href: "__YEAR2027_KEEP_39__", kind: "Use case" });
    if (has("google", "serp", "seo")) links.push({ label: "Best SERP APIs 2027", href: "__YEAR2027_KEEP_40__", kind: "Guide" });
    if (has("amazon", "e-commerce", "price")) links.push({ label: "E-commerce Price Monitoring Proxies", href: "__YEAR2027_KEEP_41__", kind: "Use case" });
    if (has("ad ")) links.push({ label: "Ad Verification Proxies", href: "__YEAR2027_KEEP_42__", kind: "Use case" });
    if (has("sneaker")) links.push({ label: "Sneaker Copping Proxies", href: "__YEAR2027_KEEP_43__", kind: "Use case" });
    if (has("legal", "gdpr", "compliance", "ethics", "sourcing")) links.push({ label: "How We Test Proxies", href: "__YEAR2027_KEEP_44__", kind: "Trust" });
    if (has("pricing", "cheap", "budget")) links.push({ label: "Compare Proxy Providers", href: "__YEAR2027_KEEP_45__", kind: "Tool" });
    if (has("scraping api", "unblocker")) links.push({ label: "Scraper API Comparison Hub", href: "__YEAR2027_KEEP_46__", kind: "Hub" });
    __YEAR2027_KEEP_47__ Always-on evergreen hubs
    links.push({ label: "All Proxy Provider Reviews", href: "__YEAR2027_KEEP_48__", kind: "Hub" });
    links.push({ label: "Proxies by Country", href: "__YEAR2027_KEEP_49__", kind: "Hub" });
    if (post.recommendedProvider) {
      links.unshift({ label: `Read our full ${post.recommendedProvider.replace(__YEAR2027_KEEP_50__, " ")} review`, href: `__YEAR2027_KEEP_51__`, kind: "Review" });
    }
    __YEAR2027_KEEP_52__ De-dupe by href, cap at 9
    const seen = new Set<string>();
    return links.filter((l) => (seen.has(l.href) ? false : (seen.add(l.href), true))).slice(0, 9);
  }, [post]);

  __YEAR2027_KEEP_53__ Top 3 affiliate alternatives (recommended first, then top-rated)
  const topPicks = useMemo(() => {
    const rec = post.recommendedProvider
      ? providers.find((p) => p.slug === post.recommendedProvider)
      : null;
    const sorted = [...providers].sort((a, b) => b.rating - a.rating);
    const picks: typeof providers = [];
    if (rec) picks.push(rec);
    for (const p of sorted) {
      if (picks.length >= 3) break;
      if (!picks.find((x) => x.slug === p.slug)) picks.push(p);
    }
    return picks;
  }, [post]);

  const tocItems = post.body.map((s) => ({ id: slugifyHeading(s.heading), label: s.heading }));
  const midIndex = Math.min(2, Math.max(1, Math.floor(post.body.length / 2)));
  const recProvider = post.recommendedProvider
    ? providers.find((p) => p.slug === post.recommendedProvider)
    : null;

  return (
    <PageShell
      title={post.title}
      intro={post.excerpt}
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_54__", label: "Blog" }]}
    >
      {__YEAR2027_KEEP_55__ Reading progress bar *__YEAR2027_KEEP_56__
      <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-primary transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      <__YEAR2027_KEEP_57__>

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_260px]">
        <article>
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> {post.author}<__YEAR2027_KEEP_58__>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.datePublished}<__YEAR2027_KEEP_59__>
            {post.dateModified && <span className="text-muted-foreground">Updated {post.dateModified}<__YEAR2027_KEEP_60__>}
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime}<__YEAR2027_KEEP_61__>
            <span className="rounded bg-primary__YEAR2027_KEEP_62__ px-2 py-0.5 text-xs font-bold text-primary">{post.category}<__YEAR2027_KEEP_63__>
          <__YEAR2027_KEEP_64__>

          {post.sponsoredProviders?.length ? (
            <aside className="mb-8 border-y border-border bg-muted__YEAR2027_KEEP_65__ px-4 py-5 sm:px-6">
              <p className="text-xs font-bold uppercase text-muted-foreground">Sponsored partners · separate from our tested ranking<__YEAR2027_KEEP_66__>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {post.sponsoredProviders.map((slug) => {
                  const partner = slug === "nodemaven"
                    ? { name: "NodeMaven", url: "__YEAR2027_KEEP_67__" }
                    : slug === "live-proxies"
                      ? { name: "Live Proxies", url: "__YEAR2027_KEEP_68__" }
                      : { name: "Floppydata", url: "__YEAR2027_KEEP_69__" };
                  return (
                    <div key={slug} className="flex min-w-0 items-center gap-3 border-t border-border pt-4 first:border-0 first:pt-0 sm:first:border-t sm:first:pt-4">
                      <ProviderLogo provider={{ slug, name: partner.name }} size="md" />
                      <div className="min-w-0 flex-1">
                        <h2 className="font-bold">{partner.name}<__YEAR2027_KEEP_70__>
                        <p className="text-xs text-muted-foreground">Sponsored placement; not independently ranked in this article.<__YEAR2027_KEEP_71__>
                      <__YEAR2027_KEEP_72__>
                      <a href={partner.url} target="_blank" rel="noopener noreferrer sponsored nofollow" className="shrink-0 text-sm font-bold text-primary underline underline-offset-4">Visit site<__YEAR2027_KEEP_73__>
                    <__YEAR2027_KEEP_74__>
                  );
                })}
              <__YEAR2027_KEEP_75__>
            <__YEAR2027_KEEP_76__>
          ) : null}

          <Prose>
            {post.body.map((section, idx) => (
              <div key={section.heading}>
                <h2 id={slugifyHeading(section.heading)}>{section.heading}<__YEAR2027_KEEP_77__>
                {section.paragraphs.map((p, i) => <LinkedParagraph key={i} text={p} />)}
                {section.list && <ul>{section.list.map((l) => <li key={l}>{l}<__YEAR2027_KEEP_78__>)}<__YEAR2027_KEEP_79__>}

                {__YEAR2027_KEEP_80__ Mid-article inline affiliate CTA *__YEAR2027_KEEP_81__
                {idx === midIndex && recProvider && (
                  <aside className="not-prose my-8 rounded-md border-l-4 border-primary bg-accent__YEAR2027_KEEP_82__ p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <ProviderLogo provider={recProvider} size="md" />
                      <div className="flex-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-primary">Our top pick for this<__YEAR2027_KEEP_83__>
                        <div className="mt-1 text-base font-bold text-foreground">{recProvider.name} — {recProvider.tagline}<__YEAR2027_KEEP_84__>
                        {recProvider.startingPriceGB && (
                          <div className="text-xs text-muted-foreground">From ${recProvider.startingPriceGB}__YEAR2027_KEEP_85__ · {"⭐".repeat(Math.round(recProvider.rating))} {recProvider.rating}__YEAR2027_KEEP_86__<__YEAR2027_KEEP_87__>
                        )}
                      <__YEAR2027_KEEP_88__>
                      <a
                        href={`__YEAR2027_KEEP_89__`}
                        target="_blank"
                        rel="noopener noreferrer sponsored nofollow"
                        className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-5 text-sm font-bold !text-primary-foreground !no-underline hover:bg-brand-blue-hover"
                      >
                        Get Deal →
                      <__YEAR2027_KEEP_90__>
                    <__YEAR2027_KEEP_91__>
                  <__YEAR2027_KEEP_92__>
                )}
              <__YEAR2027_KEEP_93__>
            ))}
          <__YEAR2027_KEEP_94__>

          {__YEAR2027_KEEP_95__ Editor's pick block (full) *__YEAR2027_KEEP_96__
          {recProvider && (
            <aside className="mt-10 rounded-md border-2 border-primary__YEAR2027_KEEP_97__ bg-card p-6 shadow-card">
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Editor&apos;s pick<__YEAR2027_KEEP_98__>
              <div className="mt-3 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <ProviderLogo provider={recProvider} size="lg" />
                <div className="flex-1">
                  <div className="text-lg font-bold">{recProvider.name}<__YEAR2027_KEEP_99__>
                  <div className="text-sm text-foreground__YEAR2027_KEEP_100__">{recProvider.tagline}<__YEAR2027_KEEP_101__>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {"⭐".repeat(Math.round(recProvider.rating))} {recProvider.rating}__YEAR2027_KEEP_102__
                    {recProvider.startingPriceGB ? ` · From $${recProvider.startingPriceGB}__YEAR2027_KEEP_103__` : ""}
                  <__YEAR2027_KEEP_104__>
                <__YEAR2027_KEEP_105__>
                <a
                  href={`__YEAR2027_KEEP_106__`}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-brand-blue-hover"
                >
                  Visit Site →
                <__YEAR2027_KEEP_107__>
              <__YEAR2027_KEEP_108__>
            <__YEAR2027_KEEP_109__>
          )}

          {__YEAR2027_KEEP_110__ Top 3 alternatives widget *__YEAR2027_KEEP_111__
          <section className="mt-10 rounded-md border border-border bg-card p-6 shadow-card">
            <h2 className="text-xl font-bold">Compare the top 3 providers<__YEAR2027_KEEP_112__>
            <p className="mt-1 text-sm text-muted-foreground">
              Side-by-side picks our reviewers benchmarked this quarter.
            <__YEAR2027_KEEP_113__>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {topPicks.map((p, i) => (
                <a
                  key={p.slug}
                  href={`__YEAR2027_KEEP_114__`}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="group flex flex-col rounded-md border border-border bg-background p-4 hover:border-primary hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-primary__YEAR2027_KEEP_115__ px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                      #{i + 1} pick
                    <__YEAR2027_KEEP_116__>
                    <ProviderLogo provider={p} size="sm" />
                  <__YEAR2027_KEEP_117__>
                  <div className="mt-3 font-bold text-foreground group-hover:text-primary">{p.name}<__YEAR2027_KEEP_118__>
                  <div className="text-xs text-muted-foreground">{p.tagline}<__YEAR2027_KEEP_119__>
                  <div className="mt-2 text-xs">
                    {"⭐".repeat(Math.round(p.rating))} {p.rating}__YEAR2027_KEEP_120__
                    {p.startingPriceGB ? ` · $${p.startingPriceGB}__YEAR2027_KEEP_121__` : ""}
                  <__YEAR2027_KEEP_122__>
                  <div className="mt-3 text-xs font-bold text-primary group-hover:underline">Visit Site →<__YEAR2027_KEEP_123__>
                <__YEAR2027_KEEP_124__>
              ))}
            <__YEAR2027_KEEP_125__>
          <__YEAR2027_KEEP_126__>

          {__YEAR2027_KEEP_127__ FAQ *__YEAR2027_KEEP_128__
          {post.faq && post.faq.length > 0 && (
            <section className="mt-12 border-t border-border pt-8">
              <h2 className="text-2xl font-bold">Frequently asked questions<__YEAR2027_KEEP_129__>
              <div className="mt-4 divide-y divide-border">
                {post.faq.map((f) => (
                  <details key={f.q} className="group py-4">
                    <summary className="cursor-pointer list-none text-base font-bold marker:hidden">
                      <span className="mr-2 text-primary group-open:rotate-90 inline-block transition-transform">›<__YEAR2027_KEEP_130__>
                      {f.q}
                    <__YEAR2027_KEEP_131__>
                    <p className="mt-2 pl-5 text-sm leading-relaxed text-foreground__YEAR2027_KEEP_132__">{f.a}<__YEAR2027_KEEP_133__>
                  <__YEAR2027_KEEP_134__>
                ))}
              <__YEAR2027_KEEP_135__>
            <__YEAR2027_KEEP_136__>
          )}

          {!post.omitLongForm && <LongFormSection variant="blog" topic={post.title} />}
          {post.sources?.length ? (
            <section className="mt-10 border-t border-border pt-6">
              <h2 className="text-xl font-bold">Sources and further reading<__YEAR2027_KEEP_137__>
              <ul className="mt-4 space-y-3 text-sm">
                {post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{source.label}<__YEAR2027_KEEP_138__><__YEAR2027_KEEP_139__>)}
              <__YEAR2027_KEEP_140__>
            <__YEAR2027_KEEP_141__>
          ) : null}
          {post.relatedLinks?.length ? (
            <section className="mt-8 border-t border-border pt-6">
              <h2 className="text-xl font-bold">Put this guide into practice<__YEAR2027_KEEP_142__>
              <ul className="mt-4 space-y-3 text-sm">
                {post.relatedLinks.map((link) => <li key={link.url}><a href={link.url} className="text-primary underline underline-offset-4">{link.label}<__YEAR2027_KEEP_143__><__YEAR2027_KEEP_144__>)}
              <__YEAR2027_KEEP_145__>
            <__YEAR2027_KEEP_146__>
          ) : null}

          <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
            {post.tags.map((t) => (
              <span key={t} className="rounded bg-muted px-3 py-1 text-xs font-semibold text-foreground">#{t}<__YEAR2027_KEEP_147__>
            ))}
          <__YEAR2027_KEEP_148__>

          <div className="mt-12 border-t border-border pt-8">
            <h3 className="text-xl font-bold">Explore more on ToptierProxy<__YEAR2027_KEEP_149__>
            <p className="mt-1 text-sm text-muted-foreground">Hand-picked guides, reviews and tools related to this article.<__YEAR2027_KEEP_150__>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {exploreLinks.map((l) => (
                <a key={l.href} href={l.href} className="group rounded-md border border-border bg-card p-4 hover:border-primary">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary">{l.kind}<__YEAR2027_KEEP_151__>
                  <div className="mt-1 text-sm font-bold text-foreground group-hover:text-primary">{l.label} →<__YEAR2027_KEEP_152__>
                <__YEAR2027_KEEP_153__>
              ))}
            <__YEAR2027_KEEP_154__>
          <__YEAR2027_KEEP_155__>

          <div className="mt-10 border-t border-border pt-8">
            <h3 className="text-xl font-bold">Related articles<__YEAR2027_KEEP_156__>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} to="__YEAR2027_KEEP_157__" params={{ slug: r.slug }} className="rounded-md border border-border bg-card p-4 hover:border-primary">
                  <div className="text-xs font-bold text-primary">{r.category.toUpperCase()}<__YEAR2027_KEEP_158__>
                  <div className="mt-1 font-bold">{r.title}<__YEAR2027_KEEP_159__>
                <__YEAR2027_KEEP_160__>
              ))}
            <__YEAR2027_KEEP_161__>
          <__YEAR2027_KEEP_162__>
        <__YEAR2027_KEEP_163__>

        {__YEAR2027_KEEP_164__ Sticky sidebar: Table of contents + mini affiliate *__YEAR2027_KEEP_165__
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <nav className="rounded-md border border-border bg-card p-5 shadow-card">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <ListOrdered className="h-4 w-4" /> On this page
              <__YEAR2027_KEEP_166__>
              <ol className="space-y-2 text-sm">
                {tocItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-foreground__YEAR2027_KEEP_167__ hover:text-primary"
                    >
                      <span className="mr-1 text-xs text-muted-foreground">{i + 1}.<__YEAR2027_KEEP_168__>
                      {item.label}
                    <__YEAR2027_KEEP_169__>
                  <__YEAR2027_KEEP_170__>
                ))}
              <__YEAR2027_KEEP_171__>
            <__YEAR2027_KEEP_172__>

            {recProvider && (
              <a
                href={`__YEAR2027_KEEP_173__`}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="block rounded-md border-2 border-primary__YEAR2027_KEEP_174__ bg-card p-5 text-center shadow-card hover:border-primary"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-primary">Editor&apos;s pick<__YEAR2027_KEEP_175__>
                <div className="mt-3 flex justify-center">
                  <ProviderLogo provider={recProvider} size="md" />
                <__YEAR2027_KEEP_176__>
                <div className="mt-3 text-sm font-bold">{recProvider.name}<__YEAR2027_KEEP_177__>
                {recProvider.startingPriceGB && (
                  <div className="text-xs text-muted-foreground">From ${recProvider.startingPriceGB}__YEAR2027_KEEP_178__<__YEAR2027_KEEP_179__>
                )}
                <div className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-primary px-3 py-2 text-xs font-bold text-primary-foreground hover:bg-brand-blue-hover">
                  Visit Site →
                <__YEAR2027_KEEP_180__>
              <__YEAR2027_KEEP_181__>
            )}
          <__YEAR2027_KEEP_182__>
        <__YEAR2027_KEEP_183__>
      <__YEAR2027_KEEP_184__>
    <__YEAR2027_KEEP_185__>
  );
}
