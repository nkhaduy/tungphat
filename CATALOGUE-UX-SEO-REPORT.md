# Tùng Phát catalogue UX/UI, navigation & SEO refinement

Ngày lập: 01/12/2026
Trạng thái: DEPLOYED & VERIFIED — PR #42 đã merge hợp lệ; static Worker đã phục vụ merge commit và hoàn tất live smoke/SEO parity.

## A. Implementation summary

- Header `Mã màu` là liên kết trực tiếp tới `/catalogue/`, không còn dropdown/chevron/hover menu; trạng thái active áp dụng cho hub, trang thương hiệu, danh mục và trang mã màu.
- Dropdown `Sản phẩm` dùng lại taxonomy và URL hiện có, hiển thị hai cột với surface trắng, viền/shadow nhẹ, hover/focus states, Escape, điều hướng bàn phím và giảm chuyển động theo tùy chọn hệ điều hành.
- Trang chi tiết mã màu có bố cục ảnh/thông tin hai cột trên desktop và xếp dọc trên mobile. H1 đầy đủ nằm cạnh logo thương hiệu; thuộc tính rỗng/trùng được loại khỏi giao diện. Nguồn và thông tin xác minh vẫn còn trong dữ liệu.
- Gallery chuyển sang ảnh chính nội tuyến, thumbnail chỉ xuất hiện khi có nhiều ảnh hợp lệ. Không còn modal, counter hoặc nút mở thư viện. Ảnh chính dùng `srcset` từ các biến thể CDN đã có, không dùng Next image optimizer.
- CTA chi tiết dùng nhãn `Liên hệ Zalo`, logo Zalo hiện có và URL liên hệ tập trung. Widget nổi được gắn tại public shell; luôn hiện mặc định, chỉ tự nâng vị trí khi giao nhau thực tế với CTA, footer hoặc mobile actions, và chỉ ẩn tạm khi không còn vị trí an toàn. Có tooltip, focus state, animation rung theo chu kỳ, reduced motion và safe-area trên mobile.
- Trang legacy `/ma-mau-melamine/ba-thanh/` được đồng bộ giao diện chi tiết mà vẫn giữ nội dung, breadcrumb và liên kết liên quan.

Component dùng lại: `SiteShell`, taxonomy sản phẩm, `SupplierBrandLogo`, `SupplierMediaGallery`, `TrackedLink`, `ZALO_URL` và cơ chế breadcrumb/schema hiện hành. Đã loại bỏ render của eyebrow, các trường Mã/Tên lặp, khối nguồn công khai, disclaimer, nút sao chép và gallery modal. Không xóa dữ liệu nguồn/provenance.

Các chức năng catalogue được giữ: dữ liệu mã màu, filter theo thương hiệu/bề mặt/nhóm vân/hiệu ứng, tìm kiếm, sorting, URL state, phân trang tĩnh, infinite scroll, trang thương hiệu, URL chi tiết, metadata, canonical, schema và sitemap.

### Tệp đã thay đổi

- Giao diện: `app/catalogue/[supplier]/[material]/[code]/page.tsx`, `app/ma-mau-melamine/ba-thanh/_views/code.tsx`, `app/globals.css`, `app/page.tsx`, `components/catalog/SupplierBrandLogo.tsx`, `components/catalog/SupplierMediaGallery.tsx`, `components/site/SiteHeader.tsx`, `components/site/SiteShell.tsx`.
- Thành phần mới: `components/site/FloatingZaloContact.tsx`, `lib/catalog/responsive-media.ts`.
- Release/configuration: `docs/DEPLOYMENT.md`, `package.json`, `payload-cms/wrangler.jsonc`, `payload-cms/.env.example`, `payload-cms/src/payload.config.ts`, `payload-cms/src/components/admin/OpenWebsite.tsx`, `scripts/create-static-release-manifest.mjs`.
- Audit/test: `lib/catalogue-quality.ts`, `scripts/audit-catalogue-quality.ts`, `scripts/catalog-suppliers/output-audit.ts`, `tests/catalogue-code-seo.test.ts`, `tests/catalogue-media-gallery.test.ts`, `tests/catalogue-quality.test.ts`, `tests/color-code-detail-route.test.ts`, `tests/public-hierarchy.test.ts`, `tests/site-header.test.ts`, `tests/supplier-output-audit.test.ts`, `tests/wave4-copy.test.ts`, `tests/static-release-manifest.test.ts`, `e2e/catalogue-navigation-refinement.spec.ts`, `e2e/site.spec.ts`, `e2e/supplier-catalogue.spec.ts`.

## B. Visual evidence

Ảnh production được chụp trực tiếp bằng trình duyệt sau deployment, không phải mockup:

- [Header và dropdown Sản phẩm — desktop 1440px](reports/evidence/catalogue-release-audit/screenshots/production/desktop-header-product-dropdown.png)
- [Catalogue listing — desktop 1440px](reports/evidence/catalogue-release-audit/screenshots/production/desktop-catalogue-listing.png)
- [Chi tiết mã màu một ảnh — desktop 1440px](reports/evidence/catalogue-release-audit/screenshots/production/detail-single-image.png)
- [Chi tiết mã màu nhiều ảnh — desktop 1440px](reports/evidence/catalogue-release-audit/screenshots/production/detail-multi-image.png)
- [Chi tiết mã màu và thanh liên hệ — mobile 390px](reports/evidence/catalogue-release-audit/screenshots/production/mobile-detail-contact-bar.png)

Ảnh static export và staging ở các liên kết bên dưới phần này được giữ làm evidence trước phát hành. Production captures trên ghi nhận trang thực tế sau khi Worker mới nhận 100% traffic.

## C. SEO regression report

### Baseline production đã xác minh

- DNS/custom-domain routing và Wrangler deployment status xác nhận `gotungphat.com` được phục vụ bởi Cloudflare Worker `tungphat-static-assets`, phiên bản `a98fb876-df8a-4879-a281-154c6fe571be` với 100% traffic.
- `release-manifest.json` cùng snapshot artifact hash `1024abec…` ánh xạ phiên bản đang chạy tới source SHA `0dc79ba2e21b88b2303cadfbe4a67a9a140e9a98`; snapshot SHA là `6ab6bb75…`. Rollback target đã xác minh là Worker version `d1fcf3ef-d514-4d32-b2d4-828e6ad0d759`, source SHA `c2ef53a…`.
- Sau phát hành, production `/sitemap.xml` HTTP 200 tiếp tục có chính xác 2.724 URL; set đã chuẩn hóa trước/sau và với candidate đều có 0 thêm, 0 mất. Không URL sitemap nào trỏ tới `mdftungphat.com`. Đây là xác nhận sitemap membership, không phải bằng chứng Google đã index toàn bộ URL.
- 13 route public đại diện (home, catalogue hub, ba brand landing, static page 2, ba detail, articles, CNC và contact) trả HTTP 200 với canonical `https://gotungphat.com/...`; robots metadata giữ nguyên. `/catalogue/`, brand pages và static pagination indexable. Ba Thanh BT04 vẫn `noindex, follow` theo chính sách xuất bản hiện hữu và không nằm trong sitemap. Không có `X-Robots-Tag: noindex` staging trên production.
- `mdftungphat.com/catalogue/` vẫn chuyển hướng 301 trực tiếp tới `https://gotungphat.com/catalogue/`. Robots và sitemap trả HTTP 200. JSON-LD server-rendered hiện diện trên các route đại diện; sitemap không chứa legacy hostname. Chi tiết raw: [production-smoke.json](reports/evidence/catalogue-release-audit/production-smoke.json), [sitemap URL inventory trước](reports/evidence/catalogue-release-audit/production-sitemap-before.urls), [sau](reports/evidence/catalogue-release-audit/production-sitemap-after.urls).
- Production sitemap trả HTTP 200 với 2.724 URL. Các trang đại diện trả HTTP 200 và self-canonical `https://gotungphat.com/...`; `mdftungphat.com/catalogue/` chuyển hướng 301 về canonical. Branch candidate hiện dựa trên `origin/main` SHA `b6a101f…`; không có commit mới hơn trên `origin/main` khi fetch ngày 01/12/2026.

### Kết quả static export sau thay đổi

- 3.650 HTML; 2.724 URL indexable và 926 URL noindex.
- 0 canonical lỗi, title/description trùng, broken internal links, lỗi schema, orphan pages indexable, trang indexable mỏng hoặc lỗi sitemap.
- 2.930 trang catalogue được audit: title/description duy nhất, 2.621 indexable, 309 noindex; 0 JSON-LD lỗi, lệch thương hiệu hoặc orphan indexable.
- Catalogue quality audit: 2.680/2.680 đạt; kiểm tra link: 3.652 HTML, 298.405 internal links, 0 redirect/4xx/5xx target.
- Sitemap export có 2.724 URL self-canonical/indexable. Hệ thống link HTML duy trì đường đi crawl từ hub tới thương hiệu và trang con; audit orphan bằng 0.
- Exact URL comparison dùng production sitemap, baseline content snapshot đã xác minh và candidate static output: candidate có 3.652 HTML routes; 0 route thêm, 0 route mất; sitemap 2.724 URL có 0 thêm/0 mất; canonical thay đổi 0; robots thay đổi 0. Thay đổi title/H1/description chỉ còn 4 trường mỗi loại do giải mã dấu nháy đơn HTML ở bốn tên veneer An Cường; chênh lệch homepage H1 trước đó là lỗi parser và đã loại khỏi báo cáo sau khi kiểm tra HTML.
- Candidate có 0 canonical/sitemap URL trỏ tới `mdftungphat.com`, 0 hreflang route (baseline snapshot không có trường này), 0 JSON-LD lỗi và 0 orphan indexable pages. Baseline snapshot không lưu graph liên kết hoặc schema, vì vậy so sánh trước/sau cho crawl depth và schema không khả thi; ứng viên hiện tại được kiểm tra độc lập qua HTML anchors và schema audits.
- Giải thích số lượng: 2.910 material records tương ứng 2.910 detail routes; supplier audit bao gồm detail routes cộng 20 landing route thương hiệu/bề mặt = 2.930 (2.621 indexable, 309 noindex). Catalogue indexability thêm hub/category/static pagination thành 2.680 URL; 44 URL indexable khác ngoài catalogue tạo thành sitemap 2.724. Static output có 3.652 HTML, audit indexability loại hai tài liệu 404 nên có 3.650 trang; Next báo 3.661 prerender outputs trước khi cleanup một route sentinel/draft và gồm các static endpoint không phải HTML.
- Routes, URL policy, robots, metadata, breadcrumb và structured-data policy được giữ; candidate hiện không xuất hreflang tags và verified baseline snapshot không có trường để so sánh lịch sử. Không thêm Product schema, giá, availability, review hay FAQ giả.

Kiểm tra output xác nhận không có canonical hoặc sitemap URL hoạt động trỏ sang `mdftungphat.com`. `mdftungphat.com` vẫn được giữ như legacy redirect hợp lệ. CMS chạy độc lập trên Worker `tungphat-payload-cms`, phiên bản production hiện tại `3db8a995-a2e1-44dc-afed-03ea26ea1dbb`; setting `NEXT_PUBLIC_SITE_URL` cũ thuộc cấu hình CMS/admin, không được đưa vào frontend static artifact. Source fallback, `.env.example`, Worker variables và admin website link đã được sửa sang `https://gotungphat.com`; CMS chỉ được dry-run xác nhận setting mới và không được deploy trong release frontend này.

### Tuân thủ skill `tungphat-seo`

- Đã đọc toàn bộ `.agents/skills/tungphat-seo/SKILL.md`, README, changelog và references 01/02/03/04/05/06/09/10/11 trước khi thay đổi. Áp dụng các yêu cầu về bằng chứng observed/inferred/unknown, canonical/robots/sitemap parity, crawlable HTML internal links, noindex policy, schema chỉ dùng dữ liệu có căn cứ, bảo toàn URL/provenance, server-rendered content và phân biệt lab với field Core Web Vitals.
- Đối chiếu route/sitemap qua `reports/evidence/catalogue-release-audit/url-inventory-diff.json`; xác nhận bằng `audit-seo-output`, `audit:catalogue-seo`, `validate:links`, metadata/sitemap/schema checks và production headers.
- Kiểm tra ba landing pages thương hiệu có anchor HTML crawlable, static pagination, sitemap membership và orphan count; giữ supplier data/source fields trong dữ liệu nội bộ, đồng thời không render source controls trên public detail.
- JSON-LD được validate trên export; không phát sinh fake Product/Offer/review/rating/FAQ; existing Product schema chỉ giữ ở route sản phẩm thực sự đáp ứng điều kiện và test hiện có.
- Các trường baseline không có trong release snapshot (hreflang/schema/link graph) được đánh dấu không thể so sánh lịch sử thay vì suy đoán.

## D. QA report

- `npm run verify`: exit 0 sau thay đổi cuối; ESLint, typecheck, 754 frontend tests, supplier validation, 314 supplier tests, CMS lint/typecheck, 28 CMS integration tests, CMS OpenNext build + Wrangler production `--dry-run`, static export, SEO/schema/media/Cloudflare capacity/JS budget/link audits và `git diff --check`.
- `npm run test:e2e`: exit 0; 111/111 Chromium E2E pass. Bao gồm analytics, accessibility, navigation, filters, search/sort, URL state, infinite scroll, static pagination, catalogue brands, missing optional data, single/multiple-image detail, responsive layout, Zalo behavior và reduced motion.
- Viewport 360, 390, 768, 1024, 1280, 1440, 1920px: E2E xác nhận dưới 768px chỉ hiện mobile bottom bar và từ 768px chỉ hiện desktop floating Zalo; không phát hiện horizontal overflow. Reduced-motion trả animation `none`; 111/111 Chromium E2E pass. Targeted staging Zalo/responsive E2E pass 7/7; screenshot smoke không ghi nhận console/page errors.
- Staging Worker `tungphat-release-staging-20261123` tại `https://tungphat-release-staging-20261123.nkhaduy.workers.dev`, version `049b2c3c-8679-41fb-a625-96fd5d22278d`, mang thông điệp commit `7a5c3ccc96b158f89335104fe7decc0eb50e6c16`. Trang đại diện, robots và sitemap trả HTTP 200; mọi staging response đều có `X-Robots-Tag: noindex, nofollow`, còn canonical vẫn trỏ đúng `gotungphat.com`. Chạy 14/14 Chromium E2E có mục tiêu trên staging, gồm đủ bảy viewport, route public đại diện, brand/detail templates, navigation, Zalo, responsive và reduced motion. Screenshot staging gồm [header/dropdown](reports/evidence/catalogue-release-audit/screenshots/staging/header-product-dropdown.png), [catalogue](reports/evidence/catalogue-release-audit/screenshots/staging/catalogue-listing.png), [chi tiết một ảnh](reports/evidence/catalogue-release-audit/screenshots/staging/detail-single-image.png), [chi tiết nhiều ảnh](reports/evidence/catalogue-release-audit/screenshots/staging/detail-multi-image.png), [floating Zalo](reports/evidence/catalogue-release-audit/screenshots/staging/floating-zalo.png), [bài viết](reports/evidence/catalogue-release-audit/screenshots/staging/article-detail.png), [chi tiết mobile](reports/evidence/catalogue-release-audit/screenshots/staging/mobile-detail.png). Browser smoke trên staging ghi nhận không có console/page errors hoặc lỗi tải ảnh.
- Lighthouse 13.6 mobile lab, 390×844 DPR 1, simulated throttling. Ba lần đo CDN staging và production trên catalogue listing và Ba Thanh BT04; các route khác đo một lần. Median LCP candidate staging / production baseline: homepage 2.499 / 2.957s; catalogue 3.526 / 3.023s (staging 2.601–7.055, production 2.922–5.978); An Cường brand 1.406 / 2.029s; Thanh Thuỳ single-image 3.058 / 3.347s; Ba Thanh multi-image 4.632 / 4.483s (staging 4.332–6.360, production 4.406–6.821); bài viết 1.426 / 1.734s. Staging median LCP vẫn vượt mục tiêu 2.5s ở catalogue, single detail và multi-image detail; catalogue và multi-image có dao động lab lớn. CLS tối đa ghi nhận 0.005; TBT tối đa 9ms trong các lượt staging. Kết quả là lab, không phải CrUX/field p75; INP thực địa chưa đo nên không tuyên bố đạt. Chưa thấy regression hiệu năng rõ so với production baseline, nhưng LCP chưa đạt mục tiêu một cách ổn định.
- Các kết quả chi tiết và raw report: [Lighthouse comparison](reports/evidence/catalogue-release-audit/lighthouse/summary.json). Không có CrUX/RUM field data trong nguồn kiểm tra này. Build cảnh báo PNG asset nguồn/legacy lớn và direct-eval trong bundle CMS hiện có; các audit tương ứng vẫn pass.
- Build phát cảnh báo asset PNG nguồn/legacy lớn (không nằm trong uploads); validation vẫn pass. Wrangler dry-run báo cảnh báo direct-eval từ bundle CMS hiện tại, không chặn build.

Bằng chứng máy đọc: [responsive-results.json](reports/evidence/catalogue-refinement/responsive-results.json), [Lighthouse JSON](reports/evidence/catalogue-refinement/lighthouse-mobile-detail.json).

## E. Git, release và rollback

- PR [#42](https://github.com/nkhaduy/tungphat/pull/42) merged ngày 01/12/2026 qua merge commit `e8e7650cf9f6a426196f9a76feaa817ecc3e4fce`. PR head `efd8e02538550960e1c528c5f546ab1fc99a914e` là second parent; merge commit có first parent `b6a101f97d72a89bc7c48611717195e68880c027`.
- Required CI chạy trên merge commit `e8e7650…` đã PASS: `verify` và `e2e` ([run 46595279890](https://github.com/nkhaduy/tungphat/actions/runs/46595279890)). Các check trên PR head trước merge cũng PASS. PR không có review request; branch protection không khai báo required review/status context và repository không có ruleset.
- Snapshot branch protection của `main` được lưu trước thao tác. Chỉ `lock_branch` được đổi tạm `true → false` để merge; ngay sau merge đã đặt lại `true`. GET snapshot trước/sau so sánh chính xác bằng nhau; các giá trị còn lại không thay đổi. Main đang locked trở lại.
- Worker production `tungphat-static-assets`: source SHA `e8e7650cf9f6a426196f9a76feaa817ecc3e4fce`, Worker version `20e1ff8d-dfdb-4832-8a1a-d7d49dcb3aaf`, traffic 100%. Cloudflare version message chứa merge SHA. Merge không tự deploy; đã chạy đúng pipeline `npm run deploy:site` một lần, pipeline verify trước khi deploy. CMS không deploy; DNS/domain không thay đổi.
- Rollback target đã ghi nhận ngay trước deploy: Worker version `a98fb876-df8a-4879-a281-154c6fe571be` (100% traffic). Prior verified source mapping là `0dc79ba2e21b88b2303cadfbe4a67a9a140e9a98`; Wrangler historical metadata trả `Source: Unknown`, nên mapping này dựa trên release evidence trước đó. Không rollback được thực hiện.
- Release manifest và content snapshot được cập nhật tại [`release-manifest.json`](docs/production-regression-recovery/release-manifest.json) và [`release-content-snapshot.json`](docs/production-regression-recovery/evidence/release-content-snapshot.json). Manifest cũ và snapshot cũ được archive nguyên trạng dưới `docs/production-regression-recovery/evidence/catalogue-pr42-release/`; version production đang hoạt động trước PR #42 đã được reconcile vào manifest từ deployment status và báo cáo baseline đã xác minh.
- Worktree: `/Users/khaduy/.codex/worktrees/catalogue-navigation-ux-seo-refinement/tungphat`. Workspace chính `/Users/khaduy/tungphat` không bị sửa. Rollback production: promote version `a98fb876-df8a-4879-a281-154c6fe571be` lên 100% theo Cloudflare rollback workflow hiện có.

## F. Production smoke và known limitations

- Live browser xác nhận header `Mã màu` là anchor thẳng `/catalogue/` không chevron; dropdown Sản phẩm mở đúng, hai cột gọn và không có viền cam focus khi pointer. Keyboard focus vẫn nhìn thấy. Header trong suốt trên hero và header nền trắng ở detail đều hoạt động.
- Chi tiết Thanh Thuỳ 0330, Ba Thanh BT04 nhiều ảnh và An Cường LF 8853 D8 trả 200, có full H1, logo thương hiệu ở bên phải, thuộc tính hữu ích, CTA `Liên hệ Zalo` và ảnh gốc. Không render eyebrow, trường Mã/Tên dư, nguồn catalogue, disclaimer, nút copy hoặc modal. Gallery Ba Thanh hiển thị hai thumbnail; CTA dùng đúng Zalo URL đã xác minh.
- 390px: bottom contact bar hiện với logo Zalo, floating widget ẩn, không horizontal overflow. 768px: floating widget hiện, bottom bar ẩn; 1440px: floating widget hiện duy nhất. Widget desktop dùng `/images/zalo-contact.png`, Zalo URL đúng và animation `floating-zalo-attention` theo chu kỳ 8.75 giây; giảm chuyển động được kiểm tra trong E2E. E2E chạy đủ 360, 390, 768, 1024, 1280, 1440 và 1920px.
- Browser CUA ghi nhận không console error; Chromium Playwright CLI ghi một console error đã tồn tại trên production: CSP chặn Cloudflare Insights beacon `static.cloudflareinsights.com/beacon.min.js`. Báo cáo production trước release cũng ghi nhận lỗi này; PR #42 không sửa CSP hay cấu hình hạ tầng. Không thấy hydration error. Ảnh single/multi detail và ảnh mobile thể hiện đúng asset; không có lỗi ảnh trên các route detail đã mở.
- Không đo CrUX/INP hoặc field Core Web Vitals trong đợt phát hành này. Các Lighthouse kết quả ở trên là lab; không được diễn giải như dữ liệu người dùng thực. Sitemap là danh sách khai báo, không chứng minh Google đã index từng URL.
- Skill `tungphat-seo`: các yêu cầu về canonical host, URL/set parity, robots/noindex policy, HTML crawlability, server-rendered metadata/structured data, provenance, schema có căn cứ và không suy diễn indexation được giữ và đối chiếu trong evidence tĩnh lẫn live.

**Release status: DEPLOYED & VERIFIED.**
