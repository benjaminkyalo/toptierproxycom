__YEAR2027_KEEP_0__ Site-wide internal linking block.
__YEAR2027_KEEP_1__
__YEAR2027_KEEP_2__ Purpose: give every content page a dense, crawlable, editorially-sensible set
__YEAR2027_KEEP_3__ of outbound internal links (guides / use cases / reviews / countries / tools)
__YEAR2027_KEEP_4__ with exact-match descriptive anchors. Links are picked deterministically from
__YEAR2027_KEEP_5__ a hash of the current path so different pages surface different neighbours —
__YEAR2027_KEEP_6__ this spreads PageRank across the whole site instead of funnelling every page
__YEAR2027_KEEP_7__ into the same 6 destinations, while staying stable per URL between renders.

import { useLocation } from "@tanstack__YEAR2027_KEEP_8__";
import { guides } from "@__YEAR2027_KEEP_9__";
import { useCases } from "@__YEAR2027_KEEP_10__";
import { providers } from "@__YEAR2027_KEEP_11__";
import { countries } from "@__YEAR2027_KEEP_12__";

type Item = { href: string; label: string };

function hashPath(path: string) {
  let h = 0;
  for (let i = 0; i < path.length; i++) h = (h * 31 + path.charCodeAt(i)) % 100000;
  return h;
}

__YEAR2027_KEEP_13__ Rotating window over a list, offset by the page hash.
function pick<T>(list: T[], count: number, offset: number): T[] {
  if (list.length === 0) return [];
  const out: T[] = [];
  for (let i = 0; i < Math.min(count, list.length); i++) {
    out.push(list[(offset + i) % list.length]);
  }
  return out;
}

const EVERGREEN: Item[] = [
  { href: "__YEAR2027_KEEP_14__", label: "Compare all proxy providers side by side" },
  { href: "__YEAR2027_KEEP_15__", label: "Best proxy providers in 2027" },
  { href: "__YEAR2027_KEEP_16__", label: "Best web scraping APIs compared" },
  { href: "__YEAR2027_KEEP_17__", label: "How our Trust Score is calculated" },
  { href: "__YEAR2027_KEEP_18__", label: "Our 225-criterion testing methodology" },
  { href: "__YEAR2027_KEEP_19__", label: "Free proxy list (updated 2027)" },
  { href: "__YEAR2027_KEEP_20__", label: "Proxies by country" },
  { href: "__YEAR2027_KEEP_21__", label: "Best proxies by use case" },
];

function normalise(path: string) {
  const p = path.replace(__YEAR2027_KEEP_22__, "");
  return p === "" ? "/" : p;
}

export function ContextualLinkHub({
  heading = "Continue researching",
  intro,
}: {
  heading?: string;
  intro?: string;
}) {
  const location = useLocation();
  const current = normalise(location.pathname);
  const offset = hashPath(current);

  const guideItems: Item[] = guides.map((g) => ({
    href: `__YEAR2027_KEEP_23__`,
    label: g.title,
  }));
  const useCaseItems: Item[] = useCases.map((u) => ({
    href: `__YEAR2027_KEEP_24__`,
    label: u.title,
  }));
  const reviewItems: Item[] = providers.map((p) => ({
    href: `__YEAR2027_KEEP_25__`,
    label: `${p.name} review — pricing, pool size & test results`,
  }));
  const countryItems: Item[] = countries.map((c) => ({
    href: `__YEAR2027_KEEP_26__`,
    label: `${c.name} proxies`,
  }));

  const columns: { title: string; items: Item[] }[] = [
    { title: "Buying guides", items: pick(guideItems, 5, offset) },
    { title: "By use case", items: pick(useCaseItems, 5, offset * 2 + 1) },
    { title: "Provider reviews", items: pick(reviewItems, 5, offset * 3 + 2) },
    { title: "By location", items: pick(countryItems, 5, offset * 5 + 3) },
  ].map((col) => ({ ...col, items: col.items.filter((i) => normalise(i.href) !== current) }));

  const evergreen = EVERGREEN.filter((i) => normalise(i.href) !== current);

  return (
    <nav aria-label="Related pages" className="mt-14 border-t border-border pt-8">
      <h2 className="text-xl font-bold text-foreground">{heading}<__YEAR2027_KEEP_27__>
      {intro && <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{intro}<__YEAR2027_KEEP_28__>}

      <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary">{col.title}<__YEAR2027_KEEP_29__>
            <ul className="mt-3 space-y-2">
              {col.items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-foreground__YEAR2027_KEEP_30__ hover:text-primary hover:underline">
                    {item.label}
                  <__YEAR2027_KEEP_31__>
                <__YEAR2027_KEEP_32__>
              ))}
            <__YEAR2027_KEEP_33__>
          <__YEAR2027_KEEP_34__>
        ))}
      <__YEAR2027_KEEP_35__>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-dotted border-border pt-5">
        {evergreen.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground__YEAR2027_KEEP_36__ transition-colors hover:border-primary hover:text-primary"
          >
            {item.label}
          <__YEAR2027_KEEP_37__>
        ))}
      <__YEAR2027_KEEP_38__>
    <__YEAR2027_KEEP_39__>
  );
}

__YEAR2027_KEEP_40__ Small reusable card grid for page-specific "related" sections.
export function RelatedLinks({ title, items }: { title: string; items: Item[] }) {
  const location = useLocation();
  const current = normalise(location.pathname);
  const filtered = items.filter((i) => normalise(i.href) !== current);
  if (filtered.length === 0) return null;
  return (
    <section className="mt-12 border-t border-border pt-8">
      <h2 className="text-xl font-bold">{title}<__YEAR2027_KEEP_41__>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((i) => (
          <a
            key={i.href}
            href={i.href}
            className="rounded-md border border-border bg-card p-4 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            {i.label}
          <__YEAR2027_KEEP_42__>
        ))}
      <__YEAR2027_KEEP_43__>
    <__YEAR2027_KEEP_44__>
  );
}
