import { describe, expect, it } from "vitest";
import { materialBodyOverrides, materialAdditionalSections } from "@/lib/content-overhaul";
import { extraMaterialGuidance } from "@/lib/material-wave2";
import fs from "node:fs";

describe("mapped material editorial copy", () => {
  it("defines MDF in prose and compares the substrate separately from the Melamine surface", () => {
    const body = materialBodyOverrides["van-mdf"];
    expect(body).toMatch(/MDF là tấm ván được ép từ sợi gỗ và chất kết dính/u);
    expect(body).toMatch(/## MDF là gì\?/u);
    expect(body).toMatch(/## MDF phủ Melamine và MFC khác nhau ở phần cốt/u);
    expect(body).toMatch(/\| Cốt ván \| Sợi gỗ ép thành tấm MDF \| Hạt dăm gỗ ép thành tấm \|/u);
    expect(body).toMatch(/\| Bề mặt \| Lớp Melamine trang trí \| Lớp Melamine trang trí \|/u);
  });

  it("directly defines MFC on the mapped Okal page and links to the MDF comparison", () => {
    const body = extraMaterialGuidance["van-okal"];
    expect(body).toMatch(/MFC là tên thường dùng cho ván dăm phủ Melamine/u);
    expect(body).toMatch(/\]\(\/van-mdf\/\)/u);
    expect(extraMaterialGuidance["van-mfc"]).not.toMatch(/^\|/mu);
  });

  it("explains green-core identification in a topic-led section", () => {
    const body = materialBodyOverrides["mdf-chong-am"];
    expect(body).toMatch(/## Lõi xanh và nhãn sản phẩm/u);
    expect(body).toMatch(/Màu sắc giúp phân biệt nhanh trên mẫu/u);
    expect(body).toMatch(/MEDITE MR.*MDF\.H/u);
    expect(body).not.toMatch(/## Lõi xanh có đủ để xác định MDF thuộc loại chống ẩm nào không\?/u);
    expect(materialAdditionalSections["mdf-chong-am"]).not.toMatch(/## Lõi xanh có đủ để xác định MDF thuộc loại chống ẩm nào không\?/u);
  });

  it("lets material guide content shrink around scrollable Markdown tables", () => {
    expect(fs.readFileSync("components/products/MaterialLanding.tsx", "utf8")).toMatch(/className="min-w-0 max-w-\[76ch\]"/u);
    expect(fs.readFileSync("components/content/MarkdownContent.tsx", "utf8")).toContain('className="editorial-table-scroll"');
  });
});
