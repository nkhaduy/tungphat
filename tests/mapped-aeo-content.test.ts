import { describe, expect, it } from "vitest";
import { materialBodyOverrides, materialAdditionalSections } from "@/lib/content-overhaul";
import { extraMaterialGuidance } from "@/lib/material-wave2";
import fs from "node:fs";

describe("mapped AEO material answers", () => {
  it("defines MDF and compares the substrate separately from the Melamine surface", () => {
    const body = materialBodyOverrides["van-mdf"];
    expect(body).toMatch(/MDF là ván sợi gỗ/u);
    expect(body).toMatch(/## MDF phủ Melamine và MFC khác nhau ở điểm nào\?/u);
    expect(body).toMatch(/\| Cốt ván \| Ván sợi MDF \| Ván dăm \|/u);
    expect(body).toMatch(/\| Bề mặt \| Melamine \| Melamine \|/u);
  });

  it("directly defines MFC on the mapped Okal page and links to the MDF comparison", () => {
    const body = extraMaterialGuidance["van-okal"];
    expect(body).toMatch(/MFC là ván dăm phủ bề mặt Melamine/u);
    expect(body).toMatch(/\]\(\/van-mdf\/\)/u);
    expect(extraMaterialGuidance["van-mfc"]).not.toMatch(/^\|/mu);
  });

  it("answers the green-core identification question directly", () => {
    expect(materialAdditionalSections["mdf-chong-am"]).toMatch(/## Lõi xanh có đủ để xác định MDF thuộc loại chống ẩm nào không\?/u);
    expect(materialAdditionalSections["mdf-chong-am"]).toMatch(/Không\./u);
  });

  it("lets material guide content shrink around scrollable Markdown tables", () => {
    expect(fs.readFileSync("components/products/MaterialLanding.tsx", "utf8")).toMatch(/<div className="min-w-0">/u);
  });
});
