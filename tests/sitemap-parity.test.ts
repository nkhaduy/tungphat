import { describe, expect, it } from "vitest";
import { compareUrlSets, parseSitemapXml } from "../scripts/lib/sitemap-parity.mjs";

describe("production sitemap URL parity", () => {
  it("parses escaped query strings without normalizing canonical URLs", () => {
    expect(parseSitemapXml(`<?xml version="1.0"?><urlset><url><loc>https://gotungphat.com/catalogue/?q=0029&amp;page=2</loc></url></urlset>`)).toEqual([
      "https://gotungphat.com/catalogue/?q=0029&page=2",
    ]);
  });

  it("reports added, removed, and duplicate URLs even when the candidate count matches", () => {
    expect(compareUrlSets(
      ["https://gotungphat.com/a/", "https://gotungphat.com/b/"],
      ["https://gotungphat.com/a/", "https://gotungphat.com/c/", "https://gotungphat.com/c/"],
    )).toMatchObject({
      baselineCount: 2,
      candidateCount: 2,
      added: ["https://gotungphat.com/c/"],
      removed: ["https://gotungphat.com/b/"],
      duplicateCandidateUrls: ["https://gotungphat.com/c/"],
      exactMatch: false,
    });
  });

  it("accepts identical URL sets regardless of order", () => {
    expect(compareUrlSets(
      ["https://gotungphat.com/a/", "https://gotungphat.com/b/"],
      ["https://gotungphat.com/b/", "https://gotungphat.com/a/"],
    )).toMatchObject({ exactMatch: true, added: [], removed: [], duplicateCandidateUrls: [] });
  });

  it("rejects a baseline containing duplicate URLs", () => {
    expect(compareUrlSets(
      ["https://gotungphat.com/a/", "https://gotungphat.com/a/"],
      ["https://gotungphat.com/a/"],
    )).toMatchObject({
      baselineCount: 1,
      candidateCount: 1,
      duplicateBaselineUrls: ["https://gotungphat.com/a/"],
      exactMatch: false,
    });
  });
});
