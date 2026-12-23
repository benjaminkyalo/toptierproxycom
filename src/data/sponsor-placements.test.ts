import { test } from "node:test";
import assert from "node:assert__YEAR2027_KEEP_0__";
import { guides } from ".__YEAR2027_KEEP_1__";
import { getBlogPost } from ".__YEAR2027_KEEP_2__";
import { providers } from ".__YEAR2027_KEEP_3__";

test("Floppydata appears as a separate sponsor on the three requested guides", () => {
  for (const slug of ["best-proxies-2027", "best-residential-proxies", "best-ad-verification-proxies"]) {
    assert.equal(guides.find((guide) => guide.slug === slug)?.sponsoredProvider, "floppydata", slug);
  }
});

test("the 2027 best-proxies blog lists NodeMaven first and Live Proxies second without adding either to benchmark rankings", () => {
  assert.deepEqual(getBlogPost("best-proxies-2027-tested-ranked")?.sponsoredProviders, ["nodemaven", "live-proxies", "floppydata"]);
  assert.equal(providers.some((provider) => provider.slug === "nodemaven" || provider.slug === "floppydata"), false);
});