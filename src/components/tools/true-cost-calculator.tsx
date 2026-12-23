import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack__YEAR2027_KEEP_0__";
import {
  benchmark,
  meanSuccess,
  BENCHMARK_CYCLE,
  BENCHMARK_WINDOW,
  BENCHMARK_UPDATED,
} from "@__YEAR2027_KEEP_1__";
import { providers } from "@__YEAR2027_KEEP_2__";

type Shield = "cloudflare" | "datadome" | "perimeterx" | "akamai" | "mixed";

const SHIELDS: { id: Shield; label: string; hint: string }[] = [
  { __YEAR2027_KEEP_85__, label: "Mixed / general web", hint: "Average across all four protections we test" },
  { __YEAR2027_KEEP_86__, label: "Cloudflare protected", hint: "Most common protection on the open web" },
  { __YEAR2027_KEEP_87__, label: "DataDome protected", hint: "Common on e-commerce and classifieds" },
  { __YEAR2027_KEEP_88__, label: "PerimeterX / HUMAN", hint: "Common on retail and sneaker targets" },
  { __YEAR2027_KEEP_89__, label: "Akamai Bot Manager", hint: "Hardest tier: travel, airline, banking" },
];

const priceFor = (slug: string) => providers.find((p) => p.slug === slug)?.startingPriceGB;

const successFor = (slug: string, shield: Shield) => {
  const row = benchmark.find((b) => b.slug === slug);
  if (!row) return null;
  return shield === "mixed" ? meanSuccess(row) : row[shield];
};

const usd = (n: number) =>
  n >= 100 ? `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : `$${n.toFixed(2)}`;

interface Row {
  slug: string;
  name: string;
  price: number;
  success: number;
  p50: number;
  sessionStability: number;
  gbBilled: number;
  cost: number;
  naiveCost: number;
  blockWaste: number;
  per1k: number;
}

function num(sp: URLSearchParams, key: string, fallback: number) {
  const v = Number(sp.get(key));
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

export function TrueCostCalculator() {
  const [requests, setRequests] = useState(100000);
  const [pageKb, setPageKb] = useState(250);
  const [shield, setShield] = useState<Shield>("mixed");
  const [copied, setCopied] = useState(false);

  __YEAR2027_KEEP_3__ Restore a shared scenario from the URL, so results are linkable.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    setRequests(num(sp, "req", 100000));
    setPageKb(num(sp, "kb", 250));
    const s = sp.get("target") as Shield | null;
    if (s && SHIELDS.some((x) => x.id === s)) setShield(s);
  }, []);

  const rows = useMemo<Row[]>(() => {
    const out: Row[] = [];
    for (const b of benchmark) {
      const price = priceFor(b.slug);
      const success = successFor(b.slug, shield);
      if (!price || !success) continue;
      const attempts = requests / (success / 100);
      const gbBilled = (attempts * pageKb) / 1048576;
      const cost = gbBilled * price;
      const naiveCost = ((requests * pageKb) / 1048576) * price;
      out.push({
        slug: b.slug,
        name: b.name,
        price,
        success,
        p50: b.p50,
        sessionStability: b.sessionStability,
        gbBilled,
        cost,
        naiveCost,
        blockWaste: cost - naiveCost,
        per1k: cost / (requests / 1000),
      });
    }
    return out.sort((a, b) => a.cost - b.cost);
  }, [requests, pageKb, shield]);

  const cheapest = rows[0];
  const highestSuccess = useMemo(
    () => rows.reduce((a, b) => (b.success > a.success ? b : a), rows[0]),
    [rows],
  );
  const fastest = useMemo(() => rows.reduce((a, b) => (b.p50 < a.p50 ? b : a), rows[0]), [rows]);
  const headlineOnly = useMemo(() => [...rows].sort((a, b) => a.price - b.price)[0], [rows]);

  const share = async () => {
    if (typeof window === "undefined") return;
    const url = `__YEAR2027_KEEP_4__`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!cheapest) return null;

  const badge = (slug: string) => {
    const labels: string[] = [];
    if (slug === cheapest.slug) labels.push("Lowest true cost");
    if (slug === highestSuccess.slug) labels.push("Highest success rate");
    if (slug === fastest.slug) labels.push("Fastest response");
    return labels;
  };

  return (
    <div className="mt-6 space-y-6">
      <div className="rounded-md border border-border bg-card p-6">
        <h2 className="text-lg font-bold text-foreground">Your workload<__YEAR2027_KEEP_5__>
        <p className="mt-1 text-sm text-foreground__YEAR2027_KEEP_6__">
          We price your job against our own {BENCHMARK_CYCLE} measurements, so blocked requests are
          counted as money spent - because they are.
        <__YEAR2027_KEEP_7__>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <label className="block">
            <span className="text-sm font-semibold text-foreground">Successful requests per month<__YEAR2027_KEEP_8__>
            <input
              type="number"
              min={1000}
              step={1000}
              value={requests}
              onChange={(e) => setRequests(Math.max(1, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          <__YEAR2027_KEEP_9__>
          <label className="block">
            <span className="text-sm font-semibold text-foreground">Average response size (KB)<__YEAR2027_KEEP_10__>
            <input
              type="number"
              min={1}
              step={10}
              value={pageKb}
              onChange={(e) => setPageKb(Math.max(1, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          <__YEAR2027_KEEP_11__>
          <label className="block">
            <span className="text-sm font-semibold text-foreground">Target protection<__YEAR2027_KEEP_12__>
            <select
              value={shield}
              onChange={(e) => setShield(e.target.value as Shield)}
              className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              {SHIELDS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                <__YEAR2027_KEEP_13__>
              ))}
            <__YEAR2027_KEEP_14__>
          <__YEAR2027_KEEP_15__>
        <__YEAR2027_KEEP_16__>
        <p className="mt-3 text-xs text-foreground__YEAR2027_KEEP_17__">
          {SHIELDS.find((s) => s.id === shield)?.hint}. Typical response sizes: JSON API 20-80 KB,
          product page 150-400 KB, full HTML with assets 800 KB+.
        <__YEAR2027_KEEP_18__>
      <__YEAR2027_KEEP_19__>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-md border border-primary__YEAR2027_KEEP_20__ bg-primary__YEAR2027_KEEP_21__ p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-foreground__YEAR2027_KEEP_22__">
            Cheapest true cost
          <__YEAR2027_KEEP_23__>
          <div className="mt-1 text-2xl font-extrabold text-primary">{cheapest.name}<__YEAR2027_KEEP_24__>
          <div className="mt-1 text-3xl font-extrabold text-foreground">{usd(cheapest.cost)}__YEAR2027_KEEP_25__<__YEAR2027_KEEP_26__>
          <div className="mt-1 text-xs text-foreground__YEAR2027_KEEP_27__">
            {usd(cheapest.per1k)} per 1,000 successful requests at {cheapest.success}% success
          <__YEAR2027_KEEP_28__>
        <__YEAR2027_KEEP_29__>
        <div className="rounded-md border border-border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-foreground__YEAR2027_KEEP_30__">
            Headline price would pick
          <__YEAR2027_KEEP_31__>
          <div className="mt-1 text-2xl font-extrabold text-foreground">{headlineOnly.name}<__YEAR2027_KEEP_32__>
          <div className="mt-1 text-sm text-foreground__YEAR2027_KEEP_33__">
            ${headlineOnly.price.toFixed(2)}__YEAR2027_KEEP_34__ sticker price, {headlineOnly.success}% success on this
            target, {usd(headlineOnly.cost)}__YEAR2027_KEEP_35__ real cost
          <__YEAR2027_KEEP_36__>
          <div className="mt-2 text-xs font-semibold text-foreground">
            {headlineOnly.slug === cheapest.slug
              ? "Cheapest per GB and cheapest in reality on this workload."
              : `Picking on sticker price alone costs ${usd(headlineOnly.cost - cheapest.cost)} more per month here.`}
          <__YEAR2027_KEEP_37__>
        <__YEAR2027_KEEP_38__>
        <div className="rounded-md border border-border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-foreground__YEAR2027_KEEP_39__">
            Bandwidth you actually pay for
          <__YEAR2027_KEEP_40__>
          <div className="mt-1 text-2xl font-extrabold text-foreground">
            {cheapest.gbBilled.toFixed(1)} GB
          <__YEAR2027_KEEP_41__>
          <div className="mt-1 text-sm text-foreground__YEAR2027_KEEP_42__">
            of which {(cheapest.gbBilled - (requests * pageKb) / 1048576).toFixed(1)} GB is retries on
            blocked requests
          <__YEAR2027_KEEP_43__>
          <button
            onClick={share}
            className="mt-3 rounded-md bg-navy px-3 py-2 text-xs font-semibold text-navy-foreground"
          >
            {copied ? "Link copied" : "Copy shareable result link"}
          <__YEAR2027_KEEP_44__>
        <__YEAR2027_KEEP_45__>
      <__YEAR2027_KEEP_46__>

      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full min-w-[880px] text-sm">
          <thead className="bg-navy text-navy-foreground">
            <tr>
              <th className="px-3 py-3 text-left">#<__YEAR2027_KEEP_47__>
              <th className="px-3 py-3 text-left">Provider<__YEAR2027_KEEP_48__>
              <th className="px-3 py-3 text-right">$__YEAR2027_KEEP_49__<__YEAR2027_KEEP_50__>
              <th className="px-3 py-3 text-right">Success<__YEAR2027_KEEP_51__>
              <th className="px-3 py-3 text-right">GB billed<__YEAR2027_KEEP_52__>
              <th className="px-3 py-3 text-right">True monthly cost<__YEAR2027_KEEP_53__>
              <th className="px-3 py-3 text-right">Per 1k success<__YEAR2027_KEEP_54__>
              <th className="px-3 py-3 text-right">Median TTFB<__YEAR2027_KEEP_55__>
              <th className="px-3 py-3 text-left">Notes<__YEAR2027_KEEP_56__>
            <__YEAR2027_KEEP_57__>
          <__YEAR2027_KEEP_58__>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.slug} className={i % 2 ? "bg-card" : "bg-background"}>
                <td className="px-3 py-3 font-bold text-foreground__YEAR2027_KEEP_59__">{i + 1}<__YEAR2027_KEEP_60__>
                <td className="px-3 py-3 font-semibold">
                  <Link
                    to="__YEAR2027_KEEP_61__"
                    params={{ slug: r.slug }}
                    className="text-primary hover:underline"
                  >
                    {r.name}
                  <__YEAR2027_KEEP_62__>
                <__YEAR2027_KEEP_63__>
                <td className="px-3 py-3 text-right">${r.price.toFixed(2)}<__YEAR2027_KEEP_64__>
                <td className="px-3 py-3 text-right">{r.success}%<__YEAR2027_KEEP_65__>
                <td className="px-3 py-3 text-right">{r.gbBilled.toFixed(1)}<__YEAR2027_KEEP_66__>
                <td className="px-3 py-3 text-right font-bold text-foreground">{usd(r.cost)}<__YEAR2027_KEEP_67__>
                <td className="px-3 py-3 text-right">{usd(r.per1k)}<__YEAR2027_KEEP_68__>
                <td className="px-3 py-3 text-right">{r.p50} ms<__YEAR2027_KEEP_69__>
                <td className="px-3 py-3 text-xs text-foreground__YEAR2027_KEEP_70__">
                  {badge(r.slug).join(" | ") ||
                    `${r.sessionStability}% sticky-session stability`}
                <__YEAR2027_KEEP_71__>
              <__YEAR2027_KEEP_72__>
            ))}
          <__YEAR2027_KEEP_73__>
        <__YEAR2027_KEEP_74__>
      <__YEAR2027_KEEP_75__>

      <p className="text-xs text-foreground__YEAR2027_KEEP_76__">
        Method: success rates, median TTFB and session stability come from our own {BENCHMARK_CYCLE}{" "}
        benchmark ({BENCHMARK_WINDOW}, 10,000 identical requests per provider from four regions,
        updated {BENCHMARK_UPDATED}) - see{" "}
        <Link to="__YEAR2027_KEEP_77__" className="text-primary hover:underline">
          the full benchmark report
        <__YEAR2027_KEEP_78__>{" "}
        and{" "}
        <Link to="__YEAR2027_KEEP_79__" className="text-primary hover:underline">
          how we test
        <__YEAR2027_KEEP_80__>
        . Per-GB rates are published entry pricing; committed-volume plans are cheaper, so treat these
        as upper bounds and compare with{" "}
        <Link to="__YEAR2027_KEEP_81__" className="text-primary hover:underline">
          the full provider comparison
        <__YEAR2027_KEEP_82__>
        .
      <__YEAR2027_KEEP_83__>
    <__YEAR2027_KEEP_84__>
  );
}
