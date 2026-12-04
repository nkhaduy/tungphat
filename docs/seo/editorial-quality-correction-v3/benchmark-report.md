# Báo cáo benchmark và biên tập – V3

Ngày đo: 2026-12-04. Số từ là số từ hiển thị trong phần thân bài, gần đúng theo phép tách từ bằng khoảng trắng; không tính header, footer, quảng cáo, mục lục, bài liên quan hoặc CTA ngoài bài. Số hình trong bảng là ảnh nằm trong thân bài, không tính ảnh mở đầu. Chỉ số V3 được đo trên bản build ứng viên ở desktop; ảnh mở đầu được giữ riêng trong trang. Đây là dữ liệu so sánh biên tập, không phải chỉ tiêu xếp hạng tìm kiếm.

## Tùng Phát: trước và sau

| Bài viết | Trước: từ; H2/H3; ảnh thân bài | Bản ứng viên: từ; H2/H3; ảnh thân bài | Khoảng cách ảnh thân bài | Thay đổi nội dung chính |
|---|---|---|---|---|
| [Gỗ ghép thanh](/bai-viet/go-ghep-la-gi/) | 1.820; 11/6; 2 | 2.874; 14/8; 6 | Trung bình 387 từ; các khoảng 107, 309, 287, 252 và 979 từ | Bổ sung cấu tạo, nguyên liệu, quy trình, phân biệt ghép cạnh với finger joint, phân hạng bề mặt, ba nhóm gỗ, ưu/nhược điểm, quy cách có nguồn, ứng dụng, so sánh MDF/plywood và hoàn thiện/bảo quản. |
| [Chuẩn bị file CNC](/bai-viet/chuan-bi-file-cnc/) | 761; 6/1; 0 | 1.933; 10/1; 2 | 235 từ giữa hai ảnh; ảnh thân bài đầu tiên ở khoảng từ thứ 816 | Mở rộng CAD/CAM, vật liệu và kích thước, đơn vị/tỷ lệ/gốc tọa độ, lỗ/rãnh/đường bao, đường kính dao và góc trong, nesting/chiều vân, mô phỏng, định dạng tệp, phiên bản và lỗi thường gặp. |
| [MDF thường và MDF chống ẩm](/bai-viet/mdf-thuong-va-chong-am/) | 653; 5/1; 1 | 1.653; 9/0; 2 | 235 từ giữa hai ảnh; ảnh thân bài đầu tiên ở khoảng từ thứ 79 | Bổ sung cấu tạo sợi và sản xuất, cách đọc cấp MDF.H, khác biệt cốt với lớp phủ, phạm vi sử dụng trong nhà, giới hạn khi gặp nước, hoàn thiện cạnh và so sánh với các nhóm ván liên quan. |

Ảnh mở đầu cộng với ảnh thân bài tạo tổng tương ứng 7 ảnh cho bài gỗ ghép, 3 cho CNC và 3 cho MDF. Bản ứng viên chụp toàn trang desktop/mobile và số liệu chi tiết nằm trong [`after-local-metrics.json`](evidence/after-local/after-local-metrics.json). Ảnh trước là production tại thời điểm audit trong [`evidence/before`](evidence/before/); ảnh sau là production sau phát hành trong [`evidence/after`](evidence/after/). Ảnh live được chụp sau khi cuộn qua trang để ảnh lazy-load xuất hiện.

### Số đo trên production sau phát hành

Các số dưới đây lấy từ DOM đang phục vụ tại `gotungphat.com`, không phải build local. Mỗi số ảnh tính cả ảnh mở đầu; mọi ảnh trong ba bài đều được cuộn tới và decode thành công.

| Bài viết | Từ hiển thị | H1 | H2/H3 | Ảnh production | Ghi chú hình ảnh |
|---|---:|---:|---:|---:|---|
| Gỗ ghép thanh | 2.881 | 1 | 14/8 | 7; 6 ảnh thân bài | Còn một khoảng 979 từ giữa hai ảnh thân bài. |
| Chuẩn bị file CNC | 1.940 | 1 | 10/1 | 3; 2 ảnh thân bài | Ảnh thân bài đầu xuất hiện sau phần mở đầu dài; cuối bài chưa có ảnh xen kẽ. |
| MDF thường và MDF chống ẩm | 1.660 | 1 | 9/0 | 3; 2 ảnh thân bài | Hai ảnh thân bài tập trung về phần đầu; thiếu ảnh xác minh đúng MDF.H trong sản xuất/sử dụng. |

So với mẫu đã quan sát, gỗ ghép production hiện dài hơn số đo xấp xỉ 2.400–2.500 từ của ACC Panel và 2.465 từ của An Cường; số ảnh trong bài là sáu, so với năm và tám ảnh. Bố cục live có cột đọc đơn, mục lục gọn, ảnh lớn đặt xen kẽ, caption ngắn và khoảng cách rõ giữa heading với văn xuôi. Những điểm này cải thiện rõ so với ảnh production trước đó. Khoảng cách ảnh dài 979 từ vẫn kém nhịp ảnh trung bình khoảng 220 từ ở bài Việc Làm 24h được đo, và hai bài CNC/MDF chưa có mật độ ảnh hoặc độ dài tương đương các long-form benchmark. Đây là giới hạn thực tế, không dùng số từ hay ảnh để thay cho đánh giá chất lượng.

Full-page screenshot desktop/mobile sau deploy nằm trong [`evidence/after`](evidence/after/); số route, redirect, sitemap, image decode, canonical, structured data và traffic allocation được ghi trong [`production-verification.json`](evidence/after/production-verification.json) cùng [`sitemap-audit.json`](evidence/after/sitemap-audit.json).

| Trang | Production trước | Production sau |
|---|---|---|
| Homepage | [desktop](evidence/before/homepage-desktop.png), [mobile](evidence/before/homepage-mobile.png) | [desktop](evidence/after/homepage-desktop.png), [mobile](evidence/after/homepage-mobile.png) |
| Danh sách bài viết | — | [desktop](evidence/after/article-listing-desktop.png), [mobile](evidence/after/article-listing-mobile.png) |
| Gỗ ghép thanh | [desktop](evidence/before/go-ghep-desktop.png), [mobile](evidence/before/go-ghep-mobile.png) | [desktop](evidence/after/go-ghep-desktop.png), [mobile](evidence/after/go-ghep-mobile.png) |
| Chuẩn bị file CNC | [desktop](evidence/before/cnc-file-desktop.png), [mobile](evidence/before/cnc-file-mobile.png) | [desktop](evidence/after/cnc-file-desktop.png), [mobile](evidence/after/cnc-file-mobile.png) |
| MDF thường/chống ẩm | [desktop](evidence/before/mdf-desktop.png), [mobile](evidence/before/mdf-mobile.png) | [desktop](evidence/after/mdf-desktop.png), [mobile](evidence/after/mdf-mobile.png) |

## Benchmark biên tập đã quan sát

Các trang dưới đây được mở và đọc trong trình duyệt trên desktop lẫn mobile. Số từ và cấu trúc là xấp xỉ, phụ thuộc cách tách article body khỏi những khối điều hướng. Đây là quan sát về cách triển khai nội dung và trải nghiệm đọc, không phải tuyên bố thứ hạng SEO.

| Benchmark | Quan sát về bài viết |
|---|---|
| [ACC Panel – Gỗ ghép thanh](https://accpanel.vn/go-ghep-thanh-la-gi-uu-nhuoc-diem-phan-loai-va-ung-dung-tai-da-nang/) | Khoảng 2.400–2.500 từ, năm H2 và năm H3 chính, năm ảnh liên quan cùng mục lục 13 mục. Dùng làm tham chiếu chính cho kiến thức ngành gỗ, heading và cách triển khai từng chủ đề. |
| [An Cường – Gỗ ghép thanh](https://ancuong.com/kien-thuc/vat-lieu/go-ghep-thanh.html) | Khoảng 2.465 từ, tám H2 và tám ảnh. Tham khảo cách trình bày kiến thức vật liệu và hình ảnh doanh nghiệp; thông số vẫn cần nguồn riêng. |
| [Gỗ Minh Long – Giá gỗ ghép](https://gominhlong.com/gia-go-ghep/) | Khoảng 1.600–1.700 từ, xấp xỉ sáu H2/bảy H3 và 13 ảnh. Hữu ích cho trình tự thương mại, ví dụ sản phẩm và cách đặt ảnh; giá/quy cách là dữ liệu riêng của nhà cung cấp. |
| [Việc Làm 24h – Giảm lương là gì?](https://vieclam24h.vn/nghe-nghiep/la-ban-su-nghiep/giam-luong-la-gi) | Khoảng 1.831 từ, sáu H2, sáu ảnh trong bài; trung bình khoảng 220 từ giữa ảnh. Có mục lục ngắn, đoạn tương đối gọn và caption giản dị. |
| [Việc Làm 24h – Cách tính lương ngày lễ](https://vieclam24h.vn/nghe-nghiep/la-ban-su-nghiep/cach-tinh-luong-ngay-le-cho-nguoi-lao-dong) | Khoảng 4.132 từ, tám H2, 15 H3 và tám ảnh; khoảng 459 từ giữa ảnh. Các phân mục được dùng khi chủ đề cần nhiều trường hợp. |
| [Việc Làm 24h – Các hình thức trả lương](https://vieclam24h.vn/nghe-nghiep/la-ban-su-nghiep/cac-hinh-thuc-tra-luong) | Khoảng 2.966 từ, bốn H2, tám H3 và bảy ảnh; khoảng 375 từ giữa ảnh. Dành dung lượng cho từng hình thức riêng, dùng danh sách khi có ích cho việc tra cứu. |
| [Việc Làm 24h – 5 nguyên tắc vàng để thỏa thuận mức lương](https://vieclam24h.vn/nghe-nghiep/la-ban-su-nghiep/5-nguyen-tac-vang-de-thoa-thuan-muc-luong-voi-nha-tuyen-dung) | Khoảng 1.065 từ, một H2, năm H3 và ba ảnh; đoạn dài hơn các bài còn lại. Dùng để quan sát chuyển tiếp tự nhiên, không dùng làm mục tiêu độ sâu. |
| [Việc Làm 24h – Lương khoán là gì?](https://vieclam24h.vn/nghe-nghiep/la-ban-su-nghiep/luong-khoan-la-gi) | Khoảng 2.714 từ, sáu H2, tám H3 và sáu ảnh; khoảng cách ảnh biến thiên. Có ví dụ, liên kết nội bộ và mục lục. |

Phép đo theo từng benchmark và hướng dẫn chuyển thành tiêu chuẩn nội bộ được lưu tại [long-form-editorial-depth.md](../../../.agents/skills/tung-phat-writing/references/long-form-editorial-depth.md). Ảnh trình duyệt desktop/mobile nằm trong [`evidence/benchmarks`](evidence/benchmarks/).

## Độ sâu và trải nghiệm đọc của bản ứng viên

- Bản gỗ ghép hiện có 66 đoạn văn, trung bình 38,8 từ/đoạn (trung vị 40,5); CNC có 46 đoạn (trung bình 37,8; trung vị 35,5); MDF có 35 đoạn (trung bình 40,7; trung vị 43). Văn xuôi là chính; bảng được giữ cho chỗ so sánh cấu tạo/định dạng.
- Chiều rộng cột đọc desktop đo được 820 px; body text 17,28 px, line-height 31,1 px. Trên mobile, cột đọc 366 px; body text 17 px, line-height 30,6 px. Mục lục chuyển sang dạng mở/đóng; bảng giữ vùng cuộn ngang và cue trên mobile.
- Bài gỗ hiện có một khoảng 979 từ giữa hai ảnh thân bài. CNC có khoảng mở đầu dài tới ảnh thân bài đầu tiên và đoạn cuối bài chưa có ảnh xen kẽ; MDF tập trung ảnh ở phần đầu. Các hình hiện có không được lặp để làm đầy trang. Đây là các khoảng trống ảnh còn lại, không được coi là đã đạt nhịp ảnh mong muốn.
- Các heading dạng câu trả lời cứng, câu tổng kết lặp, caveat chung và caption chứa quy trình xử lý tệp đã được gỡ hoặc viết lại. Nội dung không thêm FAQ chỉ để tăng độ dài.

## Nguồn và giới hạn ảnh

Không dùng công cụ tạo ảnh AI và không tạo sơ đồ SVG/CSS thay ảnh chụp. Bảy ảnh mới được thêm vào ba bài: năm ảnh Pexels về gia công CNC, gỗ xẻ, dây chuyền gỗ, bề mặt gỗ và mặt bàn; hai ảnh Wikimedia Commons có ghi công riêng theo CC BY-SA. Ngoài ra, bài dùng ảnh sản phẩm do Tùng Phát cung cấp hoặc được xác nhận có quyền thương mại. Nguồn, tác giả, giấy phép, kích thước và xử lý được ghi trong [image-asset-manifest.csv](image-asset-manifest.csv). Pexels áp dụng giấy phép miễn phí thương mại không bắt buộc ghi công hiển thị; ảnh CC BY-SA có liên kết tác giả/nguồn/giấy phép và ghi rõ đã chỉnh sửa ngay cạnh hình.

Chưa tìm được ảnh có quyền sử dụng đã xác minh và đủ tính đặc thù cho từng mẫu gỗ tràm/thông, các cấp bề mặt ghép, MDF.H trong sản xuất cụ thể và ví dụ bản vẽ CAD/CAM. Các ảnh hiện có chỉ được caption theo điều thực sự nhìn thấy; không đại diện ảnh xưởng Tùng Phát hay lô hàng đang bán. Cần bổ sung ảnh được nhà cung cấp cho phép hoặc tự chụp khi có tài sản phù hợp.

## Nguồn kỹ thuật đã đối chiếu

Các bài liên kết nguồn gốc ở phần tài liệu tham khảo. Nguồn chính được dùng gồm [USDA Wood Handbook](https://research.fs.usda.gov/fpl/wood-handbook) và tài liệu USDA về liên kết gỗ; catalogue gỗ ghép của [May Forestry](https://mayforestry.vn/wp-content/uploads/2023/06/catalogue.pdf); hướng dẫn Autodesk về [nhập DXF theo đơn vị](https://help.autodesk.com/view/fusion360/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FImported-DXF-file-in-Fusion-360-is-not-to-the-correct-scale.html) và [2D Contour](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/2D-CONTOUR-STEPS.htm); [European Panel Federation về cấp MDF](https://mdf-info.eu/applications/specialty-grades), tài liệu sản phẩm [MEDITE MR](https://mdfosb.com/en/products/medite-mr) và [Composite Panel Association về MDF](https://www.compositepanel.org/products/medium-density-fiberboard/). Đối thủ chỉ là mẫu tham khảo về cách giao tiếp, không được dùng làm bằng chứng cho thông số hoặc khả năng của Tùng Phát.
