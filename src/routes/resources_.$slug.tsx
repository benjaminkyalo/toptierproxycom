import { createFileRoute, Link, notFound } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";
import { getResourceContent } from "@__YEAR2027_KEEP_2__";
import { FingerprintChecker } from "@__YEAR2027_KEEP_3__";
import { WhatIsMyIp } from "@__YEAR2027_KEEP_4__";
import { UserAgentGenerator } from "@__YEAR2027_KEEP_5__";
import { TrueCostCalculator } from "@__YEAR2027_KEEP_6__";
import { benchmarkDataset, speakablePage } from "@__YEAR2027_KEEP_7__";
import { benchmark, BENCHMARK_TEMPORAL, BENCHMARK_UPDATED } from "@__YEAR2027_KEEP_8__";


export const Route = createFileRoute("__YEAR2027_KEEP_9__")({
  loader: ({ params }) => {
    const resource = getResourceContent(params.slug);
    if (!resource) throw notFound();
    return { resource };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { resource } = loaderData;
    const url = `__YEAR2027_KEEP_10__`;
    return {
      meta: [
        { title: `${resource.metaTitle} | ToptierProxy.com` },
        { name: "description", content: resource.metaDescription },
        { property: "og:title", content: resource.metaTitle },
        { property: "og:description", content: resource.metaDescription },
        { property: "og:url", content: url },
        { property: "og:type", content: resource.tool ? "website" : "article" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        ...(resource.tool
          ? [
              {
                type: "application__YEAR2027_KEEP_11__",
                children: JSON.stringify({
                  "@context": "__YEAR2027_KEEP_12__",
                  "@type": "WebApplication",
                  name: resource.tool.name,
                  url,
                  description: resource.metaDescription,
                  applicationCategory: resource.tool.category,
                  operatingSystem: "Any",
                  browserRequirements: "Requires JavaScript",
                  isAccessibleForFree: true,
                  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                  publisher: {
                    "@type": "Organization",
                    name: "ToptierProxy.com",
                    url: "__YEAR2027_KEEP_13__",
                  },
                }),
              },
            ]
          : []),
        {
          type: "application__YEAR2027_KEEP_14__",
          children: JSON.stringify(
            speakablePage({
              url,
              name: resource.metaTitle,
              description: resource.metaDescription,
              dateModified: BENCHMARK_UPDATED,
            }),
          ),
        },
        ...(resource.slug === "cost-calculator"
          ? [
              {
                type: "application__YEAR2027_KEEP_15__",
                children: JSON.stringify(
                  benchmarkDataset({
                    url,
                    name: "Proxy true cost per 1,000 successful requests, by provider",
                    description:
                      "Block-rate adjusted proxy cost model combining published per-GB pricing with first-party measured success rates against Cloudflare, DataDome, PerimeterX and Akamai protected targets.",
                    temporalCoverage: BENCHMARK_TEMPORAL,
                    dateModified: BENCHMARK_UPDATED,
                    rowCount: benchmark.length,
                    keywords: [
                      "proxy cost calculator",
                      "cost per successful request",
                      "residential proxy pricing 2027",
                      "proxy block rate",
                    ],
                    variableMeasured: [
                      { name: "Price per GB", unitText: "USD" },
                      { name: "Success rate", unitText: "PERCENT", minValue: 0, maxValue: 100 },
                      { name: "True cost per 1,000 successful requests", unitText: "USD" },
                      { name: "Median time to first byte", unitText: "ms" },
                    ],
                  }),
                ),
              },
            ]
          : []),
      ],
    };

  },
  notFoundComponent: () => (
    <PageShell title="Resource not found">
      <p>That resource page does not exist. <Link to="__YEAR2027_KEEP_16__" className="text-primary hover:underline">Back to all resources<__YEAR2027_KEEP_17__>.<__YEAR2027_KEEP_18__>
    <__YEAR2027_KEEP_19__>
  ),
  component: ResourcePage,
});

function ResourcePage() {
  const { resource } = Route.useLoaderData() as {
    resource: NonNullable<ReturnType<typeof getResourceContent>>;
  };
  return (
    <PageShell
      title={resource.title}
      intro={resource.intro}
      breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_20__", label: "Resources" }]}
    >
      {resource.slug === "cost-calculator" && <TrueCostCalculator />}
      {resource.slug === "fingerprint-checker" && <FingerprintChecker />}
      {resource.slug === "what-is-my-ip" && <WhatIsMyIp />}
      {resource.slug === "user-agent-generator" && <UserAgentGenerator />}

      <Prose>
        {resource.sections.map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}<__YEAR2027_KEEP_21__>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}<__YEAR2027_KEEP_22__>
            ))}
          <__YEAR2027_KEEP_23__>
        ))}
      <__YEAR2027_KEEP_24__>
      <div className="mt-10 rounded-md border border-border bg-card p-5">
        <Link to="__YEAR2027_KEEP_25__" className="text-sm font-semibold text-primary hover:underline">
          - Back to all resources
        <__YEAR2027_KEEP_26__>
      <__YEAR2027_KEEP_27__>
    <__YEAR2027_KEEP_28__>
  );
}
