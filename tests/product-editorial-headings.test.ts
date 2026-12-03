import { describe, expect, it } from "vitest";
import type { ContentEntry } from "@/lib/content";
import type { ProductFrontmatter } from "@/lib/content-schema";
import { mergeProductEditorial } from "@/lib/product-editorial";
import { allMaterialCards } from "@/lib/product-taxonomy";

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

  it("requires explicit section headings for every existing material page", () => {
    const cmsProducts = allMaterialCards.map((card) => ({
      slug: card.href.replace(/^\//u, "").replace(/\/$/u, ""),
      title: card.title,
    } as unknown as ContentEntry<ProductFrontmatter>));

    const products = mergeProductEditorial(cmsProducts);

    expect(products).toHaveLength(allMaterialCards.length);
    for (const product of products) {
      expect(product.body, product.slug).toMatch(/^## .+\n\n/u);
    }
  });

  it("uses the reviewed static editorial on the solid wood panel landing page", () => {
    const cmsProduct = {
      slug: "go-ghep",
      title: "Gỗ ghép",
      status: "guide",
      featuredImage: "/uploads/old-wood-panels.webp",
      featuredImageAlt: "Ảnh gỗ ghép",
      faq: [{ question: "Câu hỏi cũ", answer: "Câu trả lời cũ" }],
      body: "## Nội dung CMS cũ\n\nĐoạn cũ.",
      sourcePath: "payload://products/go-ghep",
    } as unknown as ContentEntry<ProductFrontmatter>;

    const product = mergeProductEditorial([cmsProduct]).find(({ slug }) => slug === "go-ghep");

    expect(product).toMatchObject({
      title: "Gỗ ghép thanh tại Thủ Đức",
      featuredImage: "/sanpham-media/go-ghep-cao-su.webp",
      featuredImageAlt: "Tấm gỗ ghép cao su với các thanh gỗ và đường ghép cạnh",
      faq: [],
    });
    expect(product?.body).toContain("## Cấu tạo của gỗ ghép thanh");
    expect(product?.body).toContain("## Ứng dụng của gỗ ghép trong nội thất");
    expect(product?.body).not.toContain("Nội dung CMS cũ");
  });
});
