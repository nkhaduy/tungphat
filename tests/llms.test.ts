import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("public llms.txt", () => {
  it("uses canonical markdown links for curated resources", () => {
    const content = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const links = [...content.matchAll(/^\s*-\s+\[[^\]]+\]\((https:\/\/[^)]+)\)\s*$/gmu)]
      .map((match) => match[1]);

    expect(content).toMatch(/^# Tùng Phát$/mu);
    expect(content).not.toContain("https://mdftungphat.com");
    expect(links.length).toBeGreaterThan(0);
    expect(links).toContain("https://gotungphat.com/sitemap.xml");
    expect(links).toContain("https://gotungphat.com/knowledge.json");
    expect(links).toContain("https://gotungphat.com/bai-viet/chuan-bi-file-cnc/");
  });
});
