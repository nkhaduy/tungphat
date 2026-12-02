# Fixture C — Bài kiến thức: chuẩn bị file CNC

**Mode:** B → C · **Status:** unpublished editorial simulation · **Read date:** 2026-12-02

## Research notes (not publish copy)

- Refresh candidate: https://gotungphat.com/bai-viet/chuan-bi-file-cnc/ . Check existing route and query ownership before rewriting; do not create a second page for the same intent.
- Technical source: [Autodesk Fusion Help — export a sketch as DXF](https://help.autodesk.com/view/fusion360/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FHow-to-Save-Sketch-as-DXF-in-Fusion-360.html), accessed 2026-12-02. It documents exporting a sketch and defining units/visible geometry. It does not establish Tùng Phát's accepted file formats, machine settings, tooling, tolerances, or service capabilities.
- Evidence boundary: DXF/DWG are common CAD exchange formats, but accepted version, units, geometry, nesting, tool compensation, and production setup depend on CAD/CAM chain and workshop. Verify actual Tùng Phát workflow before describing acceptance requirements.
- **Intent hypothesis:** explain what a CNC-ready drawing/model needs to communicate and why, while helping a reader avoid geometry ambiguity. This is not an order intake checklist.
- Image plan: original CAD screenshot/diagram only if accurate and rights-clear; real CNC router cutting a panel from machine maker or supplier media kit; close-up of cut edge from source-confirmed application. Queries: `gia công CNC ván gỗ máy router nhà sản xuất`; `CNC router wood panel cutting manufacturer`; `Autodesk Fusion export sketch DXF units`. Planned captions: “Thiết lập đơn vị và hình học khi xuất bản vẽ DXF”; “Máy CNC gia công tấm ván theo dữ liệu đã xử lý cho máy.” Verify original source, commercial/editing rights, and any credit requirement. Do not generate machine/material imagery.

## Outline

# File CNC là gì? Định dạng và thông tin cần có trong bản vẽ gia công

- Sapo: CNC uses digital geometry to control machining; explain why geometry clarity matters.
- **File CNC là gì?** Distinguish design drawing/model, exchange file, and CAM/machine instruction.
- **Các định dạng file CNC phổ biến** Explain DXF/DWG as examples, not universal acceptance claims.
- **Bản vẽ cần thể hiện những gì?** Dimensions, units, contours, holes, layers/operations where relevant; mark workshop-specific conventions as requiring confirmation.
- **Lỗi thường gặp khi chuẩn bị file CNC** Explain duplicated geometry, open contours, scale/unit mismatch, unclear layers, missing material/thickness context—verify with workshop before asserting frequency.
- **Từ bản vẽ đến đường chạy dao** Explain CAD → CAM/toolpath → machine as stages without exposing unverified Tùng Phát SOP.
- **Kiểm tra bản vẽ trước khi gia công** Brief reader-facing review principles, not quote checklist.

## Publish-ready draft sample

# File CNC là gì? Định dạng và thông tin cần có trong bản vẽ gia công

Gia công CNC bắt đầu từ hình học được thiết kế trên máy tính, nhưng một file bản vẽ chưa phải lúc nào cũng là chương trình điều khiển máy. Bản vẽ mô tả chi tiết cần tạo; phần mềm CAM chuyển hình học thành đường chạy dao phù hợp với máy, dao cắt và vật liệu. Hiểu rõ hai bước này giúp người thiết kế chuẩn bị file dễ đọc và trao đổi chính xác hơn với xưởng.

## File CNC là gì?

“File CNC” thường được dùng như cách gọi chung cho dữ liệu thiết kế hoặc gia công phục vụ máy CNC. Trong thực tế, tệp có thể là bản vẽ 2D, mô hình 3D, dữ liệu trao đổi CAD hoặc chương trình gia công đã qua CAM. Các loại tệp này không có cùng vai trò: DXF có thể chứa hình học 2D để phần mềm khác tiếp tục xử lý, còn đường chạy dao phụ thuộc vào bước thiết lập gia công và cấu hình máy.

Vì vậy, gửi một file DXF không đồng nghĩa với việc đã có đủ dữ liệu để máy chạy ngay. Xưởng còn cần hiểu đơn vị, kích thước thật, vật liệu và yêu cầu gia công; phần nào được xử lý trong CAM cần theo quy trình đã thống nhất với đơn vị gia công.

## Các định dạng file CNC phổ biến

DXF thường được dùng để trao đổi hình học 2D giữa các phần mềm CAD/CAM. DWG là định dạng bản vẽ của hệ sinh thái AutoCAD và cũng có thể xuất hiện trong luồng trao đổi. Phần mềm thiết kế có thể hỗ trợ xuất nhiều loại tệp, nhưng việc xưởng nhận được một định dạng không tự bảo đảm nội dung bên trong đã sẵn sàng cho gia công.

Khi xuất DXF từ Autodesk Fusion, tài liệu trợ giúp của Autodesk hướng dẫn chọn sketch, đặt đơn vị và hình học hiển thị rồi lưu tệp. Đây là thao tác của phần mềm đó, không phải quy tắc chung cho mọi hệ CAD/CAM. Trước khi bàn giao, nên hỏi đơn vị gia công về loại tệp, phiên bản và quy ước layer họ xử lý được.

## Những thông tin cần thể hiện trong bản vẽ

Bản vẽ cần cho người nhận xác định được kích thước, hình dạng và vị trí các chi tiết. Đơn vị phải nhất quán; một đường bao được thiết kế theo milimét nhưng đọc theo inch sẽ tạo sai lệch lớn. Với chi tiết có lỗ, rãnh hoặc biên dạng phức tạp, vị trí và kích thước phải đọc được trong cùng một hệ tọa độ.

Thông tin về vật liệu, độ dày và mặt hoàn thiện có thể ảnh hưởng đến cách sắp xếp chi tiết và gia công. Những dữ liệu này nên đi cùng bản vẽ hoặc được ghi trong yêu cầu kèm theo. Quy ước layer, bù dao, thứ tự nguyên công và giới hạn máy là đặc thù của xưởng; không nên tự áp đặt vào file nếu chưa thống nhất.

## Lỗi hình học khiến bản vẽ khó gia công

Đường bao hở có thể làm phần mềm CAM không nhận diện được một biên dạng kín. Đường trùng lặp có thể tạo thao tác cắt lặp nếu không được phát hiện trong bước chuẩn bị đường chạy dao. Sai đơn vị khiến kích thước đọc vào khác với kích thước thiết kế, còn layer đặt tên không rõ có thể làm người nhận hiểu sai nhóm đường cần xử lý.

Đây là các lỗi có thể kiểm tra trực tiếp trong hình học và phần mềm; mức độ ảnh hưởng cụ thể phụ thuộc vào luồng CAD/CAM của xưởng. Một bản xem trước ở kích thước thật và việc mở lại tệp sau khi xuất giúp phát hiện sớm các sai khác về tỷ lệ, nét trùng hoặc chi tiết bị thiếu.

## Từ bản vẽ đến gia công CNC

Sau khi nhận hình học, kỹ thuật viên chuẩn bị đường chạy dao trong CAM theo máy và dụng cụ sử dụng. Phần mềm cần biết biên dạng nào được cắt, vị trí vật liệu, hướng tiếp cận và các thông số gia công phù hợp. G-code hoặc định dạng máy đọc được được tạo ở bước sau; vì mỗi bộ điều khiển có cấu hình riêng, không nên coi một file thiết kế là chương trình chạy trực tiếp trên mọi máy CNC.

## Kiểm tra bản vẽ trước khi chuyển gia công

Trước khi bàn giao, kiểm tra tỷ lệ, đơn vị, kích thước tổng thể, đường bao và vị trí các chi tiết. Mở lại file xuất trong phần mềm xem trước giúp phát hiện lỗi chuyển đổi mà màn hình thiết kế ban đầu chưa bộc lộ. Nếu xưởng dùng quy ước riêng cho layer, định dạng hoặc đường chạy dao, hãy áp dụng đúng quy ước đã nhận từ chính xưởng.

Việc kiểm tra này nhằm bảo đảm hai bên đọc cùng một hình học và cùng yêu cầu. Nó không thay thế bước duyệt bản vẽ hoặc xác nhận vật liệu, công cụ và phương án gia công của đơn vị thực hiện.

## Source ledger and QA (not publish copy)

- Autodesk Fusion Help, “How to save or export a Sketch as DXF”, accessed 2026-12-02: https://help.autodesk.com/view/fusion360/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FHow-to-Save-Sketch-as-DXF-in-Fusion-360.html
- Tùng Phát accepted formats, machine, tool, tolerance, and service capability were not verified; do not publish claims about them until internal source is available.
- **Depth vs checklist:** pass; explains CAD/CAM distinction, format role, geometry, and downstream processing.
- **Heading naturalness:** pass; headings name topics, with answer in prose.
- **Technical limits:** pass; Autodesk-specific steps are attributed and not generalized as Tùng Phát workflow.
- **Image plan/captions:** pass; real source path, short caption; no AI image.
