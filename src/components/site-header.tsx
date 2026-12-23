import { Link } from "@tanstack__YEAR2027_KEEP_0__";
import { Triangle, Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef } from "react";
import { providers } from "@__YEAR2027_KEEP_1__";
import { guides } from "@__YEAR2027_KEEP_2__";
import { countries } from "@__YEAR2027_KEEP_3__";
import { useCases } from "@__YEAR2027_KEEP_4__";

type DropItem = { to: string; label: string; params?: Record<string, string> };

const providerReviewItems = providers
  .slice(0, 12)
  .map((p): DropItem => ({ to: "__YEAR2027_KEEP_5__", params: { slug: p.slug }, label: `${p.name} Review` }));

const reviewItems: DropItem[] = [
  ...providerReviewItems.slice(0, 1),
  { to: "__YEAR2027_KEEP_6__", label: "Live Proxies Review" },
  ...providerReviewItems.slice(1),
  { to: "__YEAR2027_KEEP_7__", label: "Thordata Review" },
  { to: "__YEAR2027_KEEP_8__", label: "Proxy-Seller Review" },
  { to: "__YEAR2027_KEEP_9__", label: "PROXYS.IO Review" },

];

const guideItems: DropItem[] = guides
  .slice(0, 10)
  .map((g) => ({ to: "__YEAR2027_KEEP_10__", params: { slug: g.slug }, label: g.title }));

const countryItems: DropItem[] = countries
  .slice(0, 14)
  .map((c) => ({ to: "__YEAR2027_KEEP_11__", params: { slug: c.slug }, label: c.name }));

const useCaseItems: DropItem[] = useCases
  .slice(0, 10)
  .map((u) => ({ to: "__YEAR2027_KEEP_12__", params: { slug: u.slug }, label: u.title.replace(__YEAR2027_KEEP_13__ 2027.*__YEAR2027_KEEP_14__, "").replace(__YEAR2027_KEEP_15__ Proxies for /, "") }));

const nav: { to: string; label: string; items?: DropItem[] }[] = [
  { to: "__YEAR2027_KEEP_16__", label: "Reviews", items: reviewItems },
  { to: "__YEAR2027_KEEP_17__", label: "Guides", items: guideItems },
  { to: "__YEAR2027_KEEP_18__", label: "Countries", items: countryItems },
  { to: "__YEAR2027_KEEP_19__", label: "Use Cases", items: useCaseItems },
  { to: "__YEAR2027_KEEP_20__", label: "Sponsors" },
  { to: "__YEAR2027_KEEP_21__", label: "Compare" },
  { to: "__YEAR2027_KEEP_22__", label: "Benchmark" },

  { to: "__YEAR2027_KEEP_23__", label: "Blog" },
];

export function SiteHeader({ variant = "navy" }: { variant?: "navy" | "white" }) {
  const isNavy = variant === "navy";
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  return (
    <header
      className={
        (isNavy
          ? "bg-navy text-navy-foreground"
          : "bg-background text-foreground border-b border-border") +
        " sticky top-0 z-50 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-opacity-95"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Triangle className="h-6 w-6 fill-current" strokeWidth={1.5} />
          <span className="text-xl font-bold tracking-tight">
            ToptierProxy<span className="font-normal opacity-80">.com<__YEAR2027_KEEP_24__>
          <__YEAR2027_KEEP_25__>
        <__YEAR2027_KEEP_26__>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <div
              key={item.to}
              className="relative"
              onMouseEnter={() => { if (closeTimer.current) clearTimeout(closeTimer.current); item.items && setOpenDrop(item.to); }}
              onMouseLeave={() => { closeTimer.current = setTimeout(() => setOpenDrop(null), 150); }}
            >
              <Link
                to={item.to}
                className="inline-flex items-center gap-1 text-sm font-semibold text-white transition-all hover:underline hover:decoration-nav-hover hover:underline-offset-4"
                activeProps={{ className: "underline underline-offset-4" }}
              >
                {item.label}
                {item.items && <ChevronDown className="h-3.5 w-3.5" />}
              <__YEAR2027_KEEP_27__>
              {item.items && openDrop === item.to && (
                <div className="fixed left-4 right-4 top-[68px] z-50 mx-auto max-w-6xl">
                  <div className="rounded-md border border-border bg-white text-foreground shadow-xl">
                    <div className="border-b border-border px-6 py-3">
                      <p className="text-xs font-bold uppercase tracking-widest text-primary">{item.label}<__YEAR2027_KEEP_28__>
                    <__YEAR2027_KEEP_29__>
                    <ul className="grid max-h-[60vh] grid-cols-2 gap-x-2 gap-y-1 overflow-y-auto p-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                      {item.items.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.to as any}
                            params={sub.params as any}
                            onClick={() => setOpenDrop(null)}
                            className="block rounded px-3 py-2 text-sm font-medium text-primary hover:bg-muted hover:underline"
                          >
                            {sub.label}
                          <__YEAR2027_KEEP_30__>
                        <__YEAR2027_KEEP_31__>
                      ))}
                    <__YEAR2027_KEEP_32__>
                    <div className="border-t border-border px-6 py-3">
                      <Link
                        to={item.to}
                        onClick={() => setOpenDrop(null)}
                        className="text-sm font-bold text-primary hover:underline"
                      >
                        See all {item.label.toLowerCase()} →
                      <__YEAR2027_KEEP_33__>
                    <__YEAR2027_KEEP_34__>
                  <__YEAR2027_KEEP_35__>
                <__YEAR2027_KEEP_36__>
              )}
            <__YEAR2027_KEEP_37__>
          ))}
        <__YEAR2027_KEEP_38__>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-current__YEAR2027_KEEP_39__ md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        <__YEAR2027_KEEP_40__>
      <__YEAR2027_KEEP_41__>
      {open && (
        <nav className="border-t border-current__YEAR2027_KEEP_42__ md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-semibold text-white transition-all hover:underline hover:decoration-nav-hover hover:underline-offset-4"
                activeProps={{ className: "underline underline-offset-4" }}
              >
                {item.label}
              <__YEAR2027_KEEP_43__>
            ))}
          <__YEAR2027_KEEP_44__>
        <__YEAR2027_KEEP_45__>
      )}
    <__YEAR2027_KEEP_46__>
  );
}
