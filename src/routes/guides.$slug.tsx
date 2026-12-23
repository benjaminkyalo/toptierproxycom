import { Fragment } from "react";
import { createFileRoute, Link, notFound } from "@tanstack__YEAR2027_KEEP_4__";
import { speakablePage, benchmarkDataset } from "@__YEAR2027_KEEP_5__";
import { Star, Award } from "lucide-react";
import { PageShell, Prose } from "@__YEAR2027_KEEP_6__";
import { LongFormSection } from "@__YEAR2027_KEEP_7__";
import { providers } from "@__YEAR2027_KEEP_8__";
import { getGuide, guides } from "@__YEAR2027_KEEP_9__";
import { LinkedParagraph } from "@__YEAR2027_KEEP_10__";
import { ProviderLogo } from "@__YEAR2027_KEEP_11__";

export const Route = createFileRoute("__YEAR2027_KEEP_12__")({
  loader: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { guide } = loaderData;
    const title = guide.metaTitle ?? `${guide.title} | ToptierProxy.com`;
    const description = guide.metaDescription ?? guide.description;
    const url = `__YEAR2027_KEEP_13__`;
    const ranked = guide.providerSlugs
      .map((s) => providers.find((x) => x.slug === s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: guide.primaryKeywords?.join(", ") ?? `${guide.shortLabel}, best ${guide.shortLabel}, ${guide.shortLabel} 2027, top ${guide.shortLabel}` },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { rel: "canonical", href: url } as never,
      ],
      scripts: [
        {
          type: "application__YEAR2027_KEEP_14__",
          children: JSON.stringify({
            "@context": "__YEAR2027_KEEP_15__",
            "@graph": [
              {
                "@type": "ItemList",
                "@id": `${url}#itemlist`,
                name: guide.metaTitle ?? guide.title,
                url,
                numberOfItems: ranked.length,
                itemListElement: ranked.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": "Product",
                    name: p.name,
                    url: `__YEAR2027_KEEP_16__`,
                    description: p.shortDescription,
                    brand: { "@type": "Brand", name: p.name },
                    offers: {
                      "@type": "Offer",
                      price: String(p.startingPriceGB),
                      priceCurrency: "USD",
                      availability: "__YEAR2027_KEEP_17__",
                      url: `__YEAR2027_KEEP_18__`,
                    },
                    aggregateRating: {
                      "@type": "AggregateRating",
                      ratingValue: String(p.rating),
                      bestRating: "5",
                      worstRating: "1",
                      ratingCount: 30 + i,
                    },
                  },
                })),
              },
            ],
          }),
        },
        {
          type: "application__YEAR2027_KEEP_19__",
          children: JSON.stringify([
            speakablePage({ url, name: title, description, dateModified: "__YEAR2027_KEEP_0__" }),
            benchmarkDataset({
              url,
              name: `${guide.shortLabel} ranking dataset 2027 — price, pool size and score`,
              description: `Ranked 2027 test dataset behind our ${guide.shortLabel} guide: ${ranked.length} providers tested on paid accounts, with entry price per GB, IP pool size, country coverage, editorial rating out of 5 and Trust Score out of 100.`,
              rowCount: ranked.length,
              temporalCoverage: "__YEAR2027_KEEP_1____YEAR2027_KEEP_20__",
              dateModified: "__YEAR2027_KEEP_3__",
              keywords: guide.primaryKeywords ?? [guide.shortLabel, `best ${guide.shortLabel} 2027`],
              variableMeasured: [
                { name: "Entry price per GB", unitText: "USD" },
                { name: "IP pool size" },
                { name: "Country coverage" },
                { name: "Editorial rating", minValue: 0, maxValue: 5 },
                { name: "Trust Score", minValue: 0, maxValue: 100 },
              ],
            }),
          ]),
        },
      ],
    };
  },

  notFoundComponent: () => (
    <PageShell title="Guide not found">
      <p>That guide doesn't exist.<__YEAR2027_KEEP_21__>
      <Link to="__YEAR2027_KEEP_22__" className="font-bold text-primary underline">Back to all guides<__YEAR2027_KEEP_23__>
    <__YEAR2027_KEEP_24__>
  ),
  errorComponent: ({ error }) => (
    <PageShell title="Something went wrong"><p>{error instanceof Error ? (error instanceof Error ? error.message : String(error)) : String(error)}<__YEAR2027_KEEP_25__><__YEAR2027_KEEP_26__>
  ),
  component: GuidePage,
});

function GuidePage() {
  const { guide } = Route.useLoaderData() as { guide: NonNullable<ReturnType<typeof getGuide>> };
  const ranked = guide.providerSlugs
    .map((s) => providers.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 6);

  return (
    <PageShell
      title={guide.title}
      intro={guide.intro}
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_27__", label: "Guides" }]}
    >
      <Prose>
        <LinkedParagraph text={guide.body} />
        {guide.contextParagraph && (() => {
          const pc = guide.partnerCard;
          const text = guide.contextParagraph;
          const i = pc ? text.indexOf(pc.name) : -1;
          if (!pc || i < 0) return <p>{text}<__YEAR2027_KEEP_28__>;
          return (
            <p>
              {text.slice(0, i)}
              <a href={pc.visitUrl} target="_blank" rel="noopener noreferrer">{pc.name}<__YEAR2027_KEEP_29__>
              {text.slice(i + pc.name.length)}
            <__YEAR2027_KEEP_30__>
          );
        })()}
        <p>Below, our team's 2027 ranking — based on 1,000+ hours of hands-on testing across 35 vendors, with success rates measured on Cloudflare-, DataDome- and PerimeterX-protected targets.<__YEAR2027_KEEP_31__>
      <__YEAR2027_KEEP_32__>

      {guide.sponsoredProvider === "floppydata" && (
        <aside className="mt-6 flex flex-col gap-4 border-y border-border bg-muted__YEAR2027_KEEP_33__ px-4 py-5 sm:flex-row sm:items-center sm:px-6">
          <ProviderLogo provider={{ __YEAR2027_KEEP_151__, name: "Floppydata" }} size="lg" />
          <div className="flex-1">
            <p className="text-xs font-bold uppercase text-muted-foreground">Sponsored provider<__YEAR2027_KEEP_34__>
            <h2 className="mt-1 text-lg font-bold">Floppydata<__YEAR2027_KEEP_35__>
            <p className="mt-1 text-sm text-muted-foreground">Explore Floppydata's proxy offerings. This sponsor feature is separate from the independently ordered provider ranking below.<__YEAR2027_KEEP_36__>
          <__YEAR2027_KEEP_37__>
          <a href="__YEAR2027_KEEP_38__" target="_blank" rel="noopener noreferrer sponsored nofollow" className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-brand-blue-hover">Visit Floppydata<__YEAR2027_KEEP_39__>
        <__YEAR2027_KEEP_40__>
      )}

      <div className="mt-6 w-full overflow-x-auto rounded-md border border-border [-webkit-overflow-scrolling:touch]">
        <table className="w-full min-w-[480px] text-xs sm:text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-2 py-2 text-left font-bold sm:px-4 sm:py-3">Provider<__YEAR2027_KEEP_41__>
              <th className="px-2 py-2 text-left font-bold sm:px-4 sm:py-3">Rating<__YEAR2027_KEEP_42__>
              <th className="px-2 py-2 text-left font-bold sm:px-4 sm:py-3">Starting Price<__YEAR2027_KEEP_43__>
              <th className="px-2 py-2 text-left font-bold sm:px-4 sm:py-3">Pool Size<__YEAR2027_KEEP_44__>
            <__YEAR2027_KEEP_45__>
          <__YEAR2027_KEEP_46__>
          <tbody className="divide-y divide-border">
            {ranked.map((p, i) => (
              <Fragment key={p.slug}>
              {guide.partnerCard && i === Math.min(Math.max(guide.partnerCard.position, 1), ranked.length) - 1 && ((pc) => (
                <tr key={pc.slug}>
                  <td className="px-2 py-2 font-semibold sm:px-4 sm:py-3">
                    {pc.reviewUrl ? <Link to={pc.reviewUrl} className="text-primary hover:underline">{pc.name}<__YEAR2027_KEEP_47__> : pc.name}
                  <__YEAR2027_KEEP_48__>
                  <td className="px-2 py-2 sm:px-4 sm:py-3">{pc.rating}__YEAR2027_KEEP_49__<__YEAR2027_KEEP_50__>
                  <td className="px-2 py-2 sm:px-4 sm:py-3">{pc.from}<__YEAR2027_KEEP_51__>
                  <td className="px-2 py-2 sm:px-4 sm:py-3">{pc.pool}<__YEAR2027_KEEP_52__>
                <__YEAR2027_KEEP_53__>
              ))(guide.partnerCard)}
              <tr>
                <td className="px-2 py-2 font-semibold sm:px-4 sm:py-3">
                  <Link to="__YEAR2027_KEEP_54__" params={{ slug: p.slug }} className="text-primary hover:underline">{p.name}<__YEAR2027_KEEP_55__>
                <__YEAR2027_KEEP_56__>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{p.rating}__YEAR2027_KEEP_57__<__YEAR2027_KEEP_58__>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{p.startingPriceGB ? `$${p.startingPriceGB}__YEAR2027_KEEP_59__` : "-"}<__YEAR2027_KEEP_60__>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{p.poolSize ?? "-"}<__YEAR2027_KEEP_61__>
              <__YEAR2027_KEEP_62__>
              <__YEAR2027_KEEP_63__>
            ))}
            {(guide.extraProviders ?? []).map((p) => (
              <tr key={p.name}>
                <td className="px-2 py-2 font-semibold sm:px-4 sm:py-3">
                  <Link to={p.url} className="text-primary hover:underline">{p.name}<__YEAR2027_KEEP_64__>
                <__YEAR2027_KEEP_65__>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{p.rating}__YEAR2027_KEEP_66__<__YEAR2027_KEEP_67__>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{p.startingPrice}<__YEAR2027_KEEP_68__>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{p.poolSize}<__YEAR2027_KEEP_69__>
              <__YEAR2027_KEEP_70__>
            ))}
          <__YEAR2027_KEEP_71__>
        <__YEAR2027_KEEP_72__>
      <__YEAR2027_KEEP_73__>

      <Prose>
        <h2>The {ranked.length + (guide.partnerCard ? 1 : 0)} best picks for {guide.shortLabel}<__YEAR2027_KEEP_74__>
      <__YEAR2027_KEEP_75__>

      <ol className="mt-6 space-y-4">
        {ranked.flatMap((p, i) => {
          const pc = guide.partnerCard;
          const pos = pc ? Math.min(Math.max(pc.position, 1), ranked.length + 1) : 0;
          const items: ({ kind: "ranked"; p: typeof p } | { kind: "partner" })[] = [];
          if (pc && i === pos - 1) items.push({ kind: "partner" });
          items.push({ kind: "ranked", p });
          if (pc && i === ranked.length - 1 && pos === ranked.length + 1) items.push({ kind: "partner" });
          return items;
        }).map((item, idx) => item.kind === "partner" && guide.partnerCard ? (
          <li key={guide.partnerCard.slug} className="rounded-md border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{idx + 1}<__YEAR2027_KEEP_76__>
                  <span className="text-xl font-bold">{guide.partnerCard.name}<__YEAR2027_KEEP_77__>
                <__YEAR2027_KEEP_78__>
                <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_79__">{guide.partnerCard.description}<__YEAR2027_KEEP_80__>
              <__YEAR2027_KEEP_81__>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(guide.partnerCard!.rating) ? "fill-warning text-warning" : "text-muted-foreground"}`} />
                ))}
                <span className="ml-1 text-sm font-bold">{guide.partnerCard.rating}<__YEAR2027_KEEP_82__>
              <__YEAR2027_KEEP_83__>
            <__YEAR2027_KEEP_84__>
            <div className="mt-4 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
              <div><strong className="text-foreground">From:<__YEAR2027_KEEP_85__> {guide.partnerCard.from}<__YEAR2027_KEEP_86__>
              <div><strong className="text-foreground">Pool:<__YEAR2027_KEEP_87__> {guide.partnerCard.pool}<__YEAR2027_KEEP_88__>
              <div><strong className="text-foreground">Best for:<__YEAR2027_KEEP_89__> {guide.partnerCard.bestFor}<__YEAR2027_KEEP_90__>
            <__YEAR2027_KEEP_91__>
            <div className="mt-4 flex flex-wrap gap-3">
              {guide.partnerCard.reviewUrl && (
                <Link to={guide.partnerCard.reviewUrl} className="inline-flex h-9 items-center justify-center rounded-md border border-primary px-4 text-sm font-bold text-primary hover:bg-primary__YEAR2027_KEEP_92__">
                  Read full {guide.partnerCard.name} review
                <__YEAR2027_KEEP_93__>
              )}
              <a href={guide.partnerCard.visitUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-brand-blue-hover">
                Visit {guide.partnerCard.name}
              <__YEAR2027_KEEP_94__>
            <__YEAR2027_KEEP_95__>
          <__YEAR2027_KEEP_96__>
        ) : item.kind === "ranked" ? ((p) => (
          <li key={p.slug} className="rounded-md border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {idx + 1}
                  <__YEAR2027_KEEP_97__>
                  <Link to="__YEAR2027_KEEP_98__" params={{ slug: p.slug }} className="text-xl font-bold hover:text-primary">
                    {p.name}
                  <__YEAR2027_KEEP_99__>
                  {p.badge && (
                    <span className="inline-flex items-center gap-1 rounded bg-primary__YEAR2027_KEEP_100__ px-2 py-0.5 text-xs font-bold text-primary">
                      <Award className="h-3 w-3" /> {p.badge}
                    <__YEAR2027_KEEP_101__>
                  )}
                <__YEAR2027_KEEP_102__>
                <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_103__">{p.shortDescription}<__YEAR2027_KEEP_104__>
              <__YEAR2027_KEEP_105__>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(p.rating) ? "fill-warning text-warning" : "text-muted-foreground"}`} />
                ))}
                <span className="ml-1 text-sm font-bold">{p.rating}<__YEAR2027_KEEP_106__>
              <__YEAR2027_KEEP_107__>
            <__YEAR2027_KEEP_108__>
            <div className="mt-4 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
              <div><strong className="text-foreground">From:<__YEAR2027_KEEP_109__> ${p.startingPriceGB}__YEAR2027_KEEP_110__<__YEAR2027_KEEP_111__>
              <div><strong className="text-foreground">Pool:<__YEAR2027_KEEP_112__> {p.poolSize}<__YEAR2027_KEEP_113__>
              <div><strong className="text-foreground">Best for:<__YEAR2027_KEEP_114__> {p.bestFor}<__YEAR2027_KEEP_115__>
            <__YEAR2027_KEEP_116__>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="__YEAR2027_KEEP_117__"
                params={{ slug: p.slug }}
                className="inline-flex h-9 items-center justify-center rounded-md border border-primary px-4 text-sm font-bold text-primary hover:bg-primary__YEAR2027_KEEP_118__"
              >
                Read full {p.name} review
              <__YEAR2027_KEEP_119__>
              
              <a
                href={p.visitUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-brand-blue-hover"
              >
                Visit {p.name} 
              <__YEAR2027_KEEP_120__>
            <__YEAR2027_KEEP_121__>
          <__YEAR2027_KEEP_122__>
        ))(item.p) : null)}
      <__YEAR2027_KEEP_123__>

      <Prose>
        <h2>How we picked<__YEAR2027_KEEP_124__>
        <p>
          Every provider in this ranking was tested on the same workload: 10,000 requests across Cloudflare, DataDome and PerimeterX-protected targets, measured for success rate, median latency and total cost per successful response. Pool size, country coverage, sourcing ethics and dashboard UX were all factored into the final score.{" "}
          <Link to="__YEAR2027_KEEP_125__">Read our full methodology.<__YEAR2027_KEEP_126__>
        <__YEAR2027_KEEP_127__>
        <h2>Frequently asked questions<__YEAR2027_KEEP_128__>
        <h3>What is the best provider for {guide.shortLabel}?<__YEAR2027_KEEP_129__>
        <p>Our #1 pick for {guide.shortLabel} is <Link to="__YEAR2027_KEEP_130__" params={{ slug: ranked[0].slug }}><strong>{ranked[0].name}<__YEAR2027_KEEP_131__><__YEAR2027_KEEP_132__> with a {ranked[0].rating}__YEAR2027_KEEP_133__ score. {ranked[0].shortDescription}<__YEAR2027_KEEP_134__>
        <h3>What's the cheapest option in this list?<__YEAR2027_KEEP_135__>
        <p>The most affordable pick here is <strong>{[...ranked].sort((a, b) => (a.startingPriceGB ?? 99) - (b.startingPriceGB ?? 99))[0].name}<__YEAR2027_KEEP_136__> starting at ${[...ranked].sort((a, b) => (a.startingPriceGB ?? 99) - (b.startingPriceGB ?? 99))[0].startingPriceGB}__YEAR2027_KEEP_137__<__YEAR2027_KEEP_138__>
        <h3>Do these providers offer free trials?<__YEAR2027_KEEP_139__>
        <p>Most of them do. See our <Link to="__YEAR2027_KEEP_140__" params={{ __YEAR2027_KEEP_152__ }}>best free proxy trials guide<__YEAR2027_KEEP_141__> for a full breakdown.<__YEAR2027_KEEP_142__>
      <__YEAR2027_KEEP_143__>

      <LongFormSection variant="guide" topic={guide.shortLabel} />

      <Prose>
        <h2>Related guides<__YEAR2027_KEEP_144__>
      <__YEAR2027_KEEP_145__>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {otherGuides.map((g) => (
          <Link key={g.slug} to="__YEAR2027_KEEP_146__" params={{ slug: g.slug }} className="rounded-md border border-border bg-card p-4 hover:border-primary">
            <span className="font-bold">{g.title}<__YEAR2027_KEEP_147__>
          <__YEAR2027_KEEP_148__>
        ))}
      <__YEAR2027_KEEP_149__>
    <__YEAR2027_KEEP_150__>
  );
}
