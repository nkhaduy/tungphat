import { describe, expect, it } from "vitest";
import { cncServiceCopy } from "@/components/content/CncServiceContent";

describe("CNC service page editorial depth", () => {
  it.each(["gia-cong-cnc", "cat-cnc-go", "gia-cong-cnc-mdf"] as const)("provides useful service guidance and primary technical sources for %s", (slug) => {
    const page = cncServiceCopy[slug];
    const words = page.paragraphs.join(" ").trim().split(/\s+/u).filter(Boolean);

    expect(page.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(words.length).toBeGreaterThan(100);
    expect(page.references.length).toBeGreaterThan(0);
    expect(page.references.some(({ href }) => href.startsWith("https://help.autodesk.com/"))).toBe(true);
  });
});
