# Danh sách việc cần chủ sở hữu xác nhận

Các thay đổi độc lập đã được triển khai trong nhánh cô lập. Những việc dưới đây cần dữ liệu hoặc quyết định của chủ sở hữu; không phải lý do để chặn các phần kỹ thuật đã hoàn tất.

1. **GSC và GA4 — TP-SEO-002/012.** Cấp quyền chỉ đọc hoặc xuất dữ liệu tổng hợp theo ngày, trang, truy vấn, thiết bị và quốc gia cho cả `gotungphat.com` và `mdftungphat.com`. Xác nhận GA4 property/stream, hostname, consent, internal traffic và sự kiện nào được xem là yêu cầu đủ điều kiện. Chấp nhận khi đã đối chiếu cùng kỳ, cùng phạm vi và ghi rõ giới hạn dữ liệu.

2. **Chính sách route ngoài sitemap — TP-SEO-005/009.** Xác nhận mục đích của nhóm filter, alias, utility và các route noindex/nofollow trước khi đổi robots, canonical hoặc liên kết điều hướng. Giữ nguyên 309 hồ sơ catalogue bị loại khỏi index cho tới khi từng hồ sơ có dữ liệu đủ chất lượng; không bật index hàng loạt.

3. **Chuyển domain và URL cũ — TP-SEO-011.** Cung cấp export GSC của hai domain và danh sách URL cũ có traffic/backlink nếu có. Chấp nhận khi mỗi URL quan trọng có đích HTTPS hiện tại phù hợp và cohort cũ/mới được so sánh cùng kỳ. Không sửa redirect đại trà dựa trên AI answer hoặc kết quả tìm kiếm đơn lẻ.

4. **Hình ảnh, nguồn và quyền sử dụng — TP-SEO-006/007.** Xác nhận nhà cung cấp, nguồn ảnh, phạm vi sử dụng/biến đổi và tài liệu quyền cho ảnh catalogue. Cần ổn định CDN trước khi tiếp tục kiểm tra 1.917 URL đang `NOT_CHECKED`. Hai đường dẫn Acrylic 404 đã được gỡ khỏi trang; không thay bằng ảnh khác nếu ảnh không thể hiện đúng mẫu hàng.

5. **Tài liệu kỹ thuật và năng lực — TP-SEO-014/016.** Gửi datasheet chính thức nếu muốn viết về cấp chống ẩm, phát thải, tiêu chuẩn hoặc năng lực CNC cụ thể. Không suy ra các thông số từ màu lõi, hình ảnh, hoặc câu trả lời AI.

6. **Dữ liệu hiệu năng thực tế — TP-SEO-016.** Cung cấp CrUX/PSI/Search Console web-vitals hoặc xác nhận thời điểm quota có thể truy cập lại. Chấp nhận khi có nguồn, ngày, percentile và route/device scope rõ ràng; lab LCP hiện tại chưa đủ để khẳng định cải thiện.

7. **Cloudflare RUM/CSP — TP-SEO-017.** Xác nhận Cloudflare Web Analytics/Observatory/Browser Insights có chủ đích bật hay không. Nếu bật, thử chính sách script/connect thật hẹp trong môi trường kiểm tra; nếu không dùng, tắt beacon tại nguồn. Không nới CSP chung trước khi có quyết định.

8. **NAP và tiếng Anh — TP-SEO-013/015.** Xác nhận tên, địa chỉ, điện thoại, giờ mở cửa, danh mục và URL của từng GBP; chỉ sửa hồ sơ do doanh nghiệp sở hữu. Quyết định có cần bộ trang tiếng Anh riêng hay không trước khi thêm URL hoặc hreflang.

**Đã kiểm tra trước khi lập checklist:** trang liên hệ hiện tại nêu pháp nhân, số 0909 259 160, và hai địa chỉ 14 Tam Bình / 81B Tam Bình; không hỏi lại các dữ liệu này. Không cần gửi credential, event payload, dữ liệu khách hàng hay ảnh chụp dashboard chứa thông tin cá nhân.
