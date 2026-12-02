import type { ContentEntry } from "@/lib/content";
import type { ArticleFrontmatter } from "@/lib/content-schema";

export type EditorialImageCaption = {
  text: string;
  credit: string;
  license?: string;
  sourceUrl?: string;
  licenseUrl?: string;
};

type ArticleOverride = Pick<
  ArticleFrontmatter,
  "title" | "excerpt" | "seoTitle" | "seoDescription" | "featuredImage" | "featuredImageAlt"
> & { body: string; updatedAt: string };

export const articleEditorialOverrides: Record<string, ArticleOverride> = {
  "chuan-bi-file-cnc": {
    title: "File CNC gỗ: Từ bản vẽ CAD đến đường chạy dao",
    excerpt: "Bản vẽ CAD mô tả hình học và kích thước. CAM chọn cách cắt và tạo đường chạy dao; kiểm tra đơn vị, đường bao, lỗ, rãnh và mặt chuẩn trước khi gửi gia công.",
    seoTitle: "File CNC gỗ: Bản vẽ CAD và đường gia công | Tùng Phát",
    seoDescription: "Phân biệt bản vẽ CAD và chương trình gia công CNC; kiểm tra đơn vị, đường bao, lỗ, rãnh, mặt chuẩn và các lỗi hình học trước khi cắt ván.",
    featuredImage: "/images/editorial/cnc-router-woodcut.webp",
    featuredImageAlt: "Dao phay của máy CNC đang gia công một tấm gỗ; ảnh minh họa từ Wikimedia Commons, không phải máy tại Tùng Phát",
    updatedAt: "2026-12-02",
    body: `## File CNC bắt đầu từ hình học của chi tiết

Một bản vẽ CAD mô tả hình dáng, vị trí lỗ, rãnh và kích thước. Đó chưa phải là lệnh điều khiển máy. Ở bước CAM, người lập trình chọn phôi, điểm gốc, dao và cách gia công; phần mềm tính đường chạy dao rồi xuất chương trình phù hợp với máy và bộ điều khiển đang dùng.

Hai bước này liên quan với nhau nhưng không thể thay thế cho nhau. Bản vẽ sai kích thước sẽ tạo đường gia công sai; bản vẽ đúng hình học vẫn cần người lập trình kiểm tra cách đặt phôi, hướng cắt và đường chạy dao trước khi đưa ra máy.

![Sơ đồ từ bản vẽ CAD qua thiết lập CAM, đường chạy dao và mô phỏng đến chương trình điều khiển máy](/images/editorial/cnc-cad-cam-flow.svg)

*Sơ đồ khái quát; trình tự, phần mềm và thiết bị thay đổi theo xưởng.*

## Bản vẽ CAD và chương trình gia công khác nhau ở đâu?

| Tệp hoặc dữ liệu | Thể hiện | Dùng để kiểm tra |
| --- | --- | --- |
| Bản vẽ CAD | Biên dạng 2D hoặc mô hình, vị trí và kích thước các chi tiết | Hình học, số đo, quan hệ giữa lỗ, rãnh và cạnh |
| Bản vẽ PDF | Hình nhìn và kích thước để người đọc đối chiếu | Ý đồ thiết kế, mặt nhìn thấy, ghi chú và mã chi tiết |
| Đường chạy dao CAM | Hướng dao, độ sâu, thứ tự và các bước gia công | Dao đi phía nào của đường bao, vào/ra ở đâu và gia công mặt nào |
| Chương trình máy | Lệnh đã xử lý cho phần mềm điều khiển cụ thể | Khả năng tương thích với máy, đồ gá, dao và quy trình của xưởng |

PDF là bản xem hữu ích khi kiểm tra ý đồ, nhưng một trang PDF phẳng không luôn giữ lại các đường vector có thể chỉnh sửa. Nếu dùng PDF, ghi rõ đó là bản tham khảo hay nguồn hình học; đừng để người nhận phải đo lại từ ảnh chụp.

## Định dạng nào thường gặp?

Trong trao đổi bản vẽ 2D, DXF và DWG là các định dạng thường gặp. Autodesk mô tả DWG là định dạng dữ liệu bản vẽ gốc của các sản phẩm AutoCAD, còn DXF dùng để trao đổi dữ liệu bản vẽ giữa các ứng dụng. PDF phù hợp để xem và ghi kích thước. Đuôi tệp không cho biết bản vẽ đã đúng tỷ lệ, đủ thông tin hay còn chỉnh sửa được.

Trang dịch vụ CNC của Tùng Phát hướng dẫn gửi tệp mới nhất, PDF hoặc bản phác thảo khi chưa có file CNC; Tùng Phát chưa công bố danh sách đuôi CAD được tiếp nhận trên trang này. Vì vậy, đừng hiểu phần mô tả chung về định dạng là cam kết Tùng Phát nhận mọi phiên bản DXF, DWG hay tệp xuất từ một phần mềm cụ thể. Khi cần báo giá, gửi bản nguồn đang có cùng PDF nhìn tổng thể và hỏi trước nếu định dạng lạ.

## Đơn vị, tỷ lệ và điểm chuẩn

Vẽ theo kích thước thực của chi tiết, không phóng to hoặc thu nhỏ bản vẽ để vừa trang in. Ghi đơn vị ngay trên bản vẽ; nếu tệp nhận được không ghi đơn vị, kiểm tra một kích thước đã biết trước khi đọc các số còn lại. Nhầm giữa milimét và inch có thể làm toàn bộ chi tiết sai tỷ lệ.

Điểm gốc của máy thường được thiết lập ở bước CAM cùng với vị trí và kích thước phôi. Trên bản vẽ, nên thể hiện cạnh chuẩn hoặc mặt lấy kích thước để người đọc hiểu các vị trí lỗ và rãnh được đo từ đâu. Không mặc định góc tọa độ trong phần mềm thiết kế sẽ trùng với điểm gốc gia công.

## Phân lớp đường bao và nhóm chi tiết

Layer hoặc nhóm đối tượng có thể tách đường bao ngoài, lỗ, rãnh, khắc và ghi chú để bản vẽ dễ đọc hơn. Đặt tên như “CAT”, “KHOAN” hay “KHAC” chỉ là quy ước của người lập file; tên layer không tự xác định dao, độ sâu hay thứ tự chạy. Người lập CAM vẫn phải đọc hình học và thiết lập thao tác theo quy trình của máy.

Với tấm có nhiều chi tiết, mỗi chi tiết nên có mã hoặc nhóm riêng; giữ kích thước và đường bao cùng một đơn vị, đồng thời tách kích thước ghi chú khỏi hình học cần gia công. Nếu xưởng có quy ước layer riêng thì dùng quy ước đó sau khi xác nhận, thay vì tự suy đoán từ màu nét.

## Tách đường bao, lỗ và rãnh

Đường bao ngoài xác định biên dạng chi tiết; đường bao trong xác định lỗ hoặc phần bị khoét. Hai loại hình học cần được phân biệt trong bản vẽ và khi lập đường chạy dao. Nếu chỉ cần cắt theo biên dạng, đường vector mô tả kích thước thành phẩm; phần bù bán kính dao được xử lý trong quy trình CAM theo phương pháp gia công.

Đường bao phải khép kín khi thao tác gia công đòi hỏi một biên dạng kín. Đoạn hở rất ngắn, đường trùng hoặc hai đường giao nhau có thể khiến phần mềm đọc thành nhiều chi tiết. Lỗ khoan và rãnh cũng nên có kích thước, vị trí, chiều sâu nếu đã chốt, mặt gia công và cạnh chuẩn liên quan.

![Bản vẽ kỹ thuật minh họa đường bao ngoài, lỗ, rãnh và cạnh lấy kích thước của một chi tiết dạng tấm](/images/editorial/cnc-geometry-example.svg)

*Sơ đồ chỉ minh họa cách phân biệt các vùng hình học; không quy định kích thước dao, dung sai hay đường chạy của máy Tùng Phát.*

![So sánh bản vẽ có đường bao kín và kích thước rõ với ví dụ có khe hở, đường trùng hoặc thiếu đơn vị](/images/editorial/cnc-file-errors.svg)

*Các lỗi được vẽ để minh họa cách rà soát; không phải bản vẽ khách hàng hay dữ liệu từ máy Tùng Phát.*

## Những lỗi hình học nên tìm trước khi gửi

| Lỗi | Dấu hiệu khi xem bản vẽ | Cách kiểm tra |
| --- | --- | --- |
| Sai đơn vị hoặc tỷ lệ | Kích thước tổng thể không khớp số đo ghi trên trang | Đo lại một cạnh đã biết trong tệp và đối chiếu đơn vị |
| Đường bao còn hở | Hai đầu đường không chạm nhau hoặc có khe nhỏ | Phóng lớn các góc nối và dùng công cụ kiểm tra đường kín |
| Đường trùng | Một đoạn biên dạng bị lặp đúng vị trí | Chọn và xóa bản sao, sau đó kiểm tra số đường còn lại |
| Lỗ hoặc rãnh thiếu vị trí | Có hình nhưng không biết đo từ cạnh nào | Ghi tọa độ hoặc kích thước từ cạnh chuẩn đã chọn |
| Hình học bị lật | Chi tiết không ghi rõ mặt trước, mặt sau hoặc chiều vân | Thêm ký hiệu mặt và hướng nhìn trên bản PDF |
| Bản cũ đi cùng bản mới | Nhiều tệp có số đo khác nhau | Ghi mã phiên bản/ngày trên bản đang dùng và bỏ bản đã thay thế |

## Khác biệt khi gia công MDF và gỗ ghép

Với MDF, bản vẽ cần nói rõ độ dày dự kiến, mặt nhìn thấy và cạnh nào cần hoàn thiện. Lớp phủ bề mặt và cốt ván là hai phần khác nhau; cạnh sau khi cắt có thể lộ cốt, nên thể hiện yêu cầu dán cạnh hoặc bước hoàn thiện trong bản vẽ.

Với gỗ ghép, hướng thanh, vị trí mối ghép và mặt ưu tiên có thể ảnh hưởng đến cách bố trí chi tiết trên tấm. Nếu màu, vân hoặc mối nối là phần nhìn thấy, đánh dấu mặt đó thay vì chỉ gửi một đường bao. Tùng Phát có trang về [gia công CNC ván gỗ](/gia-cong-cnc/) và [cắt CNC gỗ](/cat-cnc-go/); phạm vi thao tác cụ thể cần trao đổi theo vật liệu và bản vẽ đang có.

## Bản kiểm tra trước khi gửi

- Gửi một bản vẽ nguồn đang dùng và một PDF để đối chiếu hình tổng thể.
- Ghi đơn vị, kích thước thành phẩm, vật liệu và độ dày dự kiến.
- Phân biệt đường bao ngoài, lỗ, rãnh và mặt gia công.
- Chỉ rõ cạnh chuẩn, mặt nhìn thấy, chiều vân hoặc hướng lật nếu có.
- Đánh mã chi tiết, số lượng và phiên bản; không trộn bản cũ với bản mới.

### Tài liệu tham khảo

Quy trình CAD/CAM có thể khác giữa phần mềm và máy. Các tài liệu của [Autodesk Fusion về quy trình Manufacture](https://help.autodesk.com/view/fusion360/ENU/?guid=GUID-BEC5DEA9-AC3E-4FA8-998E-4AE8CD0D0B1E), [thiết lập phôi và điểm gốc](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/GUID0BDA384D-600F-4DDB-9578-03B72EB7423D.htm), [đường chạy dao 2D Profile](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-2D-PROFILE.htm) và [đơn vị bản vẽ AutoCAD](https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas%2Fdocumentation%2FACDLT%2F2014%2FENU%2Ffiles/GUID-A54B17F4-2EB5-4C62-A7C5-E3B2265FAB68-htm.html) giải thích các khái niệm này. Chúng không xác nhận định dạng file, dung sai hay thiết bị cụ thể của Tùng Phát.

Tài liệu Autodesk về [định dạng tệp Fusion được hỗ trợ](https://help.autodesk.com/view/fusion360/ENU/?guid=TPD-SUPPORTED-FILE-FORMATS) và [tương thích DWG trong AutoCAD](https://help.autodesk.com/view/ACADWEB/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FAutoCAD-drawing-file-format.html) dùng để đối chiếu hành vi của phần mềm, không phải danh sách định dạng Tùng Phát tiếp nhận.`,
  },
  "go-ghep-la-gi": {
    title: "Gỗ ghép thanh: cấu tạo, cách ghép và ứng dụng",
    excerpt: "Gỗ ghép thanh là tấm tạo từ nhiều thanh gỗ liên kết bằng keo. Cấu trúc ghép, hướng vân, mặt gỗ và điều kiện sử dụng quyết định cách chọn cho từng hạng mục.",
    seoTitle: "Gỗ ghép thanh: cấu tạo, cách ghép và ứng dụng | Tùng Phát",
    seoDescription: "Tìm hiểu cấu tạo gỗ ghép thanh, ghép cạnh và finger joint; cách đọc bề mặt, giới hạn sử dụng và điểm cần kiểm tra khi chọn tấm.",
    featuredImage: "/images/editorial/edge-glued-panel.webp",
    featuredImageAlt: "Tấm gỗ ghép cạnh với các thanh gỗ liền kề và cạnh tấm nhìn rõ",
    updatedAt: "2026-12-02",
    body: `## Gỗ ghép thanh là tấm tạo từ nhiều thanh gỗ

Gỗ ghép thanh là panel làm từ các thanh gỗ được ghép cạnh nhau bằng keo và ép thành tấm. Trên mặt có thể nhìn thấy ranh giới giữa các thanh, hướng vân và những khác biệt tự nhiên về màu hoặc mắt gỗ. Tên gọi mô tả cấu tạo chung, nhưng không xác định loại gỗ, cấp bề mặt hay khả năng dùng ngoài trời.

![Sơ đồ minh họa các thanh gỗ được ghép cạnh thành một tấm và mối finger joint nối các đoạn thanh theo chiều dài](/images/editorial/wood-panel-construction.svg)

*Sơ đồ nguyên lý: một số panel ghép cạnh dùng thanh liền; một số kết hợp các đoạn thanh nối finger joint trước khi ghép cạnh. Cấu tạo thực tế tùy dòng sản phẩm.*

## Một tấm panel được tạo ra như thế nào?

Quy trình thường bắt đầu bằng việc chuẩn bị thanh gỗ theo kích thước, độ ẩm và ngoại quan mà nhà sản xuất đặt ra. Các thanh được phân loại, xếp theo chiều vân và ghép cạnh bằng keo; sau đó được ép, xử lý mặt và hoàn thiện theo dòng sản phẩm. Cách kiểm soát nguyên liệu, keo, lực ép và phân hạng mặt thay đổi theo nhà sản xuất.

Không nên suy ra chất lượng keo, cấp sử dụng hay độ bền kết cấu chỉ từ ảnh chụp bề mặt. Khi hạng mục có yêu cầu kỹ thuật, cần có nhãn, tài liệu của sản phẩm hoặc xác nhận theo mã hàng cụ thể.

## Ghép cạnh và finger joint là hai mối nối khác nhau

Ghép cạnh nối các thanh song song cạnh nhau để tạo bề rộng tấm. Finger joint nối các đoạn gỗ theo chiều dài bằng các đầu răng lược ăn khớp; mối nối này có thể xuất hiện bên trong một thanh trước khi thanh được ghép vào panel. Không phải tấm gỗ ghép nào cũng dùng cùng một kiểu nối.

Vì vậy, khi nhìn mặt tấm, hãy phân biệt đường ghép giữa các thanh với mối nối trên chiều dài của thanh. Với mặt bàn, cánh tủ hoặc chi tiết để lộ mối ghép, sự đều màu và vị trí nối có thể ảnh hưởng đến hình thức thành phẩm.

## Cấp bề mặt cần hiểu theo từng nhà sản xuất

Mắt gỗ, chênh màu, hướng vân, khe ghép và vị trí mối nối làm cho hai tấm cùng loại gỗ vẫn có thể trông khác nhau. Nhà sản xuất có thể dùng mã hoặc cấp mặt riêng, nhưng cách đặt tên không mặc định giống nhau giữa các thương hiệu.

Nếu một mặt là mặt nhìn thấy, hãy nói rõ mặt ưu tiên và mức khác biệt có thể chấp nhận. Mẫu hoặc ảnh cận tấm giúp đánh giá vân và mối ghép tốt hơn ảnh chụp toàn cảnh. Ảnh minh họa trong bài không đại diện màu hay cấp mặt của một mã Tùng Phát đang bán.

## Gỗ ghép, MDF và plywood khác nhau ở cấu tạo

| Vật liệu | Cấu tạo | Điểm dễ nhận thấy | Cần kiểm tra trước khi chọn |
| --- | --- | --- | --- |
| Gỗ ghép thanh | Nhiều thanh gỗ tự nhiên liên kết thành tấm | Vân gỗ, ranh giới thanh và mối nối hiện trên mặt/cạnh | Loại gỗ, mặt ưu tiên, phân hạng, keo và điều kiện sử dụng |
| MDF | Sợi gỗ và chất kết dính được ép thành tấm | Mặt và lõi có cấu trúc sợi tương đối đồng nhất | Cốt, bề mặt phủ, cạnh hoàn thiện và phân loại theo sản phẩm |
| Plywood | Nhiều lớp veneer được dán với hướng thớ các lớp thường chéo nhau | Cạnh lộ các lớp veneer | Cấp sử dụng, loại keo, mặt veneer và tài liệu của nhà sản xuất |

Bảng này phân biệt cấu tạo, không xếp hạng độ bền. Khả năng chịu tải, chịu ẩm và phạm vi sử dụng cần đối chiếu với cấp sản phẩm và hướng dẫn riêng.

## Chọn theo hạng mục và môi trường

Với mặt bàn, xem mặt nhìn thấy, hướng thanh, cạnh, cách bắt liên kết và hệ khung đỡ. Với cánh tủ hoặc mặt ngăn kéo, nên chọn mẫu có màu và vân phù hợp với các cánh đặt cạnh nhau. Với kệ dài, tải trọng, nhịp đỡ và kết cấu quyết định thiết kế; không chọn theo tên “gỗ ghép” thay cho tính toán của hạng mục.

Gỗ là vật liệu hút và nhả ẩm theo môi trường. Thay đổi độ ẩm có thể làm kích thước gỗ biến đổi; lớp hoàn thiện, liên kết và khe lắp cần được tính theo hướng dẫn sản phẩm. Không mặc định panel nội thất là tấm chịu lực kết cấu, phù hợp để phơi mưa hoặc tiếp xúc nước lâu. Tiêu chuẩn cho panel gỗ nguyên khối phân loại điều kiện sử dụng; đó không phải chứng nhận áp dụng cho mọi tấm gỗ ghép trên thị trường.

Tùng Phát có các trang sản phẩm [gỗ ghép](/go-ghep/), [gỗ ghép cao su](/go-ghep-cao-su/) và [gỗ ghép tràm](/go-ghep-tram/). Tên trang là nhóm sản phẩm; quy cách, cấp mặt và tình trạng cung ứng cần xem theo mã hàng đang hỏi.

### Tài liệu tham khảo

[EN 13353:2022 về panel gỗ nguyên khối](https://www.nen.nl/en/nen-en-13353-2022-en-299256) quy định yêu cầu theo điều kiện khô, ẩm và ngoài trời cho panel thuộc phạm vi tiêu chuẩn; đây không phải chứng nhận áp dụng cho mọi tấm gỗ ghép. Tài liệu [Solid Wood Panel của dataholz / Holzforschung Austria](https://www.dataholz.eu/fileadmin/dataholz/media/baustoffe/Datenblaetter_en/swp_en_01.pdf) minh họa cấu tạo panel. [USDA Wood Handbook](https://research.fs.usda.gov/fpl/wood-handbook) giải thích sự thay đổi kích thước của gỗ theo độ ẩm. Các nguồn này cung cấp kiến thức chung, không thay cho datasheet của tấm Tùng Phát.`,
  },
  "mdf-thuong-va-chong-am": {
    title: "MDF thường và MDF chống ẩm: khác nhau ở đâu?",
    excerpt: "MDF thường phù hợp để cân nhắc cho nội thất khô; loại chống ẩm được phân loại cho điều kiện ẩm theo từng sản phẩm. Cả cốt, lớp phủ và cạnh đều cần xem riêng.",
    seoTitle: "MDF thường và MDF chống ẩm: cách chọn | Tùng Phát",
    seoDescription: "So sánh MDF thường và MDF chống ẩm theo cấu tạo, môi trường sử dụng, lớp phủ và cạnh ván; chống ẩm không đồng nghĩa chống nước.",
    featuredImage: "/images/editorial/mdf-sample.webp",
    featuredImageAlt: "Các tấm MDF mộc xếp chồng, nhìn rõ mặt phẳng và cạnh có lõi sợi",
    updatedAt: "2026-12-02",
    body: `## Chọn MDF theo môi trường, không theo màu lõi

MDF là ván sợi gỗ được sản xuất bằng cách kết hợp sợi với chất kết dính rồi ép thành tấm. MDF thường và MDF chống ẩm khác nhau ở phân loại và công thức sản phẩm; từ “chống ẩm” không có nghĩa tấm chịu được ngâm nước hoặc ướt lâu.

![Tấm MDF mộc thể hiện mặt phẳng và phần lõi sợi trên cạnh](/images/editorial/mdf-core-and-surface.svg)

*Sơ đồ khái niệm: cốt MDF và lớp bề mặt là hai phần khác nhau; không phải tấm nào cũng có cùng lớp phủ hoặc cấu tạo cạnh.*

| Điều cần xem | MDF thông dụng | MDF chống ẩm |
| --- | --- | --- |
| Điều kiện sử dụng | Thường được chỉ định cho môi trường khô; phải đọc nhãn dòng sản phẩm | Một số dòng được phân loại cho điều kiện ẩm trong nhà theo tiêu chuẩn và datasheet cụ thể |
| Nước trực tiếp | Không mặc định chịu được | Không đồng nghĩa chống nước, ngập hoặc ướt kéo dài |
| Màu cốt | Không có một màu dùng để xác định mọi thông số | Một số nhà sản xuất dùng màu xanh để nhận biết; màu không thay cho tài liệu kỹ thuật |
| Cạnh sau khi cắt | Cần hoàn thiện theo vị trí và thiết kế | Vẫn cần xử lý cạnh, lỗ khoan và mối nối theo hướng dẫn sản phẩm |

## Cốt ván và lớp phủ không phải một thứ

Cốt MDF là tấm sợi gỗ. Bề mặt có thể để mộc, sơn hoặc kết hợp lớp trang trí phù hợp. Melamine, Laminate, Veneer hay Acrylic nói về bề mặt/hoàn thiện; tên lớp phủ không tự cho biết cốt bên dưới là MDF, ván dăm hay vật liệu khác.

Điều này cũng giúp phân biệt MDF phủ Melamine với MFC: MFC thường là ván dăm phủ lớp Melamine, còn MDF phủ Melamine dùng cốt MDF. Khi nhìn mẫu, mặt ngoài có thể gần giống nhau; xem nhãn sản phẩm hoặc cạnh tấm để biết cốt ván.

## Khi nào MDF thường là hướng phù hợp?

Tủ áo, bàn, kệ hoặc vách trong phòng khô là những hạng mục có thể bắt đầu xem MDF thông dụng, nếu thiết kế và cách liên kết phù hợp. Với kệ, độ dày không quyết định riêng độ võng; chiều dài nhịp, khoảng đỡ, tải và kết cấu đều quan trọng.

Chọn loại chống ẩm chỉ vì thấy lõi xanh thường không giải quyết được vấn đề nếu vị trí đó khô. Hãy chọn theo điều kiện làm việc thực tế và tài liệu của dòng ván.

## Khi nào nên xem dòng MDF chống ẩm?

Khu vực có độ ẩm cao hơn phòng khô, chẳng hạn một số hạng mục tủ bếp, là lúc cần xem dòng MDF được nhà sản xuất phân loại phù hợp. Mức sử dụng được phép phụ thuộc nhãn hàng, tiêu chuẩn và thiết kế của chi tiết.

Ví dụ, MEDITE MR được nhà sản xuất xếp vào MDF.H theo EN 622-5 cho điều kiện ẩm trong nhà và ghi rõ không dùng ngoài trời. Đây là thông tin của một sản phẩm cụ thể, không phải phân loại mặc định cho MDF chống ẩm của mọi thương hiệu.

Với khoang tủ dưới chậu rửa, cần xét nguy cơ rò nước, vị trí đáy tủ, lỗ khoan, cạnh cắt và mối nối. Nếu chi tiết có thể bị ướt trực tiếp hoặc nước đọng lâu, hãy xem lại toàn bộ cấu tạo thay vì chỉ đổi cốt ván.

## Chọn cốt, bề mặt và cạnh cùng nhau

Mặt phủ có thể hạn chế tiếp xúc ở bề mặt theo đặc tính của từng dòng, nhưng cạnh cắt, lỗ khoan và mối nối vẫn là phần riêng. Khi thiết kế có cạnh nhìn thấy, xác định chỉ cạnh hoặc bước hoàn thiện phù hợp. Nếu cần cắt, khoan hay soi rãnh, nói rõ mặt chính và vị trí cạnh cần xử lý.

Tùng Phát có trang [ván MDF](/van-mdf/) và [MDF chống ẩm](/mdf-chong-am/) để tra cứu nhóm sản phẩm. Quy cách, lớp phủ và tài liệu kỹ thuật cần khớp với dòng đang được hỏi.

### Tài liệu tham khảo

[Composite Panel Association: MDF](https://www.compositepanel.org/products/medium-density-fiberboard/) mô tả MDF là ván sợi kết hợp chất kết dính và ép dưới nhiệt/áp suất. CPA cũng phân biệt [ván dăm](https://www.compositepanel.org/products/particleboard/) với [bề mặt Melamine/TFL](https://www.compositepanel.org/products/decorative-surfaces/thermally-fused-laminates/), là các thành phần có thể kết hợp trên nhiều loại cốt. [MEDITE MR](https://mdfosb.com/en/products/medite-mr) và [datasheet sản phẩm](https://medite-smartply.files.svdcdn.com/production/files/MEDITE-MR-Datasheet-V12-0224.pdf) là ví dụ cụ thể về phân loại và phạm vi sử dụng MDF chống ẩm; thông số đó không áp dụng cho thương hiệu khác.`,
  },
};

const articleFeaturedCaptions: Record<string, EditorialImageCaption> = {
  "chuan-bi-file-cnc": {
    text: "Ảnh minh họa máy CNC đang phay gỗ. Ảnh đã giảm kích thước và chuyển WebP; không phải máy hay quy trình tại Tùng Phát.",
    credit: "Gerda Feldmeier-Bold",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Computer-Aided-Woodcut-CNC-Bearbeitung-1.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "go-ghep-la-gi": {
    text: "Ảnh đã thu nhỏ và chuyển sang WebP để sử dụng trên trang. Minh họa vật liệu, không phải mẫu hàng Tùng Phát.",
    credit: "Kai Kemmann",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ahorn_Leimholzplatte_(ehemals_Seitenteil_eines_Betts)_02.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "mdf-thuong-va-chong-am": {
    text: "Ảnh đã thu nhỏ và chuyển sang WebP để sử dụng trên trang. Minh họa vật liệu, không đại diện một mã hàng cụ thể.",
    credit: "Vaderluck",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:MDF_Sample.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
};

export function applyArticleEditorial<T extends ContentEntry<ArticleFrontmatter>>(article: T): T {
  const override = articleEditorialOverrides[article.slug];
  if (!override) return article;
  return {
    ...article,
    ...override,
    ogImage: override.featuredImage,
    faq: [],
    body: override.body,
  };
}

export function getArticleFeaturedCaption(slug: string): EditorialImageCaption | null {
  return articleFeaturedCaptions[slug] ?? null;
}
