import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import { FaqList } from "@/components/content/FaqList";
import { MarkdownContent } from "@/components/content/MarkdownContent";
import { ArticleHeader } from "@/components/editorial/ArticleHeader";
import { ArticleRelatedContent } from "@/components/editorial/ArticleRelatedContent";
import type { EditorialRelatedItem } from "@/lib/editorial/related-content";
import { ArticleTableOfContents } from "@/components/editorial/ArticleTableOfContents";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { extractMarkdownHeadings } from "@/lib/editorial/headings";
import { resolveEditorialMedia } from "@/lib/editorial/media";
import type { ContentEntry } from "@/lib/content";
import type { ArticleFrontmatter } from "@/lib/content-schema";
import { absoluteMediaUrl } from "@/lib/media";
import { SITE_URL, absolutePageUrl, breadcrumbSchema, schemaPageId, webPageSchema } from "@/lib/seo";
import { getArticleFeaturedCaption } from "@/lib/editorial/article-editorial";

const articleCtas: Record<string, { eyebrow: string; title: string; description: string; zaloLabel: string }> = {
  "chuan-bi-file-cnc": {
    eyebrow: "Gửi file CNC",
    title: "Đã có file cần báo giá?",
    description: "Gửi bản vẽ đang dùng để trao đổi đường gia công và báo giá theo vật liệu.",
    zaloLabel: "Gửi file qua Zalo",
  },
  "go-ghep-la-gi": {
    eyebrow: "Gửi quy cách gỗ",
    title: "Đang chọn gỗ ghép cho hạng mục?",
    description: "Gửi ảnh mẫu hoặc kích thước dự kiến để trao đổi thêm về loại gỗ và cách gia công.",
    zaloLabel: "Gửi quy cách qua Zalo",
  },
  "mdf-thuong-va-chong-am": {
    eyebrow: "Chọn cốt MDF",
    title: "Chưa biết chọn MDF thường hay chống ẩm?",
    description: "Cho biết vị trí sử dụng để Tùng Phát trao đổi dòng MDF phù hợp với hạng mục.",
    zaloLabel: "Gửi quy cách qua Zalo",
  },
};

export function ArticleLanding({ article, relatedItems = [], editorialMediaCaptions = false }: { article: ContentEntry<ArticleFrontmatter>; relatedItems?: EditorialRelatedItem[]; editorialMediaCaptions?: boolean }) {
  const articlePath = `/bai-viet/${article.slug}`;
  const articleHeadings = extractMarkdownHeadings(article.body);
  const articleUrl = absolutePageUrl(articlePath);
  const articleId = schemaPageId(articlePath, "article");
  const featuredCaption = editorialMediaCaptions ? getArticleFeaturedCaption(article.slug) : null;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": articleId,
    headline: article.title,
    description: article.excerpt,
    ...(article.featuredImage ? { image: absoluteMediaUrl(article.featuredImage, SITE_URL) } : {}),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: article.author, url: absolutePageUrl("/") },
    publisher: { "@id": schemaPageId("/", "organization") },
    mainEntityOfPage: articleUrl,
  };
  const pageSchema = webPageSchema({ path: articlePath, name: article.title, description: article.excerpt, primaryEntityId: articleId, datePublished: article.publishedAt, dateModified: article.updatedAt });
  const hasSidebar = articleHeadings.length > 0 || relatedItems.length > 0;
  const cta = articleCtas[article.slug] ?? {
    eyebrow: "Trao đổi về vật liệu",
    title: "Cần hỏi thêm về vật liệu hoặc gia công?",
    description: "Gửi loại vật liệu, quy cách, số lượng và hình ảnh hoặc file liên quan để trao đổi rõ việc cần làm.",
    zaloLabel: "Gửi yêu cầu qua Zalo",
  };
  const markdown = (body: string, headings = articleHeadings) => <MarkdownContent className="editorial-article-body" headings={headings}>{body}</MarkdownContent>;

  return (
    <>
      <JsonLd data={[pageSchema, breadcrumbSchema([{ name: "Trang chủ", path: "/" }, { name: "Bài viết", path: "/bai-viet" }, { name: article.title, path: articlePath }]), articleSchema]} />
      <SiteShell>
        <ContentEngagementTracker contentType="article" contentId={article.slug} contentTitle={article.title} contentCategory={article.category} />
        <article data-analytics-content>
          <ArticleHeader article={article} hasSidebar={hasSidebar} />
          <section className="editorial-reading-section">
            <div className={`container-shell editorial-layout${hasSidebar ? " editorial-layout--with-sidebar" : " editorial-layout--without-sidebar"}`}>
              {hasSidebar ? <aside className="editorial-sidebar" aria-label="Điều hướng bài viết">
                <ArticleTableOfContents headings={articleHeadings} />
                {relatedItems.length ? <div className="hidden lg:block"><ArticleRelatedContent items={relatedItems} /></div> : null}
              </aside> : null}
              <div id="article-content" className="editorial-content">
                {article.featuredImage ? <figure className="editorial-featured-figure">
                  <div className={`editorial-featured-media${article.featuredImage.includes("mdf-chong-am") ? " editorial-featured-media--square" : ""}`}>
                    <Image src={resolveEditorialMedia(article.featuredImage, "featured")} alt={article.featuredImageAlt} fill priority fetchPriority="high" sizes="(max-width: 1023px) 100vw, 48rem" className="object-cover" />
                  </div>
                  {featuredCaption ? <figcaption className="editorial-featured-caption">{featuredCaption.text}</figcaption> : null}
                </figure> : null}
                <div data-answer-block>
                  {markdown(article.body)}
                </div>
              </div>
            </div>
          </section>
          {relatedItems.length ? <div className="editorial-related-mobile container-shell lg:hidden"><ArticleRelatedContent items={relatedItems} /></div> : null}
        </article>
        <FaqList items={article.faq} />
        <ContactCTA eyebrow={cta.eyebrow} title={cta.title} description={cta.description} zaloLabel={cta.zaloLabel} />
      </SiteShell>
    </>
  );
}
