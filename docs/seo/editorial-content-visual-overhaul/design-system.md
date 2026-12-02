# Editorial design system

## Direction

Keep the existing Tùng Phát corporate palette and site header/footer. Treat article pages as a reading experience: clear title and summary, restrained metadata, a centered text column, meaningful diagrams, quietly styled captions, and related content after the main text on mobile. Do not turn the article into a dashboard or imitate An Cường's identity.

## Components and behavior

- Existing `ArticleLanding` remains the shared server-rendered article view; `EditorialArticleCard` serves the listing and homepage.
- Breadcrumb, H1, excerpt and publication metadata remain in the article header. No extra badges or repetitive CTA blocks were added.
- TOC behavior remains conditional on article headings. Desktop keeps its sticky contents column; mobile retains the disclosure and puts related links after the body.
- Markdown figures use their explanatory alt text and caption. Licensed photo credits link to both the source page and license. Original SVG diagrams are maintained with WebP delivery derivatives.
- Comparison tables use the existing scroll wrapper, avoiding page-wide horizontal overflow on narrow screens.
- Listing cards use the CMS/editorial title and description with the new credited thumbnail. Related products and the contact flow remain unchanged.

## Typography and spacing

Use the repository's existing Vietnamese-capable font stack and tokens; no font dependency was introduced. Keep article text at the established body size and line-height, and use the existing responsive reading-column width rather than forcing a new site-wide width. Hierarchy comes from the established heading scale, weight and spacing. Captions use a quiet neutral color and readable size; links preserve visible contrast and focus behavior.

## Asset conventions

Prefer responsive WebP for display and keep authored SVG source files alongside it. Every sourced photograph needs an adjacent visible author/source/license credit. Captions must say when an image is illustrative and must not imply that it depicts Tùng Phát equipment, stock or product batches. The acrylic diagram states that substrate and edge details vary by product.
