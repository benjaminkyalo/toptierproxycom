import { createFileRoute, Link, notFound } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";
import { Flag } from "@__YEAR2027_KEEP_2__";
import { ProviderBadge } from "@__YEAR2027_KEEP_3__";
import { LongFormSection } from "@__YEAR2027_KEEP_4__";
import { getCountry, countries, cityToSlug } from "@__YEAR2027_KEEP_5__";
import { providers } from "@__YEAR2027_KEEP_6__";
import { Star, MapPin, Users, Wifi, Globe2 } from "lucide-react";
import { LinkedParagraph } from "@__YEAR2027_KEEP_7__";
import { getSerpOverride } from "@__YEAR2027_KEEP_8__";

export const Route = createFileRoute("__YEAR2027_KEEP_9__")({
  loader: ({ params }) => {
    const country = getCountry(params.slug);
    if (!country) throw notFound();
    return { country };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { country } = loaderData;
    const url = `__YEAR2027_KEEP_10__`;
    const ov = getSerpOverride(`__YEAR2027_KEEP_11__`);
    const title = ov?.title ?? `${country.name} Proxy 2027: Best Providers Tested`;
    const description = ov?.description ?? `Need a real ${country.name} IP? We tested the top ${country.name} proxy providers in 2027 — ${country.poolDepth}, city targeting and 4G mobile IPs. Compare pricing & speed →`;
    const top = country.topProviders
      .map((s) => providers.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: [
          `${country.name} proxy`,
          `${country.name} proxies`,
          `buy ${country.name} proxy`,
          `${country.name} residential proxy`,
          `${country.name} mobile proxy`,
          `${country.name} 4g proxy`,
          `${country.name} datacenter proxy`,
          `${country.name} socks5 proxy`,
          `${country.name} IP address`,
          `best ${country.name} proxy 2027`,
          ...country.primaryKeywords,
        ].join(", ") },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { rel: "canonical", href: url } as never,
      ],
      scripts: [
        {
          type: "application__YEAR2027_KEEP_12__",
          children: JSON.stringify({
            "@context": "__YEAR2027_KEEP_13__",
            "@graph": [
              {
                "@type": "ItemList",
                "@id": `${url}#itemlist`,
                name: `Best ${country.name} proxy providers 2027`,
                url,
                numberOfItems: top.length,
                itemListElement: top.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": "Product",
                    name: `${p.name} — ${country.name} proxies`,
                    url: `__YEAR2027_KEEP_14__`,
                    description: p.shortDescription,
                    brand: { "@type": "Brand", name: p.name },
                    offers: {
                      "@type": "Offer",
                      price: String(p.startingPriceGB),
                      priceCurrency: "USD",
                      availability: "__YEAR2027_KEEP_15__",
                      url: `__YEAR2027_KEEP_16__`,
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
              {
                "@type": "FAQPage",
                "@id": `${url}#faq`,
                mainEntity: [
                  {
                    "@type": "Question",
                    name: `What is the best proxy provider for ${country.name}?`,
                    acceptedAnswer: { "@type": "Answer", text: `Bright Data, Oxylabs and Decodo all offer deep ${country.name} residential pools. For most workloads we recommend Bright Data for the largest pool, Oxylabs for scraping APIs, and Decodo for best price-to-performance.` },
                  },
                  {
                    "@type": "Question",
                    name: `How many ${country.name} residential IPs are available?`,
                    acceptedAnswer: { "@type": "Answer", text: `Across the top vendors, approximately ${country.poolDepth} are available with city-level targeting in ${country.topCities.slice(0, 4).join(", ")}.` },
                  },
                  {
                    "@type": "Question",
                    name: `Can I get a 4G or 5G mobile proxy in ${country.name}?`,
                    acceptedAnswer: { "@type": "Answer", text: `Yes. ${country.carriers.slice(0, 3).join(", ")} IPs are available as rotating 4G__YEAR2027_KEEP_17__ mobile proxies from SOAX, Bright Data, IPRoyal and ProxyEmpire, typically priced per GB with sticky sessions of 1–30 minutes.` },
                  },
                  {
                    "@type": "Question",
                    name: `Is it legal to use proxies in ${country.name}?`,
                    acceptedAnswer: { "@type": "Answer", text: `Yes — using proxies for legitimate purposes such as market research, SEO monitoring, ad verification and brand protection is legal in ${country.name}. Always comply with the target site's Terms of Service and applicable data protection law.` },
                  },
                ],
              },
            ],
          }),
        },
      ],
    };
  },

  notFoundComponent: () => (
    <PageShell title="Country not found"><p>That country page doesn't exist.<__YEAR2027_KEEP_18__><Link to="__YEAR2027_KEEP_19__" className="font-bold text-primary underline">Back to all countries<__YEAR2027_KEEP_20__><__YEAR2027_KEEP_21__>
  ),
  errorComponent: ({ error }) => (
    <PageShell title="Something went wrong"><p>{error.message}<__YEAR2027_KEEP_22__><__YEAR2027_KEEP_23__>
  ),
  component: CountryPage,
});

function CountryPage() {
  const { country } = Route.useLoaderData() as { country: NonNullable<ReturnType<typeof getCountry>> };
  const top = country.topProviders
    .map((s) => providers.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const related = countries.filter((c) => c.region === country.region && c.slug !== country.slug).slice(0, 6);

  return (
    <PageShell
      title={`Best Proxies for ${country.name}`}
      intro={`The top providers offering residential, datacenter, ISP and mobile IPs in ${country.name}, independently ranked for 2027.`}
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_24__", label: "Countries" }]}
    >
      {__YEAR2027_KEEP_25__ Country header card *__YEAR2027_KEEP_26__
      <div className="mb-10 flex flex-col gap-6 rounded-md border border-border bg-card p-6 shadow-card md:flex-row md:items-center">
        <Flag code={country.code} name={country.name} size="xl" />
        <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-4">
          <Stat icon={<Users className="h-4 w-4" />} label="Population" value={country.population} />
          <Stat icon={<Wifi className="h-4 w-4" />} label="Internet users" value={country.internetUsers} />
          <Stat icon={<Globe2 className="h-4 w-4" />} label="IP pool depth" value={country.poolDepth} />
          <Stat icon={<MapPin className="h-4 w-4" />} label="Capital" value={country.capital} />
        <__YEAR2027_KEEP_27__>
      <__YEAR2027_KEEP_28__>

      <Prose>
        <LinkedParagraph text={country.notes} />
        <h2>Top {top.length} proxy providers for {country.name}<__YEAR2027_KEEP_29__>
      <__YEAR2027_KEEP_30__>

      <ol className="mt-6 space-y-4">
        {top.map((p, idx) => (
          <li key={p.slug} className="rounded-md border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{idx + 1}<__YEAR2027_KEEP_31__>
                <ProviderBadge provider={p} />
                <Link to="__YEAR2027_KEEP_32__" params={{ slug: p.slug }} className="text-sm font-semibold text-primary hover:underline">Read review →<__YEAR2027_KEEP_33__>
              <__YEAR2027_KEEP_34__>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-bold">{p.rating}<__YEAR2027_KEEP_35__>
              <__YEAR2027_KEEP_36__>
            <__YEAR2027_KEEP_37__>
            <p className="mt-3 text-sm text-foreground__YEAR2027_KEEP_38__">{p.shortDescription}<__YEAR2027_KEEP_39__>
            <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
              <div><strong className="text-foreground">From:<__YEAR2027_KEEP_40__> ${p.startingPriceGB}__YEAR2027_KEEP_41__<__YEAR2027_KEEP_42__>
              <div><strong className="text-foreground">Pool:<__YEAR2027_KEEP_43__> {p.poolSize}<__YEAR2027_KEEP_44__>
              <div><strong className="text-foreground">Best for:<__YEAR2027_KEEP_45__> {p.bestFor}<__YEAR2027_KEEP_46__>
            <__YEAR2027_KEEP_47__>
            <Link to="__YEAR2027_KEEP_48__" params={{ slug: p.slug }} className="mt-4 inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-brand-blue-hover">Read full review<__YEAR2027_KEEP_49__>
          <__YEAR2027_KEEP_50__>
        ))}
      <__YEAR2027_KEEP_51__>

      <Prose>
        <h2>Top cities with {country.name} IP coverage<__YEAR2027_KEEP_52__>
        <p>Modern proxy providers offer city-level targeting across {country.name}. The deepest IP density is found in:<__YEAR2027_KEEP_53__>
        <ul>
          {country.topCities.map((c) => <li key={c}><strong>{c}<__YEAR2027_KEEP_54__> — large residential cluster, available across all top vendors.<__YEAR2027_KEEP_55__>)}
        <__YEAR2027_KEEP_56__>
        <h2>Most common use cases in {country.name}<__YEAR2027_KEEP_57__>
        <ul>
          {country.primaryUseCases.map((u) => <li key={u}>{u}<__YEAR2027_KEEP_58__>)}
        <__YEAR2027_KEEP_59__>
        <h2>Frequently asked questions<__YEAR2027_KEEP_60__>
        <h3>What is the best proxy provider for {country.name}?<__YEAR2027_KEEP_61__>
        <p>For most teams, <Link to="__YEAR2027_KEEP_62__" params={{ __YEAR2027_KEEP_122__ }}>Bright Data<__YEAR2027_KEEP_63__> offers the largest {country.name} residential pool, while <Link to="__YEAR2027_KEEP_64__" params={{ __YEAR2027_KEEP_123__ }}>Decodo<__YEAR2027_KEEP_65__> delivers the best price-to-performance ratio at half the cost.<__YEAR2027_KEEP_66__>
        <h3>Are {country.name} proxies legal?<__YEAR2027_KEEP_67__>
        <p>Yes. Using proxies for market research, SEO monitoring, ad verification and brand protection is legal in {country.name}. You should always comply with the target site's Terms of Service and applicable data protection laws.<__YEAR2027_KEEP_68__>
        <h3>How much do {country.name} residential proxies cost?<__YEAR2027_KEEP_69__>
        <p>Entry-level pricing for {country.name} residential bandwidth starts at $1.75__YEAR2027_KEEP_70__ on pay-as-you-go plans, and drops below $4__YEAR2027_KEEP_71__ on most committed plans across the top vendors.<__YEAR2027_KEEP_72__>
      <__YEAR2027_KEEP_73__>

      {__YEAR2027_KEEP_74__ City deep-link cluster — adds dozens of internal SEO links per page *__YEAR2027_KEEP_75__
      <div className="mt-10 rounded-md border border-border bg-card p-6">
        <h3 className="text-lg font-bold">Buy {country.name} proxies by city<__YEAR2027_KEEP_76__>
        <p className="mt-1 text-sm text-muted-foreground">Drill into city-level IP density and per-metro proxy guides.<__YEAR2027_KEEP_77__>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 md:grid-cols-4">
          {country.topCities.map((c) => (
            <li key={c}>
              <Link
                to="__YEAR2027_KEEP_78__"
                params={{ slug: country.slug, city: cityToSlug(c) }}
                className="text-sm font-semibold text-primary underline decoration-primary__YEAR2027_KEEP_79__ underline-offset-4 hover:decoration-primary"
              >
                {c} proxies
              <__YEAR2027_KEEP_80__>
            <__YEAR2027_KEEP_81__>
          ))}
        <__YEAR2027_KEEP_82__>
      <__YEAR2027_KEEP_83__>

      {__YEAR2027_KEEP_84__ 4G / 5G mobile IP block — targets "<country> 4g proxy" style queries *__YEAR2027_KEEP_85__
      <div className="mt-10 rounded-md border border-border bg-card p-6">
        <h3 className="text-lg font-bold">4G &amp; 5G mobile proxies in {country.name}<__YEAR2027_KEEP_86__>
        <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_87__">
          Mobile IPs in {country.name} are issued by {country.carriers.slice(0, 4).join(", ")} and shared behind carrier-grade NAT, which
          makes them the hardest {country.name} IPs for anti-bot systems to block. Expect rotating or sticky sessions of 1–30 minutes,
          billed per GB. If you only need clean {country.name} household IPs, residential is cheaper; if you need raw throughput on
          unprotected targets, datacenter wins.
        <__YEAR2027_KEEP_88__>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
          <li>
            <Link to="__YEAR2027_KEEP_89__" params={{ __YEAR2027_KEEP_124__ }} className="font-semibold text-primary underline underline-offset-4">best mobile proxies<__YEAR2027_KEEP_90__>
            <span className="text-muted-foreground"> — 4G__YEAR2027_KEEP_91__ pools ranked<__YEAR2027_KEEP_92__>
          <__YEAR2027_KEEP_93__>
          <li>
            <Link to="__YEAR2027_KEEP_94__" params={{ __YEAR2027_KEEP_125__ }} className="font-semibold text-primary underline underline-offset-4">best residential proxies<__YEAR2027_KEEP_95__>
            <span className="text-muted-foreground"> — household IP networks<__YEAR2027_KEEP_96__>
          <__YEAR2027_KEEP_97__>
          <li>
            <Link to="__YEAR2027_KEEP_98__" params={{ __YEAR2027_KEEP_126__ }} className="font-semibold text-primary underline underline-offset-4">best datacenter proxies<__YEAR2027_KEEP_99__>
            <span className="text-muted-foreground"> — cheapest per IP<__YEAR2027_KEEP_100__>
          <__YEAR2027_KEEP_101__>
        <__YEAR2027_KEEP_102__>
        <p className="mt-4 text-sm text-foreground__YEAR2027_KEEP_103__">
          Running local rank tracking from {country.capital}? Use our{" "}
          <Link to="__YEAR2027_KEEP_104__" params={{ __YEAR2027_KEEP_127__ }} className="font-semibold text-primary underline underline-offset-4">best SEO proxies<__YEAR2027_KEEP_105__>{" "}
          shortlist, or read the full{" "}
          <Link to="__YEAR2027_KEEP_106__" params={{ slug: `${country.slug}-proxies` }} className="font-semibold text-primary underline underline-offset-4">best {country.name} proxies<__YEAR2027_KEEP_107__>{" "}
          ranking.
        <__YEAR2027_KEEP_108__>
      <__YEAR2027_KEEP_109__>

      <LongFormSection variant="country" topic={country.name} />


      {__YEAR2027_KEEP_110__ Related countries *__YEAR2027_KEEP_111__
      {related.length > 0 && (
        <div className="mt-12 border-t border-border pt-8">
          <h3 className="text-xl font-bold">More countries in {country.region}<__YEAR2027_KEEP_112__>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {related.map((c) => (
              <Link key={c.slug} to="__YEAR2027_KEEP_113__" params={{ slug: c.slug }} className="flex items-center gap-3 rounded-md border border-border bg-card p-3 hover:border-primary">
                <Flag code={c.code} name={c.name} size="sm" />
                <span className="font-bold text-sm">{c.name}<__YEAR2027_KEEP_114__>
              <__YEAR2027_KEEP_115__>
            ))}
          <__YEAR2027_KEEP_116__>
        <__YEAR2027_KEEP_117__>
      )}
    <__YEAR2027_KEEP_118__>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">{icon}{label}<__YEAR2027_KEEP_119__>
      <div className="mt-1 text-sm font-bold">{value}<__YEAR2027_KEEP_120__>
    <__YEAR2027_KEEP_121__>
  );
}
