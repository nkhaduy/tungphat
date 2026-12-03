import { describe, expect, it } from "vitest";
import { mergeProductEditorial } from "@/lib/product-editorial";

describe("material editorial fallback headings", () => {
  it("uses product-specific topic headings for boards and finishing materials", () => {
    const products = mergeProductEditorial([]);
    const hdf = products.find((product) => product.slug === "van-hdf");
    const edgeBanding = products.find((product) => product.slug === "chi-nep-nhua");

    expect(hdf?.body).toContain("## Ván HDF và các dạng hoàn thiện");
    expect(hdf?.body).not.toContain("## Đặc điểm của Ván HDF");
    expect(edgeBanding?.body).toContain("## Chỉ cạnh và phần lõi tấm ván");
    expect(edgeBanding?.body).toContain("## Chỉ dán cạnh bàn, kệ và cánh tủ");
  });
});
