import { getComparisonProvider, comparisonHeadingId, relatedComparisons } from ".__YEAR2027_KEEP_0__";
import type { ComparisonArticle } from ".__YEAR2027_KEEP_1__";

const SITE = "__YEAR2027_KEEP_2__";
const escapeHtml = (value: string) => value.replace(__YEAR2027_KEEP_3__<>"']__YEAR2027_KEEP_4__, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);

export function comparisonSchema(article: ComparisonArticle, path = `__YEAR2027_KEEP_5__`) {
  const url = `${SITE}${path}`;
  return [
    {
      "@context": "__YEAR2027_KEEP_6__", "@type": "Article", "@id": `${url}#article`,
      headline: article.title, description: article.description, dateModified: article.dateModified,
      mainEntityOfPage: url, inLanguage: "en", wordCount: article.wordCount,
      author: { "@type": "Organization", name: "ToptierProxy Editorial Team" },
      publisher: { "@type": "Organization", name: "ToptierProxy.com", url: SITE },
      citation: article.providerSlugs.map((slug) => getComparisonProvider(slug)?.visitUrl).filter(Boolean),
    },
    {
      "@context": "__YEAR2027_KEEP_7__", "@type": "FAQPage",
      mainEntity: article.faq.map((faq) => ({ "@type": "Question", name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a } })),
    },
    {
      "@context": "__YEAR2027_KEEP_8__", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE}__YEAR2027_KEEP_9__` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
    {
      "@context": "__YEAR2027_KEEP_10__", "@type": "WebPage", url, name: article.title,
      description: article.description, dateModified: article.dateModified,
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".tt-speakable"] },
    },
  ];
}

export function comparisonHtml(article: ComparisonArticle) {
  const body = article.blocks.map((block) => {
    if (block.type === "heading") {
      const tag = block.level === 3 ? "h3" : "h2";
      return `<${tag} id="${comparisonHeadingId(block.text)}">${escapeHtml(block.text)}<__YEAR2027_KEEP_11__>`;
    }
    if (block.type === "table") {
      const [header, ...rows] = block.rows;
      return `<table><thead><tr>${(header ?? []).map((cell, i) => `<th scope="col">${escapeHtml(cell || (i === 0 ? "Feature" : ""))}<__YEAR2027_KEEP_12__>`).join("")}<__YEAR2027_KEEP_13__><__YEAR2027_KEEP_14__><tbody>${rows.map((row) => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${escapeHtml(cell)}<__YEAR2027_KEEP_15__>` : `<td>${escapeHtml(cell)}<__YEAR2027_KEEP_16__>`).join("")}<__YEAR2027_KEEP_17__>`).join("")}<__YEAR2027_KEEP_18__><__YEAR2027_KEEP_19__>`;
    }
    if (block.type === "listItem") return `<ul><li>${escapeHtml(block.text)}<__YEAR2027_KEEP_20__><__YEAR2027_KEEP_21__>`;
    return `<p>${escapeHtml(block.text)}<__YEAR2027_KEEP_22__>`;
  }).join("");
  const providers = article.providerSlugs.map(getComparisonProvider).filter((p) => p !== undefined);
  const providerLinks = providers.map((p) => `${p.reviewUrl ? `<a href="${p.reviewUrl}">${escapeHtml(p.name)} review<__YEAR2027_KEEP_23__> · ` : ""}<a href="${escapeHtml(p.visitUrl)}" rel="sponsored nofollow noopener" target="_blank">Visit ${escapeHtml(p.name)}<__YEAR2027_KEEP_24__>`).join(" · ");
  return `<article><h1>${escapeHtml(article.title)}<__YEAR2027_KEEP_25__><p>${escapeHtml(article.subtitle)}<__YEAR2027_KEEP_26__><p>Updated October 17, 2027 · Provider-reported specifications<__YEAR2027_KEEP_27__><p class="tt-speakable">${escapeHtml(article.quickVerdict)}<__YEAR2027_KEEP_28__>${body}<h2>Frequently asked questions<__YEAR2027_KEEP_29__>${article.faq.map((f) => `<h3>${escapeHtml(f.q)}<__YEAR2027_KEEP_30__><p>${escapeHtml(f.a)}<__YEAR2027_KEEP_31__>`).join("")}<h2>Sources and comparison methodology<__YEAR2027_KEEP_32__><p>${escapeHtml(article.methodology)}<__YEAR2027_KEEP_33__>${article.correctionNote ? `<p>${escapeHtml(article.correctionNote)}<__YEAR2027_KEEP_34__>` : ""}<p>${providerLinks}<__YEAR2027_KEEP_35__><h2>Put this comparison into practice<__YEAR2027_KEEP_36__><ul><li><a href="__YEAR2027_KEEP_37__">Calculate cost per successful request<__YEAR2027_KEEP_38__><__YEAR2027_KEEP_39__><li><a href="__YEAR2027_KEEP_40__">Check your proxy exit IP<__YEAR2027_KEEP_41__><__YEAR2027_KEEP_42__><li><a href="__YEAR2027_KEEP_43__">Check your browser fingerprint<__YEAR2027_KEEP_44__><__YEAR2027_KEEP_45__><li><a href="__YEAR2027_KEEP_46__">Read our testing methodology<__YEAR2027_KEEP_47__><__YEAR2027_KEEP_48__><li><a href="__YEAR2027_KEEP_49__">Report a correction<__YEAR2027_KEEP_50__><__YEAR2027_KEEP_51__><__YEAR2027_KEEP_52__><h2>Related comparisons<__YEAR2027_KEEP_53__><ul>${relatedComparisons(article).map((a) => `<li><a href="__YEAR2027_KEEP_54__">${escapeHtml(a.title)}<__YEAR2027_KEEP_55__><__YEAR2027_KEEP_56__>`).join("")}<__YEAR2027_KEEP_57__><__YEAR2027_KEEP_58__>`;
}