import { PageShell, Prose } from "@__YEAR2027_KEEP_0__";
import { ProviderLogo } from "@__YEAR2027_KEEP_1__";
import { Button } from "@__YEAR2027_KEEP_2__";
import { ArrowUpRight } from "lucide-react";
import { comparisonHeadingId, getComparisonProvider, relatedComparisons } from "@__YEAR2027_KEEP_3__";
import type { ComparisonArticle as Article } from "@__YEAR2027_KEEP_4__";

export function ComparisonArticle({ article }: { article: Article }) {
  const providers = article.providerSlugs.map(getComparisonProvider).filter((p) => p !== undefined);
  const headings = article.blocks.filter((b) => b.type === "heading" && b.level === 2);
  return (
    <PageShell title={article.title} intro={article.subtitle}
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_5__", label: "Compare" }]}
      linkHub={false}>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <p className="text-sm text-muted-foreground">Updated October 17, 2027 · {Math.ceil(article.wordCount / 220)} min read<__YEAR2027_KEEP_6__>
        <div className="flex flex-wrap gap-6">
          {providers.map((p) => <div key={p.slug} className="flex items-center gap-2">
            <ProviderLogo provider={p} size="sm" eager />
            <Button asChild variant="outline"><a href={p.visitUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Visit {p.name}<ArrowUpRight /><__YEAR2027_KEEP_7__><__YEAR2027_KEEP_8__>
          <__YEAR2027_KEEP_9__>)}
        <__YEAR2027_KEEP_10__>
      <__YEAR2027_KEEP_11__>
      <p className="mb-6 text-sm text-muted-foreground">Published specifications and pricing from the supplied __YEAR2027_KEEP_79__ brief, not a new hands-on benchmark. Confirm current prices and terms before purchase.<__YEAR2027_KEEP_12__>
      {article.correctionNote && <p className="mb-6 border-l-2 border-primary pl-4 text-sm text-muted-foreground">{article.correctionNote}<__YEAR2027_KEEP_13__>}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="min-w-0">
          <Prose>
            {article.blocks.map((block, index) => {
              if (block.type === "heading") return block.level === 3
                ? <h3 key={index} id={comparisonHeadingId(block.text)} className="scroll-mt-40">{block.text}<__YEAR2027_KEEP_14__>
                : <h2 key={index} id={comparisonHeadingId(block.text)} className="scroll-mt-40">{block.text}<__YEAR2027_KEEP_15__>;
              if (block.type === "listItem") return <ul key={index}><li>{block.text}<__YEAR2027_KEEP_16__><__YEAR2027_KEEP_17__>;
              if (block.type === "table") {
                const [header, ...rows] = block.rows;
                return <div key={index} className="mt-6 overflow-x-auto rounded-md border border-border">
                  <table className="w-full min-w-[620px] table-fixed text-sm">
                    <thead className="bg-muted"><tr>{(header ?? []).map((cell, i) => <th key={i} scope="col" className={`px-4 py-3 text-left ${i === 0 ? "w-1__YEAR2027_KEEP_18__" : ""}`}>{cell || "Feature"}<__YEAR2027_KEEP_19__>)}<__YEAR2027_KEEP_20__><__YEAR2027_KEEP_21__>
                    <tbody className="divide-y divide-border">{rows.map((row, j) => <tr key={j}>{row.map((cell, i) => i === 0
                      ? <th key={i} scope="row" className="px-4 py-3 text-left align-top font-semibold">{cell}<__YEAR2027_KEEP_22__>
                      : <td key={i} className="break-words px-4 py-3 align-top">{cell}<__YEAR2027_KEEP_23__>)}<__YEAR2027_KEEP_24__>)}<__YEAR2027_KEEP_25__>
                  <__YEAR2027_KEEP_26__>
                <__YEAR2027_KEEP_27__>;
              }
              return <p key={index} className={block.text === article.quickVerdict ? "tt-speakable text-lg font-medium" : undefined}>{block.text}<__YEAR2027_KEEP_28__>;
            })}
            <h2 id="faq" className="scroll-mt-40">Frequently asked questions<__YEAR2027_KEEP_29__>
            {article.faq.map((faq) => <div key={faq.q}><h3>{faq.q}<__YEAR2027_KEEP_30__><p>{faq.a}<__YEAR2027_KEEP_31__><__YEAR2027_KEEP_32__>)}
            <h2 id="sources" className="scroll-mt-40">Sources and comparison methodology<__YEAR2027_KEEP_33__>
            <p>{article.methodology}<__YEAR2027_KEEP_34__>
            <ul>{providers.map((p) => <li key={p.slug}><a href={p.visitUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">{p.name} — current product details and pricing<__YEAR2027_KEEP_35__>{p.reviewUrl && <> · <a href={p.reviewUrl}>Read our {p.name} review<__YEAR2027_KEEP_36__></>}<__YEAR2027_KEEP_37__>)}<__YEAR2027_KEEP_38__>
            <p>Some outbound links are affiliate links. We may receive a commission at no additional cost to you. <a href="__YEAR2027_KEEP_39__">Affiliate disclosure<__YEAR2027_KEEP_40__>.<__YEAR2027_KEEP_41__>
            <h2>Put this comparison into practice<__YEAR2027_KEEP_42__>
            <ul>
              <li><a href="__YEAR2027_KEEP_43__">Compare cost per successful request<__YEAR2027_KEEP_44__> using workload size and retry costs.<__YEAR2027_KEEP_45__>
              <li><a href="__YEAR2027_KEEP_46__">Check your proxy exit IP<__YEAR2027_KEEP_47__> before running your test.<__YEAR2027_KEEP_48__>
              <li><a href="__YEAR2027_KEEP_49__">Check browser fingerprint and WebRTC exposure<__YEAR2027_KEEP_50__> for account-based workflows.<__YEAR2027_KEEP_51__>
              <li><a href="__YEAR2027_KEEP_52__">Read our testing methodology<__YEAR2027_KEEP_53__> or <a href="__YEAR2027_KEEP_54__">report an outdated detail<__YEAR2027_KEEP_55__>.<__YEAR2027_KEEP_56__>
            <__YEAR2027_KEEP_57__>
          <__YEAR2027_KEEP_58__>
        <__YEAR2027_KEEP_59__>
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-40 border-l border-border pl-5">
            <h2 className="mb-4 text-sm font-bold">On this page<__YEAR2027_KEEP_60__>
            <ul className="space-y-3 text-sm text-muted-foreground">{headings.map((h, i) => h.type === "heading" && <li key={i}><a href={`#${comparisonHeadingId(h.text)}`} className="hover:text-primary">{h.text}<__YEAR2027_KEEP_61__><__YEAR2027_KEEP_62__>)}<li><a href="#faq" className="hover:text-primary">FAQs<__YEAR2027_KEEP_63__><__YEAR2027_KEEP_64__><li><a href="#sources" className="hover:text-primary">Sources and methodology<__YEAR2027_KEEP_65__><__YEAR2027_KEEP_66__><__YEAR2027_KEEP_67__>
          <__YEAR2027_KEEP_68__>
        <__YEAR2027_KEEP_69__>
      <__YEAR2027_KEEP_70__>
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Related comparisons<__YEAR2027_KEEP_71__>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{relatedComparisons(article).map((a) => <a key={a.slug} href={`__YEAR2027_KEEP_72__`} className="rounded-md border border-border bg-card p-4 text-sm font-semibold hover:border-primary hover:text-primary">{a.title}<__YEAR2027_KEEP_73__>)}<__YEAR2027_KEEP_74__>
        <a href="__YEAR2027_KEEP_75__" className="mt-5 inline-block font-semibold text-primary underline">Browse all 105 comparisons<__YEAR2027_KEEP_76__>
      <__YEAR2027_KEEP_77__>
    <__YEAR2027_KEEP_78__>
  );
}