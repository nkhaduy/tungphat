import type { ContentEntry } from "@/lib/content";
import type { ArticleFrontmatter } from "@/lib/content-schema";

export type EditorialImageCaption = {
  text: string;
  credit?: string;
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
    title: "Chuẩn bị file CNC gỗ: từ bản vẽ đến đường chạy dao",
    excerpt: "Bản vẽ cho biết hình dáng và kích thước chi tiết; CAM chuyển phần hình học đó thành đường gia công mà máy có thể chạy.",
    seoTitle: "Chuẩn bị file CNC gỗ: bản vẽ và đường gia công | Tùng Phát",
    seoDescription: "Phân biệt bản vẽ CAD với chương trình CNC, cách ghi đơn vị, đường bao, lỗ và rãnh để xưởng đọc đúng ý đồ gia công.",
    featuredImage: "/images/editorial/photography/cnc-machine-woodshop.webp",
    featuredImageAlt: "Ảnh minh họa máy CNC gia công ván gỗ",
    updatedAt: "2026-12-03",
    body: `## Bản vẽ CAD và chương trình CNC có vai trò khác nhau

Bản vẽ CAD mô tả hình dáng, kích thước, lỗ và rãnh của chi tiết. Máy CNC cần một chương trình gia công đã xác định đường đi của dao, thứ tự thao tác và thiết lập phôi. Người lập trình CAM chuyển bản vẽ thành các đường chạy dao; họ cũng chọn dao, mặt gia công và vị trí đặt tấm theo cấu hình của máy.

Vì vậy, một bản vẽ đúng kích thước chưa phải là chương trình máy. Tệp cần thể hiện đủ hình học và ý đồ thiết kế để người nhận có thể lập trình, kiểm tra rồi mới đưa vào gia công.

## Bản vẽ nên thể hiện những gì?

Mỗi chi tiết cần có đường bao rõ ràng, kích thước thành phẩm và đơn vị đo. Lỗ khoan, hốc, rãnh hoặc phần soi nên được thể hiện riêng, kèm vị trí đo từ cạnh chuẩn. Nếu chi tiết có mặt trước, mặt sau hoặc chiều vân, ghi ngay trên bản vẽ để tránh lật nhầm khi bố trí trên tấm.

Khi một tấm có nhiều chi tiết, đặt mã cho từng chi tiết và ghi số lượng. Giữ các đường gia công tách khỏi đường kích thước và ghi chú; người đọc sẽ nhìn ra hình học cần cắt mà không phải đoán nét nào là thông tin kỹ thuật.

## Đơn vị đo và tỷ lệ

Vẽ theo kích thước thực của chi tiết và ghi rõ mm hoặc inch. Nếu tệp không lưu đơn vị cùng hình học, một đường dài 100 đơn vị có thể bị đọc thành 100 mm hoặc 100 inch. Đối chiếu một kích thước đã biết trong bản PDF giúp phát hiện lỗi tỷ lệ trước khi lập trình.

PDF là bản xem tiện để so hình, kích thước và ghi chú. Nếu PDF chỉ là ảnh chụp hoặc bản in phẳng, nó có thể không còn các đường vector để chỉnh sửa. Gửi thêm tệp nguồn khi có, rồi dùng PDF làm bản đối chiếu để hai bên nhìn cùng một phiên bản.

## Đường bao, lỗ và rãnh cần đọc riêng

Đường bao ngoài xác định biên dạng thành phẩm. Đường bao bên trong thường mô tả lỗ hoặc vùng khoét; rãnh thể hiện vị trí và bề rộng phần cần soi. Các loại hình học này được xử lý bằng thao tác gia công khác nhau nên cần phân biệt rõ trên bản vẽ.

Một đường bao dùng để cắt chi tiết thường phải khép kín. Khe hở nhỏ, hai đường trùng nhau hoặc đoạn giao cắt có thể khiến phần mềm đọc thành nhiều biên dạng. Khi đường kín chưa rõ, phóng lớn các góc nối và kiểm tra lại các điểm đầu-cuối trước khi gửi.

## DXF, DWG và PDF dùng vào việc nào?

| Tệp | Thường dùng để | Điều người nhận nhìn thấy |
| --- | --- | --- |
| DXF hoặc DWG | Trao đổi hình học CAD giữa các ứng dụng | Đường bao, vị trí lỗ, rãnh và các lớp đối tượng |
| PDF | Xem bản vẽ và đối chiếu kích thước, ghi chú | Hình nhìn, kích thước, mã chi tiết và mặt sử dụng |
| Tệp CAM hoặc chương trình máy | Điều khiển thao tác gia công sau khi thiết lập | Đường chạy dao đã tính cho máy và bộ điều khiển tương ứng |

Autodesk mô tả DXF và DWG là các định dạng bản vẽ phục vụ trao đổi hoặc làm việc trong nhóm phần mềm CAD của họ. Tên phần mở rộng không cho biết tệp có đúng đơn vị, đủ kích thước hay tương thích với mọi bộ điều khiển.

## Từ bản vẽ đến đường chạy dao

Trước khi lập trình CAM, người vận hành xác nhận đơn vị và kích thước tổng thể, kiểm tra đường bao có khép kín, rồi tách phần cần cắt, khoan hoặc soi rãnh. Họ tiếp tục chọn dao, mặt gia công và vị trí đặt phôi để tạo đường chạy phù hợp với hình học của chi tiết. Nét trùng hoặc khe hở ở đường bao có thể khiến phần mềm nhận sai biên dạng; bản PDF có kích thước giúp so lại hình sau khi xuất tệp.

### Tài liệu tham khảo

[Autodesk Fusion: quy trình Manufacture](https://help.autodesk.com/view/fusion360/ENU/?guid=GUID-BEC5DEA9-AC3E-4FA8-998E-4AE8CD0D0B1E) giải thích bước lập trình gia công; tài liệu về [đơn vị bản vẽ AutoCAD](https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas%2Fdocumentation%2FACDLT%2F2014%2FENU%2Ffiles/GUID-A54B17F4-2EB5-4C62-A7C5-E3B2265FAB68-htm.html) mô tả cách đơn vị được lưu trong bản vẽ. Đây là hướng dẫn phần mềm, không phải danh sách định dạng hoặc thông số máy của Tùng Phát.`,
  },
  "go-ghep-la-gi": {
    title: "Gỗ ghép thanh là gì? Cấu tạo, phân loại, ưu nhược điểm và ứng dụng",
    excerpt: "Gỗ ghép thanh được tạo từ những thanh gỗ tự nhiên ghép thành tấm rộng. Thớ gỗ, mắt gỗ và đường ghép vẫn hiện trên mặt ván; vật liệu thường được dùng làm mặt bàn, kệ và các chi tiết nội thất để lộ vân gỗ.",
    seoTitle: "Gỗ ghép thanh là gì? Cấu tạo và ứng dụng | Tùng Phát",
    seoDescription: "Tìm hiểu cấu tạo gỗ ghép thanh, ghép cạnh và finger joint, cách phân loại mặt gỗ, ưu nhược điểm và ứng dụng trong nội thất.",
    featuredImage: "/sanpham-media/go-ghep-cao-su.webp",
    featuredImageAlt: "Bề mặt tấm gỗ ghép cao su với các thanh gỗ và đường ghép rõ nét",
    updatedAt: "2026-12-03",
    body: `## Gỗ ghép thanh là gì?

Gỗ ghép thanh là tấm gỗ được tạo từ nhiều thanh gỗ tự nhiên liên kết với nhau bằng keo chuyên dụng. Các thanh chạy song song trên mặt tấm; khi nhìn gần có thể thấy đường ghép, thớ gỗ và những khác biệt tự nhiên về sắc độ. Vật liệu giữ được vẻ ngoài của gỗ thật nhưng có thể tạo thành mặt rộng từ những thanh gỗ nhỏ hơn.

Tên gọi “gỗ ghép” mô tả cách tạo tấm, không phải tên một loài gỗ. Nguyên liệu có thể là cao su, tràm, thông hoặc loại gỗ khác; mỗi dòng có màu, vân và cách phân hạng riêng.

## Cấu tạo của tấm gỗ ghép thanh

Một tấm thường gồm các thanh gỗ đã được xẻ, sấy và gia công cạnh, lớp keo tại bề mặt tiếp xúc, cùng các mối ghép nối đầu nếu nhà sản xuất cần nối thanh ngắn thành đoạn dài. Sau khi ép, hai mặt được bào phẳng và chà nhám để tạo độ dày đồng đều.

Trên mặt tấm, đường nối dài giữa hai thanh cho biết vị trí ghép cạnh. Một mối finger joint nằm dọc theo chiều dài của thanh sẽ tạo các đường răng lược nhỏ. Hai dấu ghép này có thể cùng xuất hiện trên một tấm: finger joint nối chiều dài thanh, còn ghép cạnh kết hợp nhiều thanh thành bề rộng.

## Gỗ nguyên liệu làm gỗ ghép thanh

Nguyên liệu là gỗ tự nhiên được xẻ thành thanh, sấy và kiểm tra trước khi ghép. Nhà sản xuất chọn phôi theo chiều dày, màu sắc, mắt gỗ và tình trạng nứt; sau đó bào phẳng mặt và xén cạnh để các thanh tiếp xúc đều. Cách chọn phôi ảnh hưởng đến nhịp vân trên tấm và độ đồng đều của bề mặt sau khi hoàn thiện.

![Các tấm gỗ xẻ xếp chồng](/images/editorial/photography/stacked-lumber-pexels.webp)

*Các tấm gỗ xẻ xếp chồng*

## Quy trình sản xuất gỗ ghép thanh

Gỗ được cưa thành phôi, sấy, xén và bào để các mặt ghép tiếp xúc đều. Công đoạn sấy giúp đưa độ ẩm của phôi về mức phù hợp với sản xuất và môi trường sử dụng; gỗ tiếp tục thay đổi kích thước khi độ ẩm không khí đổi, nên việc chọn và xử lý phôi ảnh hưởng đến độ ổn định của tấm.

Nếu cần nối những đoạn ngắn thành thanh dài, đầu phôi được phay răng lược, phủ keo và ép thành mối finger joint. Sau đó các thanh được xếp cạnh nhau, phủ keo ở cạnh tiếp xúc rồi ép thành panel. Tấm được bào phẳng, cắt tinh, chà nhám và phân loại mặt trước khi đóng gói. Catalogue May Forestry mô tả riêng các bước sản xuất và cấp mặt của dòng ván ghép thanh do hãng công bố.

## Các phương pháp ghép gỗ phổ biến

### Ghép cạnh

Ghép cạnh nối cạnh dài của các thanh gỗ để tạo thành tấm rộng. Các thanh thường được xếp song song, nên vân gỗ chạy theo chiều dài tấm và đường ghép tạo những vệt thẳng giữa các thanh. Số thanh, chiều rộng thanh và cách sắp màu làm nên nhịp vân đặc trưng của từng mặt.

### Ghép nối đầu finger joint

Finger joint nối các đoạn gỗ theo chiều dài. Đầu mỗi đoạn được phay thành các răng lược đối xứng, bôi keo rồi ép ăn khớp với nhau. Cách nối này giúp tận dụng những đoạn gỗ ngắn đã qua chọn lọc; mối nối có thể nhìn thấy trên mặt hoặc cạnh tùy hướng đặt thanh và cách hoàn thiện.

Ghép cạnh và finger joint không phải hai lựa chọn loại trừ nhau. Một thanh gỗ có thể được nối finger joint trước, sau đó được ghép cạnh với các thanh khác để tạo thành panel.

![Mối nối finger joint trên thanh gỗ](/images/editorial/photography/finger-joint-closeup-viinamaki.webp)

*Mối nối finger joint trên thanh gỗ*

## Phân loại gỗ ghép thanh theo chất lượng bề mặt

Mặt ván được nhìn qua màu và chiều vân, mắt sống hay mắt chết, đường nối, vết nứt và vết trám nếu có. Một mặt chọn ít mắt, màu đều thường hợp với cánh tủ hoặc mặt bàn để lộ; tấm có mắt gỗ và chênh màu rõ tạo vẻ mộc hơn, phù hợp khi thiết kế muốn giữ dấu vết tự nhiên của gỗ. Mối finger joint cũng có thể nằm ở vị trí dễ thấy trên mặt, vì vậy cách xếp thanh làm thay đổi nhịp vân của cả tấm.

Ký hiệu cấp mặt không có một quy ước chung cho mọi nhà máy. Chẳng hạn, catalogue của May Forestry dùng các cấp AB, AC, BC và CC; ở mặt lộ, AB và AC không cho mắt sống, còn BC cho phép mắt nhỏ trong giới hạn ghi rõ. Tài liệu tách tiêu chí cho mặt trái, nên hai mặt của cùng tấm có thể có cấp khác nhau. Khi chọn tấm, hãy xem tiêu chí của đúng nhà sản xuất và mẫu mặt, nhất là với cánh tủ hoặc mặt bàn luôn nhìn thấy.

## Phân loại theo loại gỗ

### Gỗ ghép cao su

Gỗ ghép cao su dùng các thanh gỗ cao su làm nguyên liệu. Bề mặt thường có tông sáng, tương đối đều màu và thể hiện rõ đường ghép giữa các thanh; nhà sản xuất có thể nối đầu phôi bằng finger joint rồi ghép cạnh để tạo panel. Với lớp hoàn thiện trong hoặc sáng màu, sắc độ của từng thanh vẫn hiện rõ; việc sắp xếp phôi tạo nên nhịp vân của mặt bàn, cánh tủ hay đợt kệ.

### Gỗ ghép tràm

Tấm ghép tràm được tạo từ các thanh gỗ tràm đã qua xẻ và sấy. Tên dòng hàng có thể ghi rõ tràm bông vàng hoặc tràm keo; catalogue của May Forestry liệt kê cả hai loại bên cạnh cao su, thông và xoan. Loài gỗ, mắt gỗ còn lại sau phân hạng và cách xếp thanh tạo nên diện mạo riêng của từng mặt, nên mẫu tấm là cách trực tiếp nhất để hình dung thành phẩm.

### Gỗ ghép thông

Gỗ thông ghép giữ lại màu sáng và mắt gỗ đặc trưng của thanh thông. Mắt gỗ có thể được giữ để tạo điểm nhấn mộc hoặc được hạn chế bằng cách chọn phôi ít mắt; nhà sản xuất linh kiện thông ghép công nghiệp, chẳng hạn Stora Enso, công bố nhiều cấp từ không mắt đến mắt lành. Sự khác nhau nằm ở cách phân loại phôi và mặt ván, không chỉ ở tên loài gỗ.

## Ưu điểm và hạn chế của gỗ ghép thanh

Gỗ ghép giữ được thớ gỗ thật, có thể cắt, soi cạnh, chà nhám và phủ hoàn thiện như các chi tiết gỗ tự nhiên. Kết cấu tấm ghép tạo mặt rộng từ những thanh nhỏ hơn, thuận tiện khi làm bàn, kệ, cánh tủ hoặc các chi tiết cần để lộ cạnh gỗ. Đường nối và sự thay đổi màu giữa các thanh cũng có thể trở thành một phần của thiết kế.

Tấm ghép không có bề mặt lặp lại đồng đều như MDF phủ trang trí: mắt gỗ, sắc độ và vị trí mối nối thay đổi giữa các tấm. Gỗ hút ẩm rồi co giãn theo môi trường; với mặt rộng, hướng thanh, vị trí liên kết và lớp hoàn thiện cùng ảnh hưởng đến hình dạng sau khi lắp. USDA Wood Handbook mô tả sự thay đổi kích thước này theo độ ẩm của gỗ, vì vậy quy trình sấy và cấu tạo của sản phẩm quan trọng bên cạnh vẻ ngoài.

## Kích thước và độ dày

Khổ và độ dày khác nhau theo dòng sản phẩm. Catalogue May Forestry ghi các độ dày 12, 15, 18, 20, 24 và 25 mm trên khổ 1.220 × 2.440 mm; một datasheet panel cao su ghép finger joint của VC Wood đưa ra dải 12–60 mm, rộng tối đa 1.220 mm và dài tối đa 5.100 mm. Đây là quy cách của hai dòng hàng cụ thể, không phải một chuẩn chung cho mọi tấm gỗ ghép.

Khi thiết kế mặt bàn, cánh tủ hoặc kệ, chiều dày cần đi cùng kích thước chi tiết, vị trí đỡ và cách liên kết. Cạnh tấm cũng ảnh hưởng đến lựa chọn: nếu cạnh để lộ, cần tính hướng thanh và bề mặt hoàn thiện; nếu dán cạnh hoặc bo soi, cần chừa phần gia công theo cấu tạo thành phẩm.

## Ứng dụng của gỗ ghép thanh trong nội thất

Mặt bàn làm việc, bàn ăn và mặt kệ cho thấy rõ vân gỗ, đường ghép và cạnh tấm. Nhà thiết kế có thể để cạnh thẳng, bo tròn hoặc soi biên dạng; lớp dầu, sơn trong hay màu phủ làm thay đổi sắc độ nhưng vẫn giữ cảm giác của thớ gỗ. Với mặt bàn lớn, việc chọn cùng một tông phôi giúp các thanh liền mắt hơn, còn sự chênh màu có chủ ý tạo bề mặt giàu nhịp điệu.

Trong tủ và kệ, gỗ ghép thường được gia công thành cánh, mặt ngăn kéo, đợt kệ và vách trang trí. Cánh tủ đặt cạnh nhau cần được sắp thanh cùng hướng để tổng thể gọn mắt; đợt kệ cần có gối đỡ phù hợp với chiều dài và tải dự kiến. Mặt ngăn kéo hoặc cánh nhỏ tận dụng được bề mặt gỗ tự nhiên mà không cần một tấm nguyên khổ lớn.

## Gỗ ghép thanh khác MDF và plywood thế nào?

| Vật liệu | Cấu tạo | Hình thức bề mặt và cạnh | Hạng mục thường gặp |
| --- | --- | --- | --- |
| Gỗ ghép thanh | Các thanh gỗ tự nhiên dán cạnh nhau; có thể có finger joint nối đầu | Thấy thớ gỗ, ranh giới thanh và mắt gỗ; cạnh cho biết lớp thanh | Mặt bàn, kệ, cánh và chi tiết nội thất để lộ vân |
| MDF | Sợi gỗ trộn với chất kết dính rồi ép thành tấm | Lõi sợi đồng đều hơn; mặt mộc phù hợp để sơn hoặc phủ | Cánh tủ sơn, chi tiết soi, thân tủ và vách trong nhà |
| Plywood | Các lớp veneer dán chồng, thường đổi hướng thớ giữa các lớp | Cạnh lộ từng lớp veneer | Thùng tủ, chi tiết cần cấu tạo lớp và các ứng dụng theo cấp ván |

### Nguồn kiến thức

[Quy trình sản xuất](https://mayforestry.vn/wp-content/uploads/2023/06/catalogue.pdf#page=13) và [bảng cấp mặt](https://mayforestry.vn/wp-content/uploads/2023/06/catalogue.pdf#page=14) trong catalogue May Forestry là ví dụ về một dòng ván ghép cụ thể; [datasheet panel cao su ghép finger joint của VC Wood](https://www.vc-wood.com/files/files/srv-app_sdppc_artbestand_Profiboard_TechnicaldataFJpanelrubberwood.pdf) ghi rõ kết hợp ghép đầu và ghép cạnh. [Stora Enso](https://www.storaenso.com/-/media/documents/download-center/documents/product-specifications/wood-products/industrial-components/stora-enso_datasheet-fingerjointedcomponents.pdf) mô tả các cấp linh kiện thông ghép, còn [USDA Wood Handbook](https://research.fs.usda.gov/fpl/wood-handbook) giải thích sự thay đổi kích thước của gỗ theo độ ẩm. [EN 13353:2022](https://www.nen.nl/en/nen-en-13353-2022-en-299256) nêu yêu cầu đối với các panel thuộc phạm vi tiêu chuẩn.

Ảnh “Finger joint 20180321” của Santeri Viinamäki qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Finger_joint_20180321.jpg); bản chỉnh sửa này được sử dụng theo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).`,
  },
  "mdf-thuong-va-chong-am": {
    title: "MDF thường và MDF chống ẩm: so sánh cấu tạo và ứng dụng",
    excerpt: "MDF thường dùng trong không gian khô; các dòng MDF chống ẩm được phân loại cho môi trường ẩm trong nhà theo tài liệu của nhà sản xuất. Cấu tạo lõi, lớp phủ và cạnh tấm quyết định cách vật liệu được dùng trong nội thất.",
    seoTitle: "MDF thường và MDF chống ẩm khác nhau thế nào? | Tùng Phát",
    seoDescription: "So sánh MDF thường và MDF chống ẩm theo cấu tạo, môi trường sử dụng, bề mặt và cạnh ván để chọn vật liệu nội thất phù hợp.",
    featuredImage: "/sanpham-media/mdf-chong-am.webp",
    featuredImageAlt: "Tấm MDF chống ẩm phủ trắng, để lộ lõi màu xanh ở cạnh cắt",
    updatedAt: "2026-12-03",
    body: `## MDF là gì?

MDF là ván sợi gỗ được tạo từ sợi đã xử lý, chất kết dính và quá trình ép thành tấm. Lõi có cấu trúc tương đối đồng đều, mặt phẳng và dễ phủ sơn hoặc vật liệu trang trí. MDF thường và MDF chống ẩm cùng thuộc nhóm ván sợi; khác biệt nằm ở phân loại và công thức của từng dòng sản phẩm.

![Các tấm MDF với mặt phẳng và cạnh cốt ván lộ rõ](/sanpham-media/van-mdf.webp)

*Cạnh cốt và bề mặt tấm MDF*

## MDF thường và MDF chống ẩm khác nhau ở đâu?

MDF thường phù hợp với không gian khô trong nhà. Dòng chống ẩm được nhà sản xuất phân loại cho mức ẩm cao hơn, nhưng lõi vẫn là ván sợi: nước đọng ở cạnh cắt, lỗ khoan hoặc mối nối có thể thấm vào tấm. Với tủ đặt gần chậu rửa, cấu tạo đáy và cách hoàn thiện những vị trí này ảnh hưởng trực tiếp đến tuổi thọ chi tiết.

| Đặc điểm | MDF thường | MDF chống ẩm |
| --- | --- | --- |
| Môi trường sử dụng | Nội thất khô như tủ áo, bàn và vách trong phòng | Một số khu vực ẩm trong nhà theo phạm vi datasheet của sản phẩm |
| Lõi ván | Sợi gỗ ép với chất kết dính | Cùng cấu trúc ván sợi, dùng hệ sản phẩm được phân loại cho điều kiện ẩm |
| Màu cốt | Thường có màu gỗ hoặc nâu nhạt | Một số nhà sản xuất nhuộm lõi xanh để nhận diện dòng hàng |
| Sau khi cắt | Cạnh lộ lõi sợi, thường được sơn hoặc dán cạnh | Lõi vẫn lộ ở cạnh cắt; cạnh và lỗ khoan cần hoàn thiện để hạn chế nước thấm vào |

Một số nhà sản xuất nhuộm lõi xanh để nhận diện dòng chống ẩm. Cấp sử dụng và ký hiệu vẫn được ghi trong nhãn hoặc tài liệu của từng sản phẩm, vì màu lõi không phải một hệ phân loại dùng chung.

## Cốt ván khác lớp phủ

Cốt MDF là phần lõi chịu hình dạng của tấm; bề mặt có thể để mộc, sơn hoặc phủ Melamine, Laminate, Veneer hay Acrylic. MFC thường dùng cốt ván dăm phủ Melamine, còn MDF phủ Melamine dùng cốt MDF. Cùng một mã màu bề mặt không có nghĩa hai tấm có cùng loại lõi.

## Chọn MDF theo vị trí sử dụng

MDF thường được dùng cho tủ áo, bàn làm việc, kệ và vách trong phòng khô. Lõi phẳng thuận tiện cho sơn phủ và gia công biên dạng; khi thiết kế kệ, chiều dài nhịp và cách đỡ vẫn ảnh hưởng đến độ võng bên cạnh độ dày tấm.

Ở những vị trí ẩm hơn, chẳng hạn một số chi tiết tủ bếp, nhà thiết kế có thể chọn dòng MDF được phân loại cho môi trường đó. MEDITE MR là một ví dụ: nhà sản xuất ghi sản phẩm theo MDF.H của EN 622-5 cho môi trường ẩm trong nhà. Với khoang tủ dưới chậu rửa, mặt phủ, đáy tủ, cạnh cắt và các lỗ khoan cùng tạo nên đường nước có thể đi vào lõi.

## Chọn cốt, bề mặt và cạnh cùng nhau

Với cánh tủ sơn, mặt MDF mộc tạo nền liền mạch cho lớp sơn. Thân tủ và đợt kệ có thể dùng tấm phủ sẵn để chọn màu, vân ngay từ đầu; cạnh cắt thường được dán chỉ, sơn hoặc khuất trong kết cấu. Vì vậy, cùng loại cốt có thể cho hình thức hoàn thiện khác nhau tùy bề mặt và cách xử lý cạnh.

Khi cần cắt hoặc CNC, đánh dấu mặt nhìn thấy, cạnh cần hoàn thiện, lỗ và rãnh trên bản vẽ. Xem thêm [ván MDF](/van-mdf/) và [MDF chống ẩm](/mdf-chong-am/) để tìm hiểu từng nhóm vật liệu.

### Nguồn kiến thức

[Composite Panel Association: MDF](https://www.compositepanel.org/products/medium-density-fiberboard/) mô tả cấu tạo ván sợi; CPA cũng phân biệt [ván dăm](https://www.compositepanel.org/products/particleboard/) và bề mặt [Melamine/TFL](https://www.compositepanel.org/products/decorative-surfaces/thermally-fused-laminates/). Phạm vi của một dòng cụ thể được nêu trong [MEDITE MR](https://mdfosb.com/en/products/medite-mr) và [datasheet](https://medite-smartply.files.svdcdn.com/production/files/MEDITE-MR-Datasheet-V12-0224.pdf).`,
  },
};

const articleFeaturedCaptions: Record<string, EditorialImageCaption> = {
  "chuan-bi-file-cnc": {
    text: "Ảnh minh họa máy CNC",
    credit: "",
  },
  "go-ghep-la-gi": {
    text: "Bề mặt tấm gỗ ghép cao su",
    credit: "",
  },
  "mdf-thuong-va-chong-am": {
    text: "MDF chống ẩm lõi xanh",
    credit: "",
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
