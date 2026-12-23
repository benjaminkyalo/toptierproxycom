import { createFileRoute, Link } from "@tanstack__YEAR2027_KEEP_0__";
import { PageShell, Prose } from "@__YEAR2027_KEEP_1__";

export const Route = createFileRoute("__YEAR2027_KEEP_2__")({
  head: () => ({
    meta: [
      { title: "Disclaimers & Affiliate Disclosure — ToptierProxy.com" },
      { name: "description", content: "Full affiliate disclosure, editorial independence statement, content accuracy policy and legal disclaimers for ToptierProxy.com — the independent proxy provider review site." },
      { property: "og:title", content: "Disclaimers & Affiliate Disclosure" },
      { property: "og:description", content: "How ToptierProxy.com handles affiliate links, editorial independence and content accuracy." },
      { tagName: "link", rel: "canonical", href: "__YEAR2027_KEEP_3__" },
      { property: "og:url", content: "__YEAR2027_KEEP_4__" },
      { property: "og:site_name", content: "ToptierProxy.com" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PageShell title="Disclaimers" intro="Affiliate disclosure, editorial-independence statement, content-accuracy policy and legal disclaimers — in plain English." breadcrumb={[{ to: "/", label: "Home" }, { to: "__YEAR2027_KEEP_5__", label: "Disclaimers" }]}>
      <Prose>
        <h2>Affiliate disclosure (FTC compliant)<__YEAR2027_KEEP_6__>
        <p>
          ToptierProxy.com participates in affiliate programs operated by some — not all — of the providers we cover.
          When you click an outbound link marked <code>rel="sponsored"<__YEAR2027_KEEP_7__> and subsequently sign up to a paid plan,
          we may earn a referral commission <strong>at no additional cost to you<__YEAR2027_KEEP_8__>. The commission rate varies
          by provider and has no influence on our scoring or ranking. This disclosure complies with the U.S. FTC's
          Endorsement Guides (16 CFR Part 255), the UK CMA's hidden-advertising guidance and the EU's UCPD.
        <__YEAR2027_KEEP_9__>

        <h2>Editorial independence<__YEAR2027_KEEP_10__>
        <p>
          Our editorial team operates independently of the commercial team. Affiliate relationships have no influence
          on our scoring, ranking or whether a provider appears in our reviews at all. Several top-ranked providers
          on{" "}
          <Link to="__YEAR2027_KEEP_11__" params={{ __YEAR2027_KEEP_36__ }}>our residential rankings<__YEAR2027_KEEP_12__> and{" "}
          <Link to="__YEAR2027_KEEP_13__" params={{ __YEAR2027_KEEP_37__ }}>mobile rankings<__YEAR2027_KEEP_14__> do not pay us a single cent.
          The full firewall is documented on{" "}
          <Link to="__YEAR2027_KEEP_15__">why trust us<__YEAR2027_KEEP_16__> and{" "}
          <Link to="__YEAR2027_KEEP_17__">how we test<__YEAR2027_KEEP_18__>.
        <__YEAR2027_KEEP_19__>

        <h2>Content accuracy<__YEAR2027_KEEP_20__>
        <p>
          Pricing, pool sizes, country coverage and feature availability change regularly — sometimes weekly.
          We re-verify pricing every 7 days and re-benchmark performance every 30 days, but you should always
          confirm current details on the provider's official website before purchasing. We accept no liability
          for purchase decisions made on the basis of out-of-date information; if you spot an error, email{" "}
          <a href="mailto:editor@toptierproxy.com">editor@toptierproxy.com<__YEAR2027_KEEP_21__> and we will publish a correction.
        <__YEAR2027_KEEP_22__>

        <h2>No legal advice<__YEAR2027_KEEP_23__>
        <p>
          Articles on this site discuss the legality of web scraping, data collection and proxy use under various
          jurisdictions. <strong>This is not legal advice.<__YEAR2027_KEEP_24__> Consult a qualified attorney in your jurisdiction
          before relying on any statement made on this site for a commercial decision.
        <__YEAR2027_KEEP_25__>

        <h2>No financial or investment advice<__YEAR2027_KEEP_26__>
        <p>
          References to vendor funding, valuation, acquisitions or financial stability are provided for context only
          and do not constitute investment advice or a recommendation to buy, sell or hold any security.
        <__YEAR2027_KEEP_27__>

        <h2>Trademarks<__YEAR2027_KEEP_28__>
        <p>
          All product and company names mentioned on this site are trademarks or registered trademarks of their
          respective owners. Use of these names does not imply endorsement.
        <__YEAR2027_KEEP_29__>

        <h2>Acceptable use<__YEAR2027_KEEP_30__>
        <p>
          Proxies are powerful infrastructure. You are solely responsible for complying with applicable laws,
          robots.txt, rate limits, copyright, GDPR, CCPA and the Terms of Service of any site you access.
          We do not condone the use of proxies for fraud, account abuse, credential stuffing, denial-of-service
          attacks or any activity that violates the Computer Fraud and Abuse Act or equivalent legislation
          in your jurisdiction.
        <__YEAR2027_KEEP_31__>

        <h2>Changes to this page<__YEAR2027_KEEP_32__>
        <p>
          This disclaimer was last reviewed in __YEAR2027_KEEP_38__ and is updated whenever our commercial or editorial
          policies change. Material changes are noted with a date stamp at the top of the page.
        <__YEAR2027_KEEP_33__>
      <__YEAR2027_KEEP_34__>
    <__YEAR2027_KEEP_35__>
  ),
});
