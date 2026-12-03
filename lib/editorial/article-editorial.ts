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
    featuredImageAlt: "Máy CNC đang gia công một tấm gỗ trong xưởng mộc",
    updatedAt: "2026-12-02",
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

## Một lượt rà file trước khi gửi

Mở tệp và kiểm tra một kích thước tổng thể; xem lại đơn vị đo; phóng lớn những góc có đường bao; xác nhận vị trí lỗ, rãnh và mặt gia công. Nếu có nhiều chi tiết, đối chiếu mã và số lượng với bản PDF. Cách rà này giúp phát hiện lỗi hình học dễ thấy trước khi người lập trình CAM bắt đầu thiết lập máy.

Trang [gia công CNC ván gỗ](/gia-cong-cnc/) mô tả dịch vụ hiện có của Tùng Phát. Khi gửi yêu cầu, có thể đính kèm tệp nguồn, PDF và ghi chú vật liệu, độ dày cùng số lượng chi tiết để đội ngũ hiểu đúng phạm vi công việc.

### Tài liệu tham khảo

[Autodesk Fusion: quy trình Manufacture](https://help.autodesk.com/view/fusion360/ENU/?guid=GUID-BEC5DEA9-AC3E-4FA8-998E-4AE8CD0D0B1E) giải thích bước lập trình gia công; tài liệu về [đơn vị bản vẽ AutoCAD](https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas%2Fdocumentation%2FACDLT%2F2014%2FENU%2Ffiles/GUID-A54B17F4-2EB5-4C62-A7C5-E3B2265FAB68-htm.html) mô tả cách đơn vị được lưu trong bản vẽ. Đây là hướng dẫn phần mềm, không phải danh sách định dạng hoặc thông số máy của Tùng Phát.`,
  },
  "go-ghep-la-gi": {
    title: "Gỗ ghép thanh là gì? Cấu tạo, phân loại, ưu nhược điểm và ứng dụng",
    excerpt: "Gỗ ghép thanh được tạo từ những thanh gỗ tự nhiên liên kết thành tấm. Cách ghép, loài gỗ và chất lượng bề mặt quyết định hình thức cũng như phạm vi sử dụng.",
    seoTitle: "Gỗ ghép thanh là gì? Cấu tạo và ứng dụng | Tùng Phát",
    seoDescription: "Tìm hiểu cấu tạo gỗ ghép thanh, ghép cạnh và finger joint, cách phân loại mặt gỗ, ưu nhược điểm và ứng dụng trong nội thất.",
    featuredImage: "/sanpham-media/go-ghep-cao-su.webp",
    featuredImageAlt: "Bề mặt tấm gỗ ghép cao su với các thanh gỗ và đường ghép rõ nét",
    updatedAt: "2026-12-02",
    body: `## Gỗ ghép thanh là gì?

Gỗ ghép thanh là tấm gỗ được tạo từ nhiều thanh gỗ tự nhiên liên kết với nhau bằng keo chuyên dụng. Các thanh chạy song song trên mặt tấm; khi nhìn gần có thể thấy đường ghép, thớ gỗ và những khác biệt tự nhiên về sắc độ. Vật liệu giữ được vẻ ngoài của gỗ thật nhưng có thể tạo thành mặt rộng từ những thanh gỗ nhỏ hơn.

Tên gọi “gỗ ghép” mô tả cách tạo tấm, không phải tên một loài gỗ. Nguyên liệu có thể là cao su, tràm, thông hoặc loại gỗ khác; mỗi dòng có màu, vân và cách phân hạng riêng.

## Cấu tạo của tấm gỗ ghép thanh

Một tấm thường gồm các thanh gỗ đã được xẻ, sấy và gia công cạnh, lớp keo tại bề mặt tiếp xúc, cùng các mối ghép nối đầu nếu nhà sản xuất cần nối thanh ngắn thành đoạn dài. Sau khi ép, hai mặt được bào phẳng và chà nhám để tạo độ dày đồng đều.

Trên mặt tấm, đường nối dài giữa hai thanh cho biết vị trí ghép cạnh. Một mối finger joint nằm dọc theo chiều dài của thanh sẽ tạo các đường răng lược nhỏ. Hai dấu ghép này có thể cùng xuất hiện trên một tấm: finger joint nối chiều dài thanh, còn ghép cạnh kết hợp nhiều thanh thành bề rộng.

![Các thanh gỗ xẻ được trưng bày trong xưởng mộc](/images/editorial/photography/wooden-boards-workshop.webp)

*Thanh gỗ xẻ trong xưởng mộc*

## Quy trình sản xuất gỗ ghép thanh

Người sản xuất bắt đầu bằng việc xẻ gỗ thành thanh có kích thước phù hợp, sau đó sấy và phân loại theo chất lượng. Độ ẩm, mắt gỗ, nứt đầu và sắc độ đều ảnh hưởng đến việc thanh nào được giữ lại, cắt ngắn hoặc xếp cùng một mặt.

Nếu thanh gỗ chưa đủ chiều dài, đầu thanh được phay răng lược, phủ keo và ép nối thành đoạn dài hơn. Những thanh đạt yêu cầu tiếp tục được bào cạnh, trải keo ở mặt ghép rồi xếp song song để tạo bề rộng tấm. Máy ép giữ các thanh sát nhau trong thời gian keo đóng rắn; công đoạn cuối thường gồm bào phẳng, chà nhám và kiểm tra kích thước.

![Thanh gỗ di chuyển trên dây chuyền sản xuất](/images/editorial/photography/wood-processing-conveyor.webp)

*Thanh gỗ trên dây chuyền sản xuất*

## Các phương pháp ghép gỗ phổ biến

### Ghép cạnh

Ghép cạnh nối cạnh dài của các thanh gỗ để tạo thành tấm rộng. Các thanh thường được xếp song song, nên vân gỗ chạy theo chiều dài tấm và đường ghép tạo những vệt thẳng giữa các thanh. Số thanh, chiều rộng thanh và cách sắp màu làm nên nhịp vân đặc trưng của từng mặt.

### Ghép nối đầu finger joint

Finger joint nối các đoạn gỗ theo chiều dài. Đầu mỗi đoạn được phay thành các răng lược đối xứng, bôi keo rồi ép ăn khớp với nhau. Cách nối này giúp tận dụng những đoạn gỗ ngắn đã qua chọn lọc; mối nối có thể nhìn thấy trên mặt hoặc cạnh tùy hướng đặt thanh và cách hoàn thiện.

Ghép cạnh và finger joint không phải hai lựa chọn loại trừ nhau. Một thanh gỗ có thể được nối finger joint trước, sau đó được ghép cạnh với các thanh khác để tạo thành panel.

## Phân loại gỗ ghép thanh theo chất lượng bề mặt

Chất lượng mặt thường được nhìn qua độ đồng đều của màu và vân, số lượng mắt gỗ, vết nứt, mối nối và khuyết tật đã xử lý. Tấm có mặt chọn kỹ thường có sắc độ liền hơn và ít dấu mắt lớn; mặt có nhiều mắt hoặc chênh màu tạo cảm giác mộc mạc, nhưng cần xem cách bố trí khi chi tiết để lộ nhiều trên đồ nội thất.

Mỗi nhà sản xuất có thể dùng ký hiệu cấp mặt riêng. Khi so hai tấm, hãy xem cùng một mặt và cùng mẫu phân hạng; chỉ nhìn chữ A, B hay C không đủ để kết luận nếu chưa biết quy ước của dòng hàng. Cạnh tấm cũng cho thấy thanh có liền suốt hay có nối đầu, trong khi mặt phẳng cho biết cách xếp vân và mức độ đồng màu.

## Phân loại theo loại gỗ

### Gỗ ghép cao su

Gỗ ghép cao su dùng các thanh gỗ cao su làm nguyên liệu. Những tấm thường gặp có tông sáng và bề mặt thể hiện rõ từng thanh; màu thực tế thay đổi theo phôi, cách chọn thanh và lớp hoàn thiện. Vật liệu được dùng cho mặt bàn, mặt kệ và các chi tiết nội thất cần giữ lại đường vân gỗ tự nhiên.

### Gỗ ghép tràm

Tấm ghép tràm được tạo từ các thanh gỗ tràm; diện mạo phụ thuộc loài, nguồn gỗ và cách phân loại phôi. Khi chọn bề mặt lộ thiên, nên quan sát mẫu tấm để xem sắc độ, mắt gỗ và đường nối có hợp với thiết kế hay không.

### Gỗ ghép thông

Gỗ thông thường có vân thớ dễ nhận ra và có thể xuất hiện mắt gỗ rõ. Những đặc điểm này tạo bề mặt giàu chi tiết, hợp với thiết kế muốn nhìn thấy chất gỗ mộc. Cách chọn thanh và xử lý mặt quyết định mức độ nổi bật của mắt gỗ trên từng tấm.

## Ưu điểm và hạn chế của gỗ ghép thanh

Gỗ ghép giữ lại màu sắc, thớ và cảm giác bề mặt của gỗ tự nhiên. Việc ghép nhiều thanh giúp tạo tấm rộng từ các phôi nhỏ; xưởng có thể bào, cắt và gia công tấm thành mặt bàn, kệ hoặc chi tiết tủ. Tùy thiết kế, mối ghép và sắc độ giữa các thanh có thể trở thành một phần của hình thức sản phẩm.

Bề mặt ghép không đồng nhất như ván công nghiệp: màu, mắt gỗ và đường nối thay đổi theo từng tấm. Gỗ cũng hút, nhả ẩm và thay đổi kích thước theo môi trường. Vì vậy, chi tiết rộng cần được thiết kế với liên kết và lớp hoàn thiện phù hợp; tiêu chuẩn dành cho gỗ ghép kết cấu không tự động áp dụng cho panel nội thất thông thường.

## Kích thước và độ dày

Khổ tấm và chiều dày được xác định theo dòng sản phẩm, kích thước thanh nguyên liệu và mục đích sử dụng. Nhiều nhà sản xuất cung cấp tấm để xưởng cắt tiếp thành chi tiết; quy cách có thể khác giữa gỗ cao su, tràm, thông và giữa các cơ sở sản xuất.

Khi thiết kế mặt bàn, cánh tủ hoặc kệ, kích thước tấm chỉ là một phần của bài toán. Chiều dài nhịp đỡ, vị trí liên kết, cạnh lộ và hướng thanh ảnh hưởng đến cấu tạo thành phẩm. Thông số đặt hàng nên lấy từ bảng quy cách của đúng dòng gỗ đang chọn.

## Ứng dụng của gỗ ghép thanh trong nội thất

Mặt bàn làm việc, bàn ăn và mặt kệ là những ứng dụng dễ thấy vì bề mặt rộng để lộ rõ đường vân và nhịp ghép. Tấm có thể được cắt theo hình chữ nhật, bo góc hoặc tạo biên dạng; cạnh để mộc, soi cạnh hay sơn phủ sẽ cho hình thức khác nhau.

Trong tủ và kệ, gỗ ghép có thể dùng cho cánh, mặt ngăn kéo, đợt kệ và vách trang trí. Với kệ dài, kết cấu đỡ và tải sử dụng cần được tính cùng độ dày; với cánh tủ, màu sắc và hướng thanh ảnh hưởng đến vẻ liền mạch giữa các cánh đặt cạnh nhau.

![Bàn làm việc và hệ tủ trong không gian nội thất](/images/editorial/photography/wooden-furniture-interior.webp)

*Bàn làm việc và hệ tủ trong không gian nội thất*

## Gỗ ghép thanh khác MDF và plywood thế nào?

| Vật liệu | Cấu tạo | Hình thức bề mặt và cạnh | Hạng mục thường gặp |
| --- | --- | --- | --- |
| Gỗ ghép thanh | Các thanh gỗ tự nhiên dán cạnh nhau; có thể có finger joint nối đầu | Thấy thớ gỗ, ranh giới thanh và mắt gỗ; cạnh cho biết lớp thanh | Mặt bàn, kệ, cánh và chi tiết nội thất để lộ vân |
| MDF | Sợi gỗ trộn với chất kết dính rồi ép thành tấm | Lõi sợi đồng đều hơn; mặt mộc phù hợp để sơn hoặc phủ | Cánh tủ sơn, chi tiết soi, thân tủ và vách trong nhà |
| Plywood | Các lớp veneer dán chồng, thường đổi hướng thớ giữa các lớp | Cạnh lộ từng lớp veneer | Thùng tủ, chi tiết cần cấu tạo lớp và các ứng dụng theo cấp ván |

### Nguồn kiến thức

[Solid Wood Panel của Holzforschung Austria](https://www.dataholz.eu/fileadmin/dataholz/media/baustoffe/Datenblaetter_en/swp_en_01.pdf) minh họa cấu tạo panel gỗ tự nhiên ghép thanh. [EN 13353:2022](https://www.nen.nl/en/nen-en-13353-2022-en-299256) phân loại yêu cầu cho các panel thuộc phạm vi tiêu chuẩn. [USDA Wood Handbook](https://research.fs.usda.gov/fpl/wood-handbook) trình bày đặc tính gỗ và sự thay đổi kích thước theo độ ẩm.`,
  },
  "mdf-thuong-va-chong-am": {
    title: "MDF thường và MDF chống ẩm: so sánh cấu tạo và ứng dụng",
    excerpt: "Hai loại ván đều có lõi sợi gỗ; dòng chống ẩm được sản xuất cho điều kiện ẩm nhất định, nhưng không phải ván chống nước.",
    seoTitle: "MDF thường và MDF chống ẩm khác nhau thế nào? | Tùng Phát",
    seoDescription: "So sánh MDF thường và MDF chống ẩm theo cấu tạo, môi trường sử dụng, bề mặt và cạnh ván để chọn vật liệu nội thất phù hợp.",
    featuredImage: "/sanpham-media/mdf-chong-am.webp",
    featuredImageAlt: "Tấm MDF chống ẩm phủ trắng, để lộ lõi màu xanh ở cạnh cắt",
    updatedAt: "2026-12-02",
    body: `## MDF là gì?

MDF là ván sợi gỗ được tạo từ sợi đã xử lý, chất kết dính và quá trình ép thành tấm. Lõi có cấu trúc tương đối đồng đều, mặt phẳng và dễ phủ sơn hoặc vật liệu trang trí. MDF thường và MDF chống ẩm cùng thuộc nhóm ván sợi; khác biệt nằm ở phân loại và công thức của từng dòng sản phẩm.

![Các tấm MDF với mặt phẳng và cạnh cốt ván lộ rõ](/sanpham-media/van-mdf.webp)

*Cạnh cốt và bề mặt tấm MDF*

## MDF thường và MDF chống ẩm khác nhau ở đâu?

MDF thường được chỉ định cho điều kiện khô trong nhà. Dòng MDF chống ẩm được thiết kế để làm việc trong môi trường ẩm hơn theo phân loại của nhà sản xuất. Chữ “chống ẩm” không có nghĩa tấm có thể ngâm nước hoặc để ngoài trời; nước đọng ở cạnh, lỗ khoan hay mối nối vẫn có thể làm hỏng chi tiết.

| Đặc điểm | MDF thường | MDF chống ẩm |
| --- | --- | --- |
| Môi trường sử dụng | Nội thất khô như tủ áo, bàn và vách trong phòng | Một số khu vực ẩm trong nhà theo phạm vi datasheet của sản phẩm |
| Lõi ván | Sợi gỗ ép với chất kết dính | Cùng cấu trúc ván sợi, dùng hệ sản phẩm được phân loại cho điều kiện ẩm |
| Màu cốt | Thường có màu gỗ hoặc nâu nhạt | Một số nhà sản xuất nhuộm lõi xanh để nhận diện dòng hàng |
| Sau khi cắt | Cạnh lộ lõi, có thể sơn hoặc dán cạnh | Cạnh cắt và lỗ khoan vẫn cần hoàn thiện theo thiết kế |

Màu xanh giúp nhận ra một số dòng MDF chống ẩm, nhưng thông tin quan trọng nằm trên nhãn và tài liệu kỹ thuật của sản phẩm. Ký hiệu và phạm vi sử dụng có thể khác giữa các nhà sản xuất.

## Cốt ván khác lớp phủ

Cốt MDF là phần lõi chịu hình dạng của tấm; bề mặt có thể để mộc, sơn hoặc phủ Melamine, Laminate, Veneer hay Acrylic. MFC thường dùng cốt ván dăm phủ Melamine, còn MDF phủ Melamine dùng cốt MDF. Cùng một mã màu bề mặt không có nghĩa hai tấm có cùng loại lõi.

## Chọn MDF theo vị trí sử dụng

MDF thường được dùng cho tủ áo, bàn làm việc, kệ và vách trong phòng khô. Lõi phẳng thuận tiện cho sơn phủ và gia công biên dạng; khi thiết kế kệ, chiều dài nhịp và cách đỡ vẫn ảnh hưởng đến độ võng bên cạnh độ dày tấm.

Ở những vị trí ẩm hơn, chẳng hạn một số chi tiết tủ bếp, hãy xem dòng MDF được nhà sản xuất phân loại cho điều kiện đó. Một sản phẩm như MEDITE MR được ghi theo MDF.H của EN 622-5 cho môi trường ẩm trong nhà; đây là phạm vi của dòng MEDITE MR, không phải quy tắc chung cho mọi tấm lõi xanh.

Khu vực dưới chậu rửa cần được thiết kế để tránh nước rò hoặc đọng ở đáy tủ. Chọn cốt phù hợp là một phần; mặt phủ, cạnh cắt, lỗ khoan và mối nối cũng cần được xử lý để hạn chế nước đi vào lõi.

## Chọn cốt, bề mặt và cạnh cùng nhau

Với cánh tủ sơn, mặt MDF mộc cho phép hoàn thiện liền mạch. Với thân tủ hoặc đợt kệ, ván phủ sẵn giúp chọn màu và vân ngay trên tấm. Cạnh cắt có thể được dán chỉ, sơn hoặc che trong kết cấu; phương án phụ thuộc cạnh nào lộ ra trong thành phẩm.

Khi cần cắt hoặc CNC, đánh dấu mặt nhìn thấy, cạnh cần hoàn thiện, lỗ và rãnh trên bản vẽ. Xem thêm [ván MDF](/van-mdf/) và [MDF chống ẩm](/mdf-chong-am/) để tìm hiểu từng nhóm vật liệu.

### Nguồn kiến thức

[Composite Panel Association: MDF](https://www.compositepanel.org/products/medium-density-fiberboard/) mô tả cấu tạo ván sợi; CPA cũng phân biệt [ván dăm](https://www.compositepanel.org/products/particleboard/) và bề mặt [Melamine/TFL](https://www.compositepanel.org/products/decorative-surfaces/thermally-fused-laminates/). Phạm vi của một dòng cụ thể được nêu trong [MEDITE MR](https://mdfosb.com/en/products/medite-mr) và [datasheet](https://medite-smartply.files.svdcdn.com/production/files/MEDITE-MR-Datasheet-V12-0224.pdf).`,
  },
};

const articleFeaturedCaptions: Record<string, EditorialImageCaption> = {
  "chuan-bi-file-cnc": {
    text: "Máy CNC đang gia công tấm gỗ",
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
