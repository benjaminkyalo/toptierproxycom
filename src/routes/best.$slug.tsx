__YEAR2027_KEEP_0__ __YEAR2027_KEEP_1__ — e.g. __YEAR2027_KEEP_2__
import { createFileRoute, Link, notFound } from "@tanstack__YEAR2027_KEEP_3__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_4__";
import { ProviderBadge } from "@__YEAR2027_KEEP_5__";
import { LongFormSection } from "@__YEAR2027_KEEP_6__";
import { Flag } from "@__YEAR2027_KEEP_7__";
import { countries } from "@__YEAR2027_KEEP_8__";
import { providers } from "@__YEAR2027_KEEP_9__";
import { getSerpOverride } from "@__YEAR2027_KEEP_10__";
import { bestCanonicalPath } from "@__YEAR2027_KEEP_11__";

export const Route = createFileRoute("__YEAR2027_KEEP_12__")({
  loader: ({ params }) => {
    const m = params.slug.match(__YEAR2027_KEEP_13__)-proxies$/);
    if (!m) throw notFound();
    const country = countries.find((c) => c.slug === m[1]);
    if (!country) throw notFound();
    return { country };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { country } = loaderData;
    const url = `__YEAR2027_KEEP_14__`;
    __YEAR2027_KEEP_15__ Consolidation: this page duplicates __YEAR2027_KEEP_16__ (~42% body overlap),
    __YEAR2027_KEEP_17__ so the country page carries the canonical. URL stays live and linked.
    const canonical = `__YEAR2027_KEEP_18__)}`;
    const ov = getSerpOverride(`__YEAR2027_KEEP_19__`);
    const title = ov?.title ?? `Best ${country.name} Proxies 2027: Top 5 Ranked`;
    const description = ov?.description ?? `We ranked the top 5 ${country.name} proxy providers for 2027 — ${country.poolDepth}, city targeting in ${country.topCities.slice(0, 2).join(" & ")}, real pricing. Compare speed →`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: [`best ${country.name} proxy`, `best ${country.name} proxies 2027`, `${country.name} proxy provider`, `buy ${country.name} proxy`, ...country.primaryKeywords].join(", ") },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { rel: "canonical", href: canonical } as never,
      ],
    };
  },



  notFoundComponent: () => <PageShell title="Not found"><Link to="__YEAR2027_KEEP_20__" className="text-primary underline">Browse countries<__YEAR2027_KEEP_21__><__YEAR2027_KEEP_22__>,
  errorComponent: ({ error }) => <PageShell title="Error"><p>{error.message}<__YEAR2027_KEEP_23__><__YEAR2027_KEEP_24__>,
  component: BestPage,
});

function BestPage() {
  const { country } = Route.useLoaderData() as { country: import("@__YEAR2027_KEEP_25__").Country };
  const top = country.topProviders.map((s) => providers.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <PageShell title={`Best ${country.name} Proxies for 2027`} intro={`Top-ranked residential, mobile and ISP proxy providers offering ${country.poolDepth} in ${country.name}.`} breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_26__", label: "Countries" }]}>
      <div className="mb-8 flex items-center gap-4 rounded-md border border-border bg-card p-5 shadow-card">
        <Flag code={country.code} name={country.name} size="lg" />
        <div>
          <div className="text-sm text-muted-foreground">{country.region} · {country.population} population · {country.internetUsers} online<__YEAR2027_KEEP_27__>
          <div className="mt-1 font-bold">{country.poolDepth} available across the top vendors<__YEAR2027_KEEP_28__>
        <__YEAR2027_KEEP_29__>
      <__YEAR2027_KEEP_30__>

      <div className="mb-8 rounded-md border border-border bg-muted__YEAR2027_KEEP_31__ p-5 text-sm">
        <strong className="font-bold">The full {country.name} guide<__YEAR2027_KEEP_32__> — pool depth, per-GB pricing, carrier
        and ASN mix, city-level targeting and legal notes — lives on our{" "}
        <Link to="__YEAR2027_KEEP_33__" params={{ slug: country.slug }} className="font-semibold text-primary underline">
          {country.name} proxy hub
        <__YEAR2027_KEEP_34__>.
      <__YEAR2027_KEEP_35__>

      <ol className="space-y-4">
        {top.map((p, i) => (
          <li key={p.slug} className="rounded-md border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}<__YEAR2027_KEEP_36__>
              <ProviderBadge provider={p} />
              <span className="ml-auto text-sm font-bold">{p.rating} ★<__YEAR2027_KEEP_37__>
            <__YEAR2027_KEEP_38__>
            <p className="mt-3 text-sm text-foreground__YEAR2027_KEEP_39__">{p.shortDescription}<__YEAR2027_KEEP_40__>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span>From ${p.startingPriceGB}__YEAR2027_KEEP_41__<__YEAR2027_KEEP_42__><span>•<__YEAR2027_KEEP_43__><span>{p.poolSize}<__YEAR2027_KEEP_44__><span>•<__YEAR2027_KEEP_45__><span>Best for {p.bestFor.toLowerCase()}<__YEAR2027_KEEP_46__>
            <__YEAR2027_KEEP_47__>
            <div className="mt-4 flex gap-2">
              <Link to="__YEAR2027_KEEP_48__" params={{ slug: p.slug }} className="rounded bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">Read review<__YEAR2027_KEEP_49__>
              <a href={p.visitUrl} target="_blank" rel="noopener noreferrer sponsored" className="rounded border border-border px-4 py-2 text-xs font-bold">Visit {p.name}<__YEAR2027_KEEP_50__>
            <__YEAR2027_KEEP_51__>
          <__YEAR2027_KEEP_52__>
        ))}
      <__YEAR2027_KEEP_53__>

      <Prose>
        <h2>{country.name} proxy market overview<__YEAR2027_KEEP_54__>
        <p>{country.notes}<__YEAR2027_KEEP_55__>
        <p><strong>Market size:<__YEAR2027_KEEP_56__> {country.marketSize}<__YEAR2027_KEEP_57__>
        <p><strong>Average broadband:<__YEAR2027_KEEP_58__> {country.averageSpeed}. <strong>IPv6 adoption:<__YEAR2027_KEEP_59__> {country.ipv6Adoption}.<__YEAR2027_KEEP_60__>
        <h2>Dominant ISPs and mobile carriers<__YEAR2027_KEEP_61__>
        <ul>{country.carriers.map((c) => <li key={c}>{c}<__YEAR2027_KEEP_62__>)}<__YEAR2027_KEEP_63__>
        <h2>Top searches we answer on this page<__YEAR2027_KEEP_64__>
        <ul>{country.searchIntents.map((s) => <li key={s}>{s}<__YEAR2027_KEEP_65__>)}<__YEAR2027_KEEP_66__>
        <h2>Legal & compliance notes<__YEAR2027_KEEP_67__>
        <p>{country.legalNote}<__YEAR2027_KEEP_68__>
        <h2>City-level coverage<__YEAR2027_KEEP_69__>
        <p>City-level targeting available in: {country.topCities.join(", ")}. See our <Link to="__YEAR2027_KEEP_70__" params={{ slug: country.slug }}>full {country.name} country guide<__YEAR2027_KEEP_71__> for per-city pages.<__YEAR2027_KEEP_72__>
      <__YEAR2027_KEEP_73__>

      <LongFormSection variant="best" topic={`${country.name} proxies`} />
    <__YEAR2027_KEEP_74__>
  );
}
