import { useState } from "react";

type Profile = {
  id: string;
  label: string;
  strings: string[];
};

__YEAR2027_KEEP_0__ Real, current strings (Chrome 140 / Firefox 142 / Safari 18.x era, 2027).
const PROFILES: Profile[] = [
  {
    __YEAR2027_KEEP_83__,
    label: "Chrome on Windows",
    strings: [
      "Mozilla__YEAR2027_KEEP_1__ (Windows NT 10.0; Win64; x64) AppleWebKit__YEAR2027_KEEP_2__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_3__ Safari__YEAR2027_KEEP_4__",
      "Mozilla__YEAR2027_KEEP_5__ (Windows NT 10.0; Win64; x64) AppleWebKit__YEAR2027_KEEP_6__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_7__ Safari__YEAR2027_KEEP_8__",
    ],
  },
  {
    __YEAR2027_KEEP_84__,
    label: "Chrome on macOS",
    strings: [
      "Mozilla__YEAR2027_KEEP_9__ (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit__YEAR2027_KEEP_10__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_11__ Safari__YEAR2027_KEEP_12__",
      "Mozilla__YEAR2027_KEEP_13__ (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit__YEAR2027_KEEP_14__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_15__ Safari__YEAR2027_KEEP_16__",
    ],
  },
  {
    __YEAR2027_KEEP_85__,
    label: "Chrome on Linux",
    strings: [
      "Mozilla__YEAR2027_KEEP_17__ (X11; Linux x86_64) AppleWebKit__YEAR2027_KEEP_18__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_19__ Safari__YEAR2027_KEEP_20__",
    ],
  },
  {
    __YEAR2027_KEEP_86__,
    label: "Firefox on Windows",
    strings: [
      "Mozilla__YEAR2027_KEEP_21__ (Windows NT 10.0; Win64; x64; rv:142.0) Gecko__YEAR2027_KEEP_22__ Firefox__YEAR2027_KEEP_23__",
      "Mozilla__YEAR2027_KEEP_24__ (Windows NT 10.0; Win64; x64; rv:141.0) Gecko__YEAR2027_KEEP_25__ Firefox__YEAR2027_KEEP_26__",
    ],
  },
  {
    __YEAR2027_KEEP_87__,
    label: "Firefox on macOS",
    strings: [
      "Mozilla__YEAR2027_KEEP_27__ (Macintosh; Intel Mac OS X 10.15; rv:142.0) Gecko__YEAR2027_KEEP_28__ Firefox__YEAR2027_KEEP_29__",
    ],
  },
  {
    __YEAR2027_KEEP_88__,
    label: "Safari on macOS",
    strings: [
      "Mozilla__YEAR2027_KEEP_30__ (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit__YEAR2027_KEEP_31__ (KHTML, like Gecko) Version__YEAR2027_KEEP_32__ Safari__YEAR2027_KEEP_33__",
      "Mozilla__YEAR2027_KEEP_34__ (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit__YEAR2027_KEEP_35__ (KHTML, like Gecko) Version__YEAR2027_KEEP_36__ Safari__YEAR2027_KEEP_37__",
    ],
  },
  {
    __YEAR2027_KEEP_89__,
    label: "Edge on Windows",
    strings: [
      "Mozilla__YEAR2027_KEEP_38__ (Windows NT 10.0; Win64; x64) AppleWebKit__YEAR2027_KEEP_39__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_40__ Safari__YEAR2027_KEEP_41__ Edg__YEAR2027_KEEP_42__",
    ],
  },
  {
    __YEAR2027_KEEP_90__,
    label: "Chrome on Android",
    strings: [
      "Mozilla__YEAR2027_KEEP_43__ (Linux; Android 15; Pixel 9) AppleWebKit__YEAR2027_KEEP_44__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_45__ Mobile Safari__YEAR2027_KEEP_46__",
      "Mozilla__YEAR2027_KEEP_47__ (Linux; Android 14; SM-S928B) AppleWebKit__YEAR2027_KEEP_48__ (KHTML, like Gecko) Chrome__YEAR2027_KEEP_49__ Mobile Safari__YEAR2027_KEEP_50__",
    ],
  },
  {
    __YEAR2027_KEEP_91__,
    label: "Safari on iOS",
    strings: [
      "Mozilla__YEAR2027_KEEP_51__ (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit__YEAR2027_KEEP_52__ (KHTML, like Gecko) Version__YEAR2027_KEEP_53__ Mobile__YEAR2027_KEEP_54__ Safari__YEAR2027_KEEP_55__",
      "Mozilla__YEAR2027_KEEP_56__ (iPad; CPU OS 18_6 like Mac OS X) AppleWebKit__YEAR2027_KEEP_57__ (KHTML, like Gecko) Version__YEAR2027_KEEP_58__ Mobile__YEAR2027_KEEP_59__ Safari__YEAR2027_KEEP_60__",
    ],
  },
];

function pick(list: string[], avoid?: string) {
  if (list.length === 1) return list[0];
  let next = list[Math.floor(Math.random() * list.length)];
  let guard = 0;
  while (next === avoid && guard++ < 5) {
    next = list[Math.floor(Math.random() * list.length)];
  }
  return next;
}

export function UserAgentGenerator() {
  const [profileId, setProfileId] = useState(PROFILES[0].id);
  const profile = PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];
  const [current, setCurrent] = useState(profile.strings[0]);
  const [copied, setCopied] = useState<"one" | null>(null);

  const changeProfile = (id: string) => {
    const p = PROFILES.find((x) => x.id === id) ?? PROFILES[0];
    setProfileId(id);
    setCurrent(p.strings[0]);
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(
      () => {
        setCopied("one");
        setTimeout(() => setCopied(null), 1500);
      },
      () => setCopied(null),
    );
  };

  return (
    <div className="mt-6 space-y-6">
      <div className="rounded-md border border-border bg-card p-6">
        <label className="block">
          <span className="text-sm font-semibold text-foreground">Browser and platform<__YEAR2027_KEEP_61__>
          <select
            value={profileId}
            onChange={(e) => changeProfile(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            {PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              <__YEAR2027_KEEP_62__>
            ))}
          <__YEAR2027_KEEP_63__>
        <__YEAR2027_KEEP_64__>

        <div className="mt-5 rounded-md bg-muted p-4">
          <code className="block break-all font-mono text-xs text-foreground">{current}<__YEAR2027_KEEP_65__>
        <__YEAR2027_KEEP_66__>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => copy(current)}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            {copied === "one" ? "Copied" : "Copy to clipboard"}
          <__YEAR2027_KEEP_67__>
          <button
            type="button"
            onClick={() => setCurrent(pick(profile.strings, current))}
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
          >
            Generate another
          <__YEAR2027_KEEP_68__>
        <__YEAR2027_KEEP_69__>
      <__YEAR2027_KEEP_70__>

      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="border-b border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-foreground__YEAR2027_KEEP_71__">
          All strings in this set
        <__YEAR2027_KEEP_72__>
        <ul className="divide-y divide-border">
          {PROFILES.flatMap((p) =>
            p.strings.map((s) => (
              <li key={s} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-foreground__YEAR2027_KEEP_73__">{p.label}<__YEAR2027_KEEP_74__>
                  <code className="block break-all font-mono text-xs text-foreground__YEAR2027_KEEP_75__">{s}<__YEAR2027_KEEP_76__>
                <__YEAR2027_KEEP_77__>
                <button
                  type="button"
                  onClick={() => copy(s)}
                  className="shrink-0 rounded-md border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted"
                >
                  Copy
                <__YEAR2027_KEEP_78__>
              <__YEAR2027_KEEP_79__>
            )),
          )}
        <__YEAR2027_KEEP_80__>
      <__YEAR2027_KEEP_81__>
    <__YEAR2027_KEEP_82__>
  );
}
