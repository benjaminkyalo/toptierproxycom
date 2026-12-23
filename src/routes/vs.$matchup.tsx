import { createFileRoute, Link, notFound, redirect } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";
import { LongFormSection } from "@__YEAR2027_KEEP_2__";
import { providers, getProvider } from "@__YEAR2027_KEEP_3__";
import { LinkedParagraph } from "@__YEAR2027_KEEP_4__";
import { NetNutAlert } from "@__YEAR2027_KEEP_5__";
import { Star, Check, X } from "lucide-react";
import { vsCanonicalPath, isVsTierA } from "@__YEAR2027_KEEP_6__";
import { getComparisonSummary } from "@__YEAR2027_KEEP_7__";
import { loadComparisonArticle } from "@__YEAR2027_KEEP_8__";
import { comparisonSchema } from "@__YEAR2027_KEEP_9__";
import { ComparisonArticle } from "@__YEAR2027_KEEP_10__";

export const Route = createFileRoute("__YEAR2027_KEEP_11__")({
  loader: async ({ params }) => {
    const summary = getComparisonSummary(params.matchup);
    if (summary) {
      __YEAR2027_KEEP_12__ One address per comparison: swapped-name URLs forward to the main one.
      if (summary.slug !== params.matchup) {
        throw redirect({ to: "__YEAR2027_KEEP_13__", params: { matchup: summary.slug }, replace: true, statusCode: 301 });
      }
      const article = await loadComparisonArticle(summary.slug);
      if (article) return { article, requestedPath: `__YEAR2027_KEEP_14__`, A: undefined, B: undefined };
    }
    const [a, b] = params.matchup.split("-vs-");
    const A = getProvider(a);
    const B = getProvider(b);
    if (!A || !B) throw notFound();
    __YEAR2027_KEEP_15__ Generic pairs: keep the registry order as the single address.
    const ia = providers.findIndex((p) => p.slug === A.slug);
    const ib = providers.findIndex((p) => p.slug === B.slug);
    if (ia > ib) {
      throw redirect({ to: "__YEAR2027_KEEP_16__", params: { matchup: `${B.slug}-vs-${A.slug}` }, replace: true, statusCode: 301 });
    }
    return { A, B, article: undefined, requestedPath: `__YEAR2027_KEEP_17__` };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    if (loaderData.article) {
      const { article, requestedPath } = loaderData;
      return {
        meta: [
          { title: `${article.seoTitle} | ToptierProxy.com` },
          { name: "description", content: article.description },
          { property: "og:title", content: article.seoTitle },
          { property: "og:description", content: article.description },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `__YEAR2027_KEEP_18__` },
          { property: "og:site_name", content: "ToptierProxy.com" },
          { property: "article:modified_time", content: article.dateModified },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "keywords", content: article.keywords },
          { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        ],
        links: [{ rel: "canonical", href: `__YEAR2027_KEEP_19__` }],
        scripts: comparisonSchema(article, requestedPath).map((node) => ({ type: "application__YEAR2027_KEEP_20__", children: JSON.stringify(node).replace(/<__YEAR2027_KEEP_21__, "\\u003c") })),
      };
    }
    const { A, B } = loaderData;
    if (!A || !B) return {};
    const title = `${A.name} vs ${B.name} 2027 — Side-by-Side Comparison`;
    const url = `__YEAR2027_KEEP_22__`;
    const description = `${A.name} vs ${B.name}: pricing, pool size, country coverage, success rates and verdict. Independent 2027 comparison.`;
    return {
      meta: [
        { title: `${title} | ToptierProxy.com` },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "ToptierProxy.com" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "keywords", content: `${A.name} vs ${B.name}, ${A.name} or ${B.name}, ${A.name} alternative, ${B.name} alternative, best proxy provider 2027` },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        __YEAR2027_KEEP_23__ Consolidation: long-tail matchups (71% sibling overlap) canonical to __YEAR2027_KEEP_24__
        { tagName: "link", rel: "canonical", href: `__YEAR2027_KEEP_25__, B.slug)}` },
      ],
    };
  },
  notFoundComponent: () => (
    <PageShell title="Comparison not found">
      <p>That comparison doesn't exist.<__YEAR2027_KEEP_26__>
      <Link to="__YEAR2027_KEEP_27__" className="font-bold text-primary underline">Back to compare<__YEAR2027_KEEP_28__>
    <__YEAR2027_KEEP_29__>
  ),
  errorComponent: ({ error }) => <PageShell title="Error"><p>{error.message}<__YEAR2027_KEEP_30__><__YEAR2027_KEEP_31__>,
  component: VsPage,
});

function VsPage() {
  const { A, B, article } = Route.useLoaderData();
  if (article) return <ComparisonArticle article={article} />;
  if (!A || !B) return null;
  const winner = A.rating >= B.rating ? A : B;

  return (
    <PageShell
      title={`${A.name} vs ${B.name}`}
      intro={`Independent 2027 head-to-head comparison: pricing, pool size, country coverage, success rates and verdict.`}
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_32__", label: "Compare" }]}
    >
      {(A.slug === "netnut" || B.slug === "netnut") && <NetNutAlert />}

      {!isVsTierA(A.slug, B.slug) && (
        <div className="mb-8 rounded-md border border-border bg-muted__YEAR2027_KEEP_33__ p-5 text-sm">
          Comparing more than two vendors? Our{" "}
          <Link to="__YEAR2027_KEEP_34__" className="font-semibold text-primary underline">full proxy provider comparison table<__YEAR2027_KEEP_35__>{" "}
          ranks every major provider on price per GB, pool size, success rate and support side by side.
        <__YEAR2027_KEEP_36__>
      )}


      <Prose>
        <p>
          Looking to choose between <Link to="__YEAR2027_KEEP_37__" params={{ slug: A.slug }}>{A.name}<__YEAR2027_KEEP_38__> and{" "}
          <Link to="__YEAR2027_KEEP_39__" params={{ slug: B.slug }}>{B.name}<__YEAR2027_KEEP_40__>? Both are credible proxy providers, but they target different segments. Here's our 2027 hands-on comparison.
        <__YEAR2027_KEEP_41__>
      <__YEAR2027_KEEP_42__>

      <div className="mt-8 overflow-x-auto rounded-md border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left font-bold">Feature<__YEAR2027_KEEP_43__>
              <th className="px-4 py-3 text-left font-bold">{A.name}<__YEAR2027_KEEP_44__>
              <th className="px-4 py-3 text-left font-bold">{B.name}<__YEAR2027_KEEP_45__>
            <__YEAR2027_KEEP_46__>
          <__YEAR2027_KEEP_47__>
          <tbody className="divide-y divide-border">
            <Row label="Overall rating" a={`${A.rating} / 5`} b={`${B.rating} / 5`} />
            <Row label="Starting price" a={`$${A.startingPriceGB}__YEAR2027_KEEP_48__`} b={`$${B.startingPriceGB}__YEAR2027_KEEP_49__`} />
            <Row label="Pool size" a={A.poolSize ?? "—"} b={B.poolSize ?? "—"} />
            <Row label="Countries" a={`${A.countries}+`} b={`${B.countries}+`} />
            <Row label="Trust score" a={`${A.trustScore}__YEAR2027_KEEP_50__`} b={`${B.trustScore}__YEAR2027_KEEP_51__`} />
            <Row label="Founded" a={`${A.founded}`} b={`${B.founded}`} />
            <Row label="HQ" a={A.hq ?? "—"} b={B.hq ?? "—"} />
            <Row label="Best for" a={A.bestFor} b={B.bestFor} />
            <Row label="Proxy types" a={A.proxyTypes.join(", ")} b={B.proxyTypes.join(", ")} />
          <__YEAR2027_KEEP_52__>
        <__YEAR2027_KEEP_53__>
      <__YEAR2027_KEEP_54__>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <ProviderColumn p={A} />
        <ProviderColumn p={B} />
      <__YEAR2027_KEEP_55__>

      <Prose>
        <h2>Verdict: who wins?<__YEAR2027_KEEP_56__>
        <p>
          For most workloads in 2027, <strong>{winner.name}<__YEAR2027_KEEP_57__> takes the edge based on overall rating ({winner.rating}__YEAR2027_KEEP_58__) and trust score ({winner.trustScore}__YEAR2027_KEEP_59__). However, the right choice depends on your priority — {A.bestFor.toLowerCase()} for {A.name}, or {B.bestFor.toLowerCase()} for {B.name}.
        <__YEAR2027_KEEP_60__>
        <h2>When to pick {A.name}<__YEAR2027_KEEP_61__>
        <LinkedParagraph text={A.shortDescription} />
        <h2>When to pick {B.name}<__YEAR2027_KEEP_62__>
        <LinkedParagraph text={B.shortDescription} />
      <__YEAR2027_KEEP_63__>

      <LongFormSection variant="vs" topic={`${A.name} vs ${B.name}`} />
    <__YEAR2027_KEEP_64__>
  );
}

function Row({ label, a, b }: { label: string; a: string; b: string }) {
  return (
    <tr>
      <td className="px-4 py-3 font-semibold">{label}<__YEAR2027_KEEP_65__>
      <td className="px-4 py-3">{a}<__YEAR2027_KEEP_66__>
      <td className="px-4 py-3">{b}<__YEAR2027_KEEP_67__>
    <__YEAR2027_KEEP_68__>
  );
}

function ProviderColumn({ p }: { p: typeof providers[number] }) {
  return (
    <div className="rounded-md border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <Link to="__YEAR2027_KEEP_69__" params={{ slug: p.slug }} className="text-xl font-bold hover:text-primary">{p.name}<__YEAR2027_KEEP_70__>
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-warning text-warning" />
          <span className="font-bold">{p.rating}<__YEAR2027_KEEP_71__>
        <__YEAR2027_KEEP_72__>
      <__YEAR2027_KEEP_73__>
      <h4 className="mt-4 text-sm font-bold text-success">Pros<__YEAR2027_KEEP_74__>
      <ul className="mt-2 space-y-1 text-sm">
        {p.pros.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />{x}<__YEAR2027_KEEP_75__>)}
      <__YEAR2027_KEEP_76__>
      <h4 className="mt-4 text-sm font-bold text-destructive">Cons<__YEAR2027_KEEP_77__>
      <ul className="mt-2 space-y-1 text-sm">
        {p.cons.map((x) => <li key={x} className="flex gap-2"><X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" />{x}<__YEAR2027_KEEP_78__>)}
      <__YEAR2027_KEEP_79__>
    <__YEAR2027_KEEP_80__>
  );
}
