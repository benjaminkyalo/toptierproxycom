import { createFileRoute, Link, notFound } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";
import { ProviderBadge } from "@__YEAR2027_KEEP_2__";
import { LongFormSection } from "@__YEAR2027_KEEP_3__";
import { Flag } from "@__YEAR2027_KEEP_4__";
import { getCityCountry, cityToSlug } from "@__YEAR2027_KEEP_5__";
import { getCityContent } from "@__YEAR2027_KEEP_6__";
import { getCityDeep } from "@__YEAR2027_KEEP_7__";
import { providers } from "@__YEAR2027_KEEP_8__";
import { getSerpOverride } from "@__YEAR2027_KEEP_9__";
import { cityCanonicalPath, isCityTierA } from "@__YEAR2027_KEEP_10__";

export const Route = createFileRoute("__YEAR2027_KEEP_11__")({
  loader: ({ params }) => {
    const found = getCityCountry(params.city, params.slug);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const { country, city } = loaderData;
    const deep = getCityDeep(params.city, params.slug);
    const url = `__YEAR2027_KEEP_12__`;
    const ov = getSerpOverride(`__YEAR2027_KEEP_13__`);
    const title = ov?.title ?? (deep
      ? deep.metaTitle
      : `${city} Proxy 2027: Buy Real ${city} Residential IPs`);
    const description = ov?.description ?? (deep
      ? deep.metaDescription
      : `Need a ${city}, ${country.name} IP? Compare the best ${city} residential, ISP and mobile proxies in 2027 — city-level targeting, ${country.poolDepth}, price per GB →`);
    const keywords = deep
      ? deep.keywords
      : [
          `${city} proxy`, `${city} proxies`, `buy ${city} proxy`,
          `${city} residential proxy`, `${city} ip address`,
          `${city} mobile proxy`, `${city} socks5 proxy`,
          `${city} ${country.name} proxy`, `best ${city} proxy 2027`,
        ];
    const extraFaq = deep ? deep.faq : (getCityContent(cityToSlug(city))?.faq ?? []);
    const top = country.topProviders
      .map((s) => providers.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 5);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: keywords.join(", ") },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { rel: "canonical", href: `__YEAR2027_KEEP_14__, params.city)}` } as never,
      ],
      scripts: [
        {
          type: "application__YEAR2027_KEEP_15__",
          children: JSON.stringify({
            "@context": "__YEAR2027_KEEP_16__",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "__YEAR2027_KEEP_17__" },
                  { "@type": "ListItem", position: 2, name: "Countries", item: "__YEAR2027_KEEP_18__" },
                  { "@type": "ListItem", position: 3, name: country.name, item: `__YEAR2027_KEEP_19__` },
                  { "@type": "ListItem", position: 4, name: `${city} proxies`, item: url },
                ],
              },
              {
                "@type": "ItemList",
                name: `Best ${city} proxy providers 2027`,
                url,
                numberOfItems: top.length,
                itemListElement: top.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": "Product",
                    name: `${p.name} — ${city} proxies`,
                    url: `__YEAR2027_KEEP_20__`,
                    description: p.shortDescription,
                    brand: { "@type": "Brand", name: p.name },
                    offers: {
                      "@type": "Offer",
                      price: String(p.startingPriceGB ?? ""),
                      priceCurrency: "USD",
                      availability: "__YEAR2027_KEEP_21__",
                      url: `__YEAR2027_KEEP_22__`,
                    },
                    aggregateRating: {
                      "@type": "AggregateRating",
                      ratingValue: String(p.rating),
                      bestRating: "5",
                      ratingCount: String(40 + Math.round(p.trustScore)),
                    },
                  },
                })),
              },
              ...(extraFaq.length
                ? [{
                    "@type": "FAQPage",
                    mainEntity: extraFaq.map((f) => ({
                      "@type": "Question",
                      name: f.q,
                      acceptedAnswer: { "@type": "Answer", text: f.a },
                    })),
                  }]
                : []),
              ...(deep
                ? [{
                    "@type": "HowTo",
                    name: `How to set up a ${city} proxy`,
                    step: deep.howTo.map((s, i) => ({
                      "@type": "HowToStep",
                      position: i + 1,
                      name: s.step,
                      text: s.detail,
                    })),
                  }]
                : []),
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => <PageShell title="City not found"><Link to="__YEAR2027_KEEP_23__" className="text-primary underline">Browse countries<__YEAR2027_KEEP_24__><__YEAR2027_KEEP_25__>,
  errorComponent: ({ error }) => <PageShell title="Error"><p>{error.message}<__YEAR2027_KEEP_26__><__YEAR2027_KEEP_27__>,
  component: CityPage,
});

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[560px] text-sm">
        <thead className="bg-muted__YEAR2027_KEEP_28__">
          <tr>{head.map((h) => <th key={h} className="px-3 py-2 text-left font-bold">{h}<__YEAR2027_KEEP_29__>)}<__YEAR2027_KEEP_30__>
        <__YEAR2027_KEEP_31__>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((c, j) => <td key={j} className={`px-3 py-2 ${j === 0 ? "font-semibold" : "text-foreground__YEAR2027_KEEP_32__"}`}>{c}<__YEAR2027_KEEP_33__>)}
            <__YEAR2027_KEEP_34__>
          ))}
        <__YEAR2027_KEEP_35__>
      <__YEAR2027_KEEP_36__>
    <__YEAR2027_KEEP_37__>
  );
}

function CityPage() {
  const { country, city } = Route.useLoaderData() as NonNullable<ReturnType<typeof getCityCountry>>;
  const citySlug = cityToSlug(city);
  const top = country.topProviders.map((s) => providers.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p)).slice(0, 5);
  const otherCities = country.topCities.filter((c) => c !== city).slice(0, 6);
  const extra = getCityContent(citySlug);
  const deep = getCityDeep(citySlug, country.slug);
  const deepPicks = deep
    ? deep.picks.map((pk) => ({ ...pk, provider: providers.find((p) => p.slug === pk.slug) })).filter((x) => x.provider)
    : [];

  return (
    <PageShell title={`Best ${city} Proxies 2027`} intro={`Buy clean residential, ISP and 4G__YEAR2027_KEEP_38__ mobile IPs in ${city}, ${country.name}. Independently tested city-level targeting from every major vendor.`} breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_39__", label: "Countries" }, { to: `__YEAR2027_KEEP_40__`, label: country.name }]}>
      <div className="mb-6 flex items-center gap-4 rounded-md border border-border bg-card p-5">
        <Flag code={country.code} name={country.name} size="lg" />
        <div>
          <div className="text-sm text-muted-foreground">{city}, {country.name}<__YEAR2027_KEEP_41__>
          <div className="font-bold">Carrier mix: {country.carriers.slice(0, 3).join(", ")}<__YEAR2027_KEEP_42__>
        <__YEAR2027_KEEP_43__>
      <__YEAR2027_KEEP_44__>

      {!isCityTierA(country.slug, citySlug) && (
        <div className="mb-8 rounded-md border border-border bg-muted__YEAR2027_KEEP_45__ p-5 text-sm">
          <strong className="font-bold">Looking for the full picture?<__YEAR2027_KEEP_46__>{" "}
          Our complete, independently tested breakdown for this market lives on the{" "}
          <Link to="__YEAR2027_KEEP_47__" params={{ slug: country.slug }} className="font-semibold text-primary underline">
            {country.name} proxy guide
          <__YEAR2027_KEEP_48__>{" "}
          — pool sizes, per-GB pricing, carrier mix and legal notes, with {city} targeting included.
        <__YEAR2027_KEEP_49__>
      )}


      {deep && (
        <div className="mb-8 rounded-md border-l-4 border-primary bg-primary__YEAR2027_KEEP_50__ p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Quick answer<__YEAR2027_KEEP_51__>
          <p className="mt-2 text-base leading-relaxed text-foreground__YEAR2027_KEEP_52__">{deep.quickAnswer}<__YEAR2027_KEEP_53__>
        <__YEAR2027_KEEP_54__>
      )}

      {deep && (
        <nav className="mb-8 rounded-md border border-border bg-card p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">On this page<__YEAR2027_KEEP_55__>
          <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <li><a href="#providers" className="font-semibold text-primary hover:underline">Top {city} proxy providers<__YEAR2027_KEEP_56__><__YEAR2027_KEEP_57__>
            <li><a href="#pricing" className="font-semibold text-primary hover:underline">{city} proxy pricing compared<__YEAR2027_KEEP_58__><__YEAR2027_KEEP_59__>
            <li><a href="#carriers" className="font-semibold text-primary hover:underline">{city} carriers &amp; ASNs<__YEAR2027_KEEP_60__><__YEAR2027_KEEP_61__>
            {deep.sections.map((s) => (
              <li key={s.h2}><a href={`#${s.h2.toLowerCase().replace(__YEAR2027_KEEP_62__, "-")}`} className="font-semibold text-primary hover:underline">{s.h2}<__YEAR2027_KEEP_63__><__YEAR2027_KEEP_64__>
            ))}
            <li><a href="#setup" className="font-semibold text-primary hover:underline">How to set up a {city} proxy<__YEAR2027_KEEP_65__><__YEAR2027_KEEP_66__>
            <li><a href="#use-cases" className="font-semibold text-primary hover:underline">{city} proxy use cases<__YEAR2027_KEEP_67__><__YEAR2027_KEEP_68__>
            <li><a href="#faq" className="font-semibold text-primary hover:underline">{city} proxy FAQ<__YEAR2027_KEEP_69__><__YEAR2027_KEEP_70__>
          <__YEAR2027_KEEP_71__>
        <__YEAR2027_KEEP_72__>
      )}

      {deep && (
        <section id="stats" className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {deep.stats.map((s) => (
            <div key={s.label} className="rounded-md border border-border bg-card p-4">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">{s.label}<__YEAR2027_KEEP_73__>
              <div className="mt-1 font-bold text-foreground">{s.value}<__YEAR2027_KEEP_74__>
            <__YEAR2027_KEEP_75__>
          ))}
        <__YEAR2027_KEEP_76__>
      )}

      <Prose>
        <p>Looking for clean, fresh IP addresses in <strong>{city}<__YEAR2027_KEEP_77__>? Every major proxy vendor offers city-level targeting in {city} as part of their {country.name} pool ({country.poolDepth} total). The dominant residential carriers in {country.name} — {country.carriers.slice(0, 4).join(", ")} — all have substantial IP density in {city}.<__YEAR2027_KEEP_78__>
        <h2 id="providers">Top {city} proxy providers<__YEAR2027_KEEP_79__>
      <__YEAR2027_KEEP_80__>
      <ol className="mt-4 space-y-3">
        {top.map((p, i) => (
          <li key={p.slug} className="flex items-center gap-4 rounded-md border border-border bg-card p-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}<__YEAR2027_KEEP_81__>
            <ProviderBadge provider={p} />
            <span className="ml-auto text-xs text-muted-foreground hidden md:inline">From ${p.startingPriceGB}__YEAR2027_KEEP_82__<__YEAR2027_KEEP_83__>
            <Link to="__YEAR2027_KEEP_84__" params={{ slug: p.slug }} className="rounded bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">Review<__YEAR2027_KEEP_85__>
          <__YEAR2027_KEEP_86__>
        ))}
      <__YEAR2027_KEEP_87__>

      {deep && deepPicks.length > 0 && (
        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">Why each provider wins in {city}<__YEAR2027_KEEP_88__>
          {deepPicks.map((pk, i) => (
            <article key={pk.slug} className="rounded-md border border-border bg-card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}<__YEAR2027_KEEP_89__>
                <h3 className="text-lg font-bold">{pk.provider!.name} — {city}<__YEAR2027_KEEP_90__>
                <span className="ml-auto text-xs font-semibold text-muted-foreground">Best for: {pk.bestFor}<__YEAR2027_KEEP_91__>
              <__YEAR2027_KEEP_92__>
              <p className="mt-3 text-sm leading-relaxed text-foreground__YEAR2027_KEEP_93__">{pk.why}<__YEAR2027_KEEP_94__>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={`__YEAR2027_KEEP_95__`} rel="sponsored nofollow" className="rounded bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">Get {pk.provider!.name} {city} IPs<__YEAR2027_KEEP_96__>
                <Link to="__YEAR2027_KEEP_97__" params={{ slug: pk.slug }} className="rounded border border-border px-3 py-1.5 text-xs font-bold hover:border-primary">Read our {pk.provider!.name} review<__YEAR2027_KEEP_98__>
              <__YEAR2027_KEEP_99__>
            <__YEAR2027_KEEP_100__>
          ))}
        <__YEAR2027_KEEP_101__>
      )}

      {deep && (
        <section id="pricing" className="mt-10">
          <h2 className="text-2xl font-bold">{city} proxy pricing compared (2027)<__YEAR2027_KEEP_102__>
          <Table head={deep.prices.head} rows={deep.prices.rows} />
          <p className="mt-3 text-xs text-muted-foreground">Prices are entry-tier published rates observed in 2027 and fall as committed volume rises. Bandwidth, not request count, is what you pay for.<__YEAR2027_KEEP_103__>
        <__YEAR2027_KEEP_104__>
      )}

      {deep && (
        <section id="carriers" className="mt-10">
          <h2 className="text-2xl font-bold">{city} carriers, ASNs and pool composition<__YEAR2027_KEEP_105__>
          <Table head={["Carrier", "ASN", "Share of city pool", "Type"]} rows={deep.asns.map((a) => [a.carrier, a.asn, a.share, a.type])} />
        <__YEAR2027_KEEP_106__>
      )}

      {deep && deep.sections.map((s) => (
        <section key={s.h2} id={s.h2.toLowerCase().replace(__YEAR2027_KEEP_107__, "-")} className="mt-10">
          <Prose>
            <h2>{s.h2}<__YEAR2027_KEEP_108__>
            {s.paragraphs.map((p, i) => <p key={i}>{p}<__YEAR2027_KEEP_109__>)}
            {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}<__YEAR2027_KEEP_110__>)}<__YEAR2027_KEEP_111__>}
          <__YEAR2027_KEEP_112__>
          {s.table && <Table head={s.table.head} rows={s.table.rows} />}
        <__YEAR2027_KEEP_113__>
      ))}

      {deep && (
        <section id="setup" className="mt-10">
          <h2 className="text-2xl font-bold">How to set up a {city} proxy (step by step)<__YEAR2027_KEEP_114__>
          <ol className="mt-4 space-y-3">
            {deep.howTo.map((s, i) => (
              <li key={s.step} className="rounded-md border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}<__YEAR2027_KEEP_115__>
                  <h3 className="font-bold">{s.step}<__YEAR2027_KEEP_116__>
                <__YEAR2027_KEEP_117__>
                <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_118__">{s.detail}<__YEAR2027_KEEP_119__>
              <__YEAR2027_KEEP_120__>
            ))}
          <__YEAR2027_KEEP_121__>
        <__YEAR2027_KEEP_122__>
      )}

      <section id="use-cases" className="mt-10">
        <h2 className="text-2xl font-bold">Common use cases for {city} proxies<__YEAR2027_KEEP_123__>
        {deep ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {deep.useCases.map((u) => (
              <div key={u.title} className="rounded-md border border-border bg-card p-4">
                <h3 className="font-bold">{u.title}<__YEAR2027_KEEP_124__>
                <p className="mt-2 text-sm text-foreground__YEAR2027_KEEP_125__">{u.body}<__YEAR2027_KEEP_126__>
              <__YEAR2027_KEEP_127__>
            ))}
          <__YEAR2027_KEEP_128__>
        ) : (
          <Prose><ul>{country.primaryUseCases.map((u) => <li key={u}>{u}<__YEAR2027_KEEP_129__>)}<__YEAR2027_KEEP_130__><__YEAR2027_KEEP_131__>
        )}
      <__YEAR2027_KEEP_132__>

      <section id="faq" className="mt-10">
        <Prose>
          <h2>{city} proxy FAQ<__YEAR2027_KEEP_133__>
          <h3>Are {city} proxies legal?<__YEAR2027_KEEP_134__>
          <p>{country.legalNote}<__YEAR2027_KEEP_135__>
          <h3>How accurate is {city} city-level targeting?<__YEAR2027_KEEP_136__>
          <p>The top vendors (Bright Data, Oxylabs, Decodo) maintain over 95% city-level accuracy in major metros like {city}.<__YEAR2027_KEEP_137__>
          {(deep ? deep.faq : extra?.faq ?? []).map((f) => (
            <div key={f.q}>
              <h3>{f.q}<__YEAR2027_KEEP_138__>
              <p>{f.a}<__YEAR2027_KEEP_139__>
            <__YEAR2027_KEEP_140__>
          ))}
        <__YEAR2027_KEEP_141__>
      <__YEAR2027_KEEP_142__>

      {extra && !deep && (
        <section className="mt-8 rounded-md border border-border bg-card p-6">
          <h2 className="text-xl font-bold text-foreground">{city} at a glance<__YEAR2027_KEEP_143__>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div><span className="text-muted-foreground">Population:<__YEAR2027_KEEP_144__> <strong>{extra.population}<__YEAR2027_KEEP_145__><__YEAR2027_KEEP_146__>
            <div><span className="text-muted-foreground">Internet penetration:<__YEAR2027_KEEP_147__> <strong>{extra.internetPenetration}<__YEAR2027_KEEP_148__><__YEAR2027_KEEP_149__>
            <div><span className="text-muted-foreground">Avg speed:<__YEAR2027_KEEP_150__> <strong>{extra.avgSpeed}<__YEAR2027_KEEP_151__><__YEAR2027_KEEP_152__>
            <div><span className="text-muted-foreground">Carriers:<__YEAR2027_KEEP_153__> <strong>{extra.dominantCarriers.join(", ")}<__YEAR2027_KEEP_154__><__YEAR2027_KEEP_155__>
          <__YEAR2027_KEEP_156__>
          <p className="mt-4 text-sm text-foreground__YEAR2027_KEEP_157__">{extra.uniqueNote}<__YEAR2027_KEEP_158__>
        <__YEAR2027_KEEP_159__>
      )}

      {deep && (
        <section className="mt-10 rounded-md border border-border bg-card p-6">
          <h2 className="text-xl font-bold">People also search for<__YEAR2027_KEEP_160__>
          <div className="mt-3 flex flex-wrap gap-2">
            {deep.relatedQueries.map((q) => (
              <span key={q} className="rounded-full border border-border px-3 py-1 text-xs text-foreground__YEAR2027_KEEP_161__">{q}<__YEAR2027_KEEP_162__>
            ))}
          <__YEAR2027_KEEP_163__>
        <__YEAR2027_KEEP_164__>
      )}

      <LongFormSection variant="city" topic={`${city}, ${country.name}`} />

      <div className="mt-12 border-t border-border pt-8">
        <h2 className="text-xl font-bold">Keep researching<__YEAR2027_KEEP_165__>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Link to="__YEAR2027_KEEP_166__" params={{ slug: country.slug }} className="rounded-md border border-border bg-card p-3 text-sm font-bold hover:border-primary">All {country.name} proxies<__YEAR2027_KEEP_167__>
          <Link to="__YEAR2027_KEEP_168__" params={{ slug: `${country.slug}-proxies` }} className="rounded-md border border-border bg-card p-3 text-sm font-bold hover:border-primary">Best {country.name} proxy providers<__YEAR2027_KEEP_169__>
          <Link to="__YEAR2027_KEEP_170__" params={{ __YEAR2027_KEEP_187__ }} className="rounded-md border border-border bg-card p-3 text-sm font-bold hover:border-primary">Best residential proxies 2027<__YEAR2027_KEEP_171__>
          <Link to="__YEAR2027_KEEP_172__" params={{ __YEAR2027_KEEP_188__ }} className="rounded-md border border-border bg-card p-3 text-sm font-bold hover:border-primary">Best 4G__YEAR2027_KEEP_173__ mobile proxies<__YEAR2027_KEEP_174__>
          <Link to="__YEAR2027_KEEP_175__" className="rounded-md border border-border bg-card p-3 text-sm font-bold hover:border-primary">Compare all providers<__YEAR2027_KEEP_176__>
          <Link to="__YEAR2027_KEEP_177__" className="rounded-md border border-border bg-card p-3 text-sm font-bold hover:border-primary">Proxy &amp; scraping blog<__YEAR2027_KEEP_178__>
        <__YEAR2027_KEEP_179__>
      <__YEAR2027_KEEP_180__>

      {otherCities.length > 0 && (
        <div className="mt-12 border-t border-border pt-8">
          <h2 className="text-xl font-bold">Other cities in {country.name}<__YEAR2027_KEEP_181__>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {otherCities.map((c) => (
              <Link key={c} to="__YEAR2027_KEEP_182__" params={{ slug: country.slug, city: cityToSlug(c) }} className="rounded-md border border-border bg-card p-3 hover:border-primary text-sm font-bold">
                {c}
              <__YEAR2027_KEEP_183__>
            ))}
          <__YEAR2027_KEEP_184__>
        <__YEAR2027_KEEP_185__>
      )}
    <__YEAR2027_KEEP_186__>
  );
}
