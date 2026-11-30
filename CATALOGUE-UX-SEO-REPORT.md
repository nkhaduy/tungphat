# Tùng Phát catalogue UX/UI, navigation & SEO refinement

Ngày lập: 01/12/2026
Trạng thái: Đã triển khai và xác minh trong worktree; chưa phát hành production.

## A. Implementation summary

- Header `Mã màu` là liên kết trực tiếp tới `/catalogue/`, không còn dropdown/chevron/hover menu; trạng thái active áp dụng cho hub, trang thương hiệu, danh mục và trang mã màu.
- Dropdown `Sản phẩm` dùng lại taxonomy và URL hiện có, hiển thị hai cột với surface trắng, viền/shadow nhẹ, hover/focus states, Escape, điều hướng bàn phím và giảm chuyển động theo tùy chọn hệ điều hành.
- Trang chi tiết mã màu có bố cục ảnh/thông tin hai cột trên desktop và xếp dọc trên mobile. H1 đầy đủ nằm cạnh logo thương hiệu; thuộc tính rỗng/trùng được loại khỏi giao diện. Nguồn và thông tin xác minh vẫn còn trong dữ liệu.
- Gallery chuyển sang ảnh chính nội tuyến, thumbnail chỉ xuất hiện khi có nhiều ảnh hợp lệ. Không còn modal, counter hoặc nút mở thư viện. Ảnh chính dùng `srcset` từ các biến thể CDN đã có, không dùng Next image optimizer.
- CTA chi tiết dùng nhãn `Liên hệ Zalo`, logo Zalo hiện có và URL liên hệ tập trung. Widget nổi được gắn ở public shell; widget tự nhường chỗ khi CTA chính hoặc footer ở trong viewport, có tooltip, focus state, reduced motion và khoảng cách an toàn ở mobile.
- Trang legacy `/ma-mau-melamine/ba-thanh/` được đồng bộ giao diện chi tiết mà vẫn giữ nội dung, breadcrumb và liên kết liên quan.

Component dùng lại: `SiteShell`, taxonomy sản phẩm, `SupplierBrandLogo`, `SupplierMediaGallery`, `TrackedLink`, `ZALO_URL` và cơ chế breadcrumb/schema hiện hành. Đã loại bỏ render của eyebrow, các trường Mã/Tên lặp, khối nguồn công khai, disclaimer, nút sao chép và gallery modal. Không xóa dữ liệu nguồn/provenance.

Các chức năng catalogue được giữ: dữ liệu mã màu, filter theo thương hiệu/bề mặt/nhóm vân/hiệu ứng, tìm kiếm, sorting, URL state, phân trang tĩnh, infinite scroll, trang thương hiệu, URL chi tiết, metadata, canonical, schema và sitemap.

### Tệp đã thay đổi

- Giao diện: `app/catalogue/[supplier]/[material]/[code]/page.tsx`, `app/ma-mau-melamine/ba-thanh/_views/code.tsx`, `app/globals.css`, `app/page.tsx`, `components/catalog/SupplierBrandLogo.tsx`, `components/catalog/SupplierMediaGallery.tsx`, `components/site/SiteHeader.tsx`, `components/site/SiteShell.tsx`.
- Thành phần mới: `components/site/FloatingZaloContact.tsx`, `lib/catalog/responsive-media.ts`.
- Audit/test: `lib/catalogue-quality.ts`, `scripts/audit-catalogue-quality.ts`, `scripts/catalog-suppliers/output-audit.ts`, `tests/catalogue-code-seo.test.ts`, `tests/catalogue-media-gallery.test.ts`, `tests/catalogue-quality.test.ts`, `tests/color-code-detail-route.test.ts`, `tests/public-hierarchy.test.ts`, `tests/site-header.test.ts`, `tests/supplier-output-audit.test.ts`, `tests/wave4-copy.test.ts`, `e2e/catalogue-navigation-refinement.spec.ts`.

## B. Visual evidence

Ảnh chụp trực tiếp từ trình duyệt Chromium trên static export, không phải mockup:

- [Header và dropdown Sản phẩm](reports/evidence/catalogue-refinement/after/header-and-dropdown.png)
- [Catalogue listing](reports/evidence/catalogue-refinement/after/catalogue-listing.png)
- [Chi tiết một ảnh](reports/evidence/catalogue-refinement/after/detail-single-image.png)
- [Chi tiết nhiều ảnh](reports/evidence/catalogue-refinement/after/detail-multi-image.png)
- [Chi tiết mobile 390px](reports/evidence/catalogue-refinement/after/detail-mobile.png)
- [Floating Zalo trên trang sản phẩm](reports/evidence/catalogue-refinement/after/floating-zalo.png)
- [Ảnh trước thay đổi](reports/evidence/catalogue-refinement/before/)

## C. SEO regression report

### Baseline đã quan sát trên production trước khi sửa

- Các URL `/`, `/catalogue/`, `/catalogue/thanh-thuy/`, `/catalogue/an-cuong/`, `/catalogue/page/2/` và một số trang chi tiết trả HTTP 200, self-canonical `https://gotungphat.com/...`, index/follow.
- Sitemap production trả HTTP 200 với 2.724 URL. `mdftungphat.com/catalogue/` chuyển hướng 301 sang `https://gotungphat.com/catalogue/`.
- Trang catalogue thương hiệu Ba Thanh timeout ở một lần kiểm tra baseline; trang chi tiết Ba Thanh đã trả 200 nhưng `noindex,follow`. Chưa xác minh được revision đang chạy trên production.

### Kết quả static export sau thay đổi

- 3.650 HTML; 2.724 URL indexable và 926 URL noindex.
- 0 canonical lỗi, title/description trùng, broken internal links, lỗi schema, orphan pages indexable, trang indexable mỏng hoặc lỗi sitemap.
- 2.930 trang catalogue được audit: title/description duy nhất, 2.621 indexable, 309 noindex; 0 JSON-LD lỗi, lệch thương hiệu hoặc orphan indexable.
- Catalogue quality audit: 2.680/2.680 đạt; kiểm tra link: 3.652 HTML, 298.405 internal links, 0 redirect/4xx/5xx target.
- Sitemap export có 2.724 URL self-canonical/indexable. Hệ thống link HTML duy trì đường đi crawl từ hub tới thương hiệu và trang con; audit orphan bằng 0.
- Routes, URL policy, hreflang, robots, metadata, breadcrumb và structured data được giữ; không thêm Product schema, giá, availability, review hay FAQ giả.

Kiểm tra output cũng xác nhận không có URL canonical/sitemap hoạt động trỏ sang `mdftungphat.com`. Tuy nhiên, CMS Cloudflare dry-run đang khai báo `NEXT_PUBLIC_SITE_URL=https://mdftungphat.com`; đây là lệch cấu hình môi trường có sẵn, cần xác minh riêng trước một lần phát hành CMS. Không có CMS upload trong tác vụ này.

## D. QA report

- `npm run verify`: hoàn tất thành công; gồm lint, typecheck, 753 frontend tests, supplier validation, 314 supplier tests, CMS lint/typecheck, 28 CMS integration tests, CMS OpenNext build + Wrangler `--dry-run`, static export, SEO/schema/media/Cloudflare Pages capacity/JS budget/link audits và `git diff --check`.
- Browser E2E: 6/6 đạt trên static export, gồm liên kết Mã màu, dropdown/keyboard, chi tiết một ảnh, thumbnail nhiều ảnh, widget public và nhường CTA trên mobile.
- Viewport 360, 390, 768, 1024, 1280, 1440, 1920px: không horizontal overflow. Mobile nav trỏ `/catalogue/`; reduced-motion trả animation `none`; lỗi console/pageerror trong browser checks: 0.
- Lighthouse 13.6 lab, trang chi tiết trên mobile emulation: Performance 98, Accessibility 100, Best Practices 100, SEO 100; LCP 2,1 giây, CLS 0, TBT 10ms. Đây là lab run cục bộ, không phải CrUX/field p75; INP thực địa chưa đo. Mục tiêu LCP 2,5 giây đạt trong phép đo lab này, không suy rộng sang production.
- Build phát cảnh báo asset PNG nguồn/legacy lớn (không nằm trong uploads); validation vẫn pass. Wrangler dry-run báo cảnh báo direct-eval từ bundle CMS hiện tại, không chặn build.

Bằng chứng máy đọc: [responsive-results.json](reports/evidence/catalogue-refinement/responsive-results.json), [Lighthouse JSON](reports/evidence/catalogue-refinement/lighthouse-mobile-detail.json).

## E. Git, release và rollback

- Branch: `codex/catalogue-navigation-ux-seo-refinement`.
- Worktree: `/Users/khaduy/.codex/worktrees/catalogue-navigation-ux-seo-refinement/tungphat`.
- Baseline branch: `origin/main`, SHA `b6a101f97d72a89bc7c48611717195e68880c027`; worktree được tạo sạch từ baseline. Workspace chính `/Users/khaduy/tungphat` có thay đổi người dùng và không bị sửa.
- Kết quả hiện được xác minh trong local worktree/static export. Không deploy, merge hoặc push.
- **Release bị BLOCKED**: chưa xác định được SHA hiện đang phục vụ `gotungphat.com`; do đó chưa chứng minh được production source baseline và chưa thể kiểm tra production sau thay đổi. Cần xác minh revision/deployment production và giải quyết lệch `NEXT_PUBLIC_SITE_URL` trong môi trường CMS trước khi release.
- Rollback local: revert commit của nhánh refinement; production rollback không áp dụng vì chưa có triển khai.
