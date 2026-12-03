import { describe, expect, it } from "vitest";
import { mergeProductEditorial } from "@/lib/product-editorial";

describe("material editorial fallback headings", () => {
  it("uses product-specific topic headings for boards and finishing materials", () => {
    const products = mergeProductEditorial([]);
    const hdf = products.find((product) => product.slug === "van-hdf");
    const edgeBanding = products.find((product) => product.slug === "chi-nep-nhua");

    expect(hdf?.body).toContain("## Đặc điểm của Ván HDF");
    expect(hdf?.body).not.toContain("## Đặc điểm cấu tạo của Ván HDF");
    expect(edgeBanding?.body).toContain("## Vật liệu và màu sắc chỉ dán cạnh");
    expect(edgeBanding?.body).toContain("## Ứng dụng của chỉ dán cạnh");
  });
});
