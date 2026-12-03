import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import { MarkdownContent } from "@/components/content/MarkdownContent";
import { JsonLd } from "@/components/JsonLd";
import { MaterialCard } from "@/components/products/MaterialCard";
import { MaterialPhotoCredit } from "@/components/products/MaterialPhotoCredit";
import { MaterialGallery } from "@/components/products/MaterialGallery";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { ContentHero } from "@/components/content/ContentHero";
import type { ContentEntry } from "@/lib/content";
import type { ProductFrontmatter } from "@/lib/content-schema";
import type { MaterialEditorial } from "@/lib/product-editorial";
import { resolveMaterialEditorialReferences } from "@/lib/material-editorial-references";
import { buildProductLandingSchema } from "@/lib/content-jsonld";
import { allMaterialCards, homeProductCards } from "@/lib/product-taxonomy";
import { absoluteMediaUrl } from "@/lib/media";
import { SITE_URL, breadcrumbSchema, schemaPageId, webPageSchema } from "@/lib/seo";
import imageIndex from "@/data/product-image-index.json";

const furtherReading: Record<string, readonly [string, string][]> = {
  "van-mdf": [["/van-hdf/", "Tìm hiểu riêng về ván HDF"]],
  "van-okal": [["/van-mfc/", "Tìm hiểu thêm về ván MFC"]],
  "van-plywood": [["/plywood-phu-melamine/", "Plywood phủ Melamine"]],
  "go-ghep-cao-su": [["/go-ghep-tram/", "Tìm hiểu gỗ ghép tràm"]],
  "melamine": [["/acrylic/", "Bề mặt Acrylic"], ["/pvc-film-pet/", "Màng PVC Film và PET"]],
};

export function MaterialLanding({ product, editorial }: { product: ContentEntry<ProductFrontmatter>; editorial: MaterialEditorial }) {
  const path = `/${product.slug}/`;
  const contactMaterialName = product.slug === "go-ghep" ? "gỗ ghép thanh" : product.materialType;
  const publishedReading = (furtherReading[product.slug] ?? []).filter(([href]) => allMaterialCards.some((card) => card.href === href));
  const related = editorial.related.flatMap((slug) => homeProductCards.filter((card) => card.href === `/${slug}/`));
  const references = resolveMaterialEditorialReferences(editorial.references).filter(({ url }) => !product.body.includes(`](${url})`));
  const indexedImage = imageIndex[product.slug as keyof typeof imageIndex]?.image;
  const showBodyGallery = Boolean(indexedImage && indexedImage !== product.featuredImage);
  const productSchema = product.status === "guide" ? null : buildProductLandingSchema(product);
  const pageSchema = {
    ...webPageSchema({ path, name: product.title, description: product.excerpt, type: productSchema ? "WebPage" : "CollectionPage", primaryEntityId: productSchema ? schemaPageId(path, "product") : undefined }),
    ...(product.featuredImage ? { image: absoluteMediaUrl(product.featuredImage, SITE_URL) } : {}),
    about: { "@type": "Thing", name: product.materialType },
  };
  return <>
    <JsonLd data={[pageSchema, breadcrumbSchema([{ name: "Trang chủ", path: "/" }, { name: "Sản phẩm", path: "/san-pham/" }, { name: product.title, path }]), ...(productSchema ? [productSchema] : [])]} />
    <SiteShell>
      <ContentEngagementTracker contentType="product" contentId={product.slug} contentTitle={product.title} contentCategory={product.category} />
      <ContentHero
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Sản phẩm", href: "/san-pham/" }, { label: product.title }]}
        title={product.title}
        image={product.featuredImage ? { src: product.featuredImage, alt: product.featuredImageAlt, ...(product.slug === "go-ghep" ? { caption: "Bề mặt ván gỗ ghép cao su" } : {}) } : undefined}
        publishedAt={product.sourcePath.startsWith("payload://") ? product.publishedAt : undefined}
      />
      <section data-analytics-content className="section-space bg-white"><div className="container-shell max-w-5xl">
        <div className="min-w-0 max-w-[76ch]"><p data-answer-block className="mb-8 text-lg leading-8 text-slate-700">{editorial.intro}</p>{showBodyGallery ? <div className="mb-10 max-w-[42rem]"><MaterialGallery key={product.slug} slug={product.slug} /><MaterialPhotoCredit slug={product.slug} /></div> : null}<MarkdownContent className="editorial-article-body">{product.body}</MarkdownContent>{publishedReading.length ? <nav aria-label="Tìm hiểu thêm" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">{publishedReading.map(([href, title]) => <Link key={href} href={href} className="text-sm font-bold text-forest-950 underline underline-offset-4">{title}</Link>)}</nav> : null}{editorial.catalogue ? <p className="mt-6 text-sm"><Link href={editorial.catalogue} className="font-bold text-forest-950 underline underline-offset-4">Mở catalogue mã màu</Link></p> : null}{references.length ? <section aria-labelledby="material-references-title" className="mt-10 border-t border-forest-900/10 pt-6"><h2 id="material-references-title" className="text-xl font-bold text-forest-950">Tài liệu tham khảo</h2><ul className="mt-4 grid gap-3 text-sm leading-6">{references.map(({ title, publisher, url }) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-900 underline underline-offset-4">{title}</a><span className="ml-2 text-slate-600">— {publisher}</span></li>)}</ul></section> : null}</div>
      </div></section>
      <section className="border-t border-forest-900/10 bg-[#f7f8f5] py-12 lg:py-16" aria-labelledby="related-materials-title"><div className="container-shell"><div className="flex flex-wrap items-center justify-between gap-4"><h2 id="related-materials-title" className="text-2xl font-extrabold text-forest-950 sm:text-3xl">Vật liệu liên quan</h2><Link href="/san-pham/" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest-950">Xem danh mục <ArrowRight size={17} aria-hidden="true" /></Link></div><div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">{related.map((card) => <MaterialCard key={card.id} card={card} />)}</div></div></section>
      <ContactCTA title={`Trao đổi về ${contactMaterialName}`} description="Tìm hiểu quy cách, bề mặt hoặc cách gia công cho hạng mục nội thất của bạn." />
    </SiteShell>
  </>;
}
