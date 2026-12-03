# Editorial Quality Correction Plan

## Goal

Correct the editorial quality of the existing public website, beginning with `/bai-viet/go-ghep-la-gi/`, while preserving current routes, search foundations, and production architecture. Do not create a new article wave or deploy CMS, D1, R2, supplier synchronization, or inventory changes.

## Research and evidence

- Review ACC Panel as the primary editorial benchmark and An Cường / Gỗ Minh Long as secondary communication references. Record structure, heading hierarchy, reading width, image rhythm, captions, and mobile behavior. Do not use competitor copy as Tùng Phát factual evidence.
- Capture current production desktop and mobile screenshots before changes. Inspect all current editorial routes, shared article layout, material pages, metadata, images, visible captions, and generated public content.
- Verify material and process claims against first-party Tùng Phát data, manufacturer documentation, standards, or primary technical sources. Remove claims that lack a suitable source.
- Search Google Images and follow each candidate to its original publisher. Only include real photography or authentic technical imagery with reuse rights verified. Store creator, source URL, license, source dimensions, and processing notes in the internal asset manifest; keep public captions short. No AI generation or AI editing.

## Implementation

- Rewrite the existing gỗ ghép thanh article in natural Vietnamese trade-editorial prose. Use clear topic-led H1/H2/H3 headings, explain construction and applications with substance, distinguish edge gluing from finger jointing without implying they are mutually exclusive, and retain the current slug/canonical.
- Review the current CNC and MDF articles plus Acrylic and other existing editorial/page templates. Remove repeated hedge language, empty section endings, unnecessary FAQ/CTA blocks, long technical image captions, and weak bespoke diagrams where real imagery can explain the topic better. Keep only content that is fact-checked and useful to a buyer.
- Refine the shared article layout and typography toward a calm corporate editorial reading experience on desktop and mobile, without changing global branding or unrelated site systems.
- Update `.agents/skills/tung-phat-writing/SKILL.md` and add a focused `.agents/skills/tungphat-seo/SKILL.md` if no SEO writing skill exists. State the benchmark hierarchy, natural heading rules, fact-safe depth, real-photo-only policy, clean captions, internal metadata handling, and that search optimization must not dictate awkward prose.

## Verification and release

- Review every revised page as a customer, then capture full-page desktop/mobile screenshots and compare with benchmark pages.
- Run the repository-required checks, including `npm run verify` and `npm run test:e2e`; audit canonical URLs, sitemap, robots, structured data, route coverage, internal links, images, redirects, catalogue pagination/material codes/search, contact/Zalo, CSP, and analytics for regression.
- Open a PR from `codex/editorial-quality-correction`; satisfy actual branch protection and checks without changing protection settings; merge through GitHub's normal workflow.
- Synchronize the deployment worktree to the exact merged main commit. Record the active Cloudflare Worker version as rollback target, deploy only the established static website Worker, and verify the published revision, 100% traffic allocation, live pages, redirects, images, SEO metadata, and browser console at production.
- Update release documentation with actual screenshot paths, asset provenance, checks, merge SHA, Worker version, traffic allocation, rollback target, live findings, and any remaining coverage gaps.

## Expected file areas

- `lib/editorial/article-editorial.ts`
- `lib/content-overhaul.ts`
- `components/content/ArticleLanding.tsx`
- `components/editorial/EditorialArticleCard.tsx`
- `components/editorial/EditorialImageCredit.tsx`
- `components/home/CncCarousel.tsx`
- `components/products/MaterialLanding.tsx`
- `app/globals.css`
- `public/images/editorial/` and internal editorial asset manifest
- `.agents/skills/tung-phat-writing/SKILL.md`
- `.agents/skills/tungphat-seo/SKILL.md`
- `docs/seo/editorial-content-visual-overhaul/`
- `docs/superpowers/plans/2026-12-02-editorial-quality-correction.md`
