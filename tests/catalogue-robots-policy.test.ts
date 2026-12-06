import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("catalogue filter crawl policy", () => {
  it("allows supported catalogue facets while disallowing free-text and sort crawl paths", () => {
    const rules = robots().rules as { allow: string[]; disallow: string[] };

    expect(rules.allow).toEqual(expect.arrayContaining([
      "/catalogue/*?supplier=",
      "/catalogue/*?material=",
      "/catalogue/*?pattern=",
      "/catalogue/*?surface=",
    ]));
    expect(rules.allow).not.toEqual(expect.arrayContaining([
      "/catalogue/*?q=",
      "/catalogue/*?query=",
      "/catalogue/*?sort=",
    ]));
    expect(rules.disallow).toEqual(expect.arrayContaining(["/*?q=", "/*?query=", "/*?sort="]));
  });

  it("sends noindex headers before client hydration for every supported URL state parameter", () => {
    const config = JSON.parse(readFileSync("vercel.json", "utf8")) as {
      headers: Array<{
        source: string;
        has?: Array<{ type: string; key: string }>;
        headers: Array<{ key: string; value: string }>;
      }>;
    };
    const stateKeys = ["supplier", "material", "pattern", "surface", "query", "q", "sort", "type", "group", "category"];

    for (const key of stateKeys) {
      expect(config.headers.some((rule) =>
        rule.source.startsWith("/catalogue") &&
        rule.has?.some((condition) => condition.type === "query" && condition.key === key) &&
        rule.headers.some((header) => header.key === "X-Robots-Tag" && header.value === "noindex, follow"),
      )).toBe(true);
    }
  });
});
