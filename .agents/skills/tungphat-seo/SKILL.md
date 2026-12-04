---
name: tungphat-seo
description: Use when planning, auditing, or implementing Tùng Phát search optimization, including metadata, canonicals, structured data, internal links, sitemaps, robots, redirects, and SEO regression checks; pair with tung-phat-writing for public Vietnamese copy.
---

# Tùng Phát SEO

## Editorial reference

For public Vietnamese copy, ACC Panel is the primary editorial benchmark; An Cường and Gỗ Minh Long are secondary references. Việc Làm 24h is an additional cross-industry reference for long-form pacing, images, examples, and reader flow. Follow useful trade-publication patterns for natural leads, readable prose, clear topic headings, image placement, concise captions, and restrained presentation. Never copy wording or use another publisher's claims as evidence for Tùng Phát products, stock, prices, technical specifications, service capability, or business facts. SEO clarifies search intent and preserves discoverability; it does not require answer-first headings, repeated summaries, disclaimer-heavy paragraphs, forced internal links, FAQs, or CTAs.

Use search optimization to make useful Tùng Phát pages understandable and discoverable. Search requirements support the editorial work; they do not dictate awkward wording, shallow sections, redundant FAQs, or a keyword template.

## Editorial and factual authority

- Pair with `.agents/skills/tung-phat-writing/SKILL.md` whenever changing public Vietnamese copy.
- Primary editorial benchmark: ACC Panel's article about gỗ ghép thanh, https://accpanel.vn/go-ghep-thanh-la-gi-uu-nhuoc-diem-phan-loai-va-ung-dung-tai-da-nang/.
- Secondary editorial benchmarks: An Cường, https://ancuong.com/kien-thuc/vat-lieu/go-ghep-thanh.html, and Gỗ Minh Long, https://gominhlong.com/gia-go-ghep/.
- Cross-industry long-form reference: Việc Làm 24h, beginning with https://vieclam24h.vn/nghe-nghiep/la-ban-su-nghiep/giam-luong-la-gi. Use it to study prose depth, examples, image rhythm, and long-article navigation; do not infer search rankings or transfer legal/employment facts into Tùng Phát content.
- For measured editorial observations and the five-page Việc Làm 24h sample, use `.agents/skills/tung-phat-writing/references/long-form-editorial-depth.md`.
- Study communication patterns only. Do not copy wording, images, structure wholesale, or use competitor claims as evidence for Tùng Phát products, stock, prices, technical specifications, service capability, or business facts.
- Follow the repository/source hierarchy for Tùng Phát facts. If evidence does not support a specific claim, remove it or state a narrower verified fact; do not pad the page with disclaimers.

## Search intent and page structure

1. Read the existing page, its route, source data, canonical, and current search intent before editing.
2. Classify the intent: material education/comparison, product and catalogue discovery, price, local supplier, or service/job preparation.
3. Keep one clear H1. Write H2/H3 as natural topic labels with real explanation below. A question heading is acceptable when natural, but answer-first headings are not a requirement.
4. Cover the distinctions and applications a reader needs. Do not repeat the lead, duplicate adjacent page content, add sections solely to increase word count, or force a common outline across all material pages.
5. Use a comparison table only when it makes differences easier to read. Do not append a generic disclaimer to it.
6. Add internal links only where they help the reader move to a relevant product, catalogue, service, or deeper explanation. Use descriptive anchors and avoid repeated exact-match phrases.
7. Add FAQ only for distinct questions left unanswered in the body. Add a CTA only where it matches the page intent; do not repeat it within sections.

## Metadata

- Write a readable title and description for the actual page intent. Use one primary subject, not a chain of keywords or locations.
- A title may include a useful modifier such as construction, comparison, or application. Brand suffixes are optional when they fit.
- The description should tell a reader what the page explains or helps them do. Avoid unsupported superlatives and empty promises.
- Keep metadata consistent with visible copy and structured data. Do not claim specifications, availability, prices, or service capabilities not verified in Tùng Phát sources.
- Write descriptive image alt text for the visible subject and purpose. Alt text is not a place to repeat SEO keywords or add credits; captions and rights records are separate.

## Preserve search architecture

When improving copy or visuals, preserve existing public routes and the SEO foundation unless the task explicitly calls for a technical SEO change:

- canonical URLs and the `gotungphat.com` domain migration;
- sitemap inclusion, robots directives, and indexed route coverage;
- HTTP/HTTPS and legacy-domain redirects;
- article, product, catalogue pagination, material-code, and search routes;
- valid Article, Product, BreadcrumbList, and other existing structured data;
- analytics, CSP, Zalo, and contact behavior.

Never rename a live slug as a copy edit. If a URL must change under an explicitly authorized scope, add and verify a permanent redirect from every old URL. Do not remove indexed content or change robots rules merely to simplify implementation.

## Image search and rights

- Search Google Images and relevant local/international manufacturer and supplier sites when real imagery would materially improve the page. Google Images is a discovery tool, not evidence of a license.
- Open the original source page, inspect the actual image, confirm what is shown, and record rights for commercial use before adding it.
- Never use AI tools to generate, extend, replace, retouch, or alter image content. Do not substitute home-drawn SVG/CSS pseudo-diagrams for real material photography. Prefer prose when no accurate, permitted photo or sourced technical illustration is available.
- Use captions for the visible subject only, usually a short phrase. Store source, creator, license or permission basis, local path, transformations, and use locations in the internal asset manifest. Do not show internal asset-processing notes to visitors.

## Verification

Before reporting success on an SEO change:

- For editorial work, review the rendered article on desktop and mobile. Check that each section explains a useful distinction, photographs sit beside the relevant discussion, captions stay concise, and the reading layout remains comfortable. Word count and photo count are not quality targets; record genuine coverage or sourcing gaps instead of filling them with generic copy or unrelated images.
- inspect generated metadata and canonicals on the final route;
- confirm existing route and sitemap behavior is intact;
- check robots directives and structured data for the affected page;
- run the repository's required verification and SEO regression checks;
- inspect the live route after authorized production deployment.

For Tùng Phát production work, verify the public site specified by repository instructions and report only checks that actually ran.
