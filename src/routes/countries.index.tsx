import { createFileRoute, Link } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell } from "@__YEAR2027_KEEP_1__";
import { Flag } from "@__YEAR2027_KEEP_2__";
import { countries } from "@__YEAR2027_KEEP_3__";

export const Route = createFileRoute("__YEAR2027_KEEP_4__")({
  head: () => ({
    meta: [
      { title: "Best Proxies by Country 2027 — 30+ Country Guides | ToptierProxy.com" },
      { name: "description", content: "Find the best residential, datacenter, ISP and mobile proxies for every country. 30+ in-depth country guides updated for 2027 with pool sizes, pricing and city coverage." },
      { property: "og:title", content: "Best Proxies by Country — 30+ Guides" },
      { property: "og:description", content: "Country-specific proxy recommendations for 30+ countries with pool sizes and city-level targeting data." },
      { tagName: "link", rel: "canonical", href: "__YEAR2027_KEEP_5__" },
      { property: "og:url", content: "__YEAR2027_KEEP_6__" },
      { property: "og:site_name", content: "ToptierProxy.com" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    ],
  }),
  component: CountriesIndex,
});

function CountriesIndex() {
  const regions = Array.from(new Set(countries.map((c) => c.region)));
  return (
    <PageShell
      title="Best proxies by country"
      intro="Find the best providers offering high-quality residential, ISP and mobile IPs from your country — 30+ guides updated for 2027."
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_7__", label: "Countries" }]}
    >
      {regions.map((region) => (
        <section key={region} className="mb-14">
          <h2 className="mb-6 text-2xl font-bold">{region}<__YEAR2027_KEEP_8__>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {countries.filter((c) => c.region === region).map((c) => (
              <Link
                key={c.slug}
                to="__YEAR2027_KEEP_9__"
                params={{ slug: c.slug }}
                className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <Flag code={c.code} name={c.name} size="md" />
                <div className="min-w-0">
                  <div className="text-base font-bold">{c.name} proxies<__YEAR2027_KEEP_10__>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                    {c.poolDepth} · residential, mobile &amp; ISP IPs in {c.topCities.slice(0, 3).join(", ")}. {c.primaryUseCases[0]}.
                  <__YEAR2027_KEEP_11__>
                <__YEAR2027_KEEP_12__>
              <__YEAR2027_KEEP_13__>
            ))}
          <__YEAR2027_KEEP_14__>
        <__YEAR2027_KEEP_15__>
      ))}
    <__YEAR2027_KEEP_16__>
  );
}
