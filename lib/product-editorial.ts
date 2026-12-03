import type { ContentEntry } from "@/lib/content";
import { materialAdditionalSections, materialBodyOverrides } from "@/lib/content-overhaul";
import { extraMaterialGuidance } from "@/lib/material-wave2";
import type { ProductFrontmatter } from "@/lib/content-schema";
import { allMaterialCards, homeProductCards } from "@/lib/product-taxonomy";
import imageIndex from "@/data/product-image-index.json";
import productIntros from "@/data/product-intros.json";
import { cmsManagedMaterialSlugs } from "@/lib/product-ownership";
import { PUBLIC_SITE_URL } from "@/lib/site-domain";

export type MaterialEditorial = {
  intro: string;
  structure: string;
  applications: string[];
  applicationCopy?: string;
  selection: string;
  options: string;
  related: string[];
  catalogue?: string;
  references: string[];
};

// General material guidance, not a specification or a claim of current stock.
// Sources and the CMS merge policy are documented in docs/product-system/.
export const productEditorial: Record<string, MaterialEditorial> = {
  "van-mdf": {
    intro: productIntros["van-mdf" as keyof typeof productIntros],
    structure: "MDF được làm từ sợi gỗ ép với chất kết dính; HDF cũng là ván sợi nhưng thuộc nhóm có mật độ cao hơn. Mỗi loại có đặc điểm và cách sử dụng riêng, vì vậy nên trao đổi rõ loại ván khi đặt hàng. Bề mặt có thể hoàn thiện bằng Melamine, Laminate, Veneer hoặc sơn tùy dòng ván và nhu cầu.",
    applications: ["Thùng tủ, cánh tủ và kệ trong nhà","Bàn, vách trang trí và các chi tiết nội thất","Cắt ván, khoan và gia công CNC theo bản vẽ"],
    applicationCopy: "Cốt MDF có mặt phẳng và sợi mịn, thuận tiện cho cánh tủ sơn hoặc chi tiết soi. Tấm phủ sẵn có thể dùng cho thân tủ, bàn, kệ và vách; phần cắt lộ lõi cần được dán cạnh, sơn hoặc che trong kết cấu.",
    selection: "Vị trí sử dụng, kích thước chi tiết và khoảng đỡ đều ảnh hưởng đến việc chọn ván. Với khu vực có độ ẩm cao, nên hỏi dòng chống ẩm phù hợp và chú ý xử lý các cạnh sau khi cắt. Hãy kiểm tra thông tin của từng sản phẩm thay vì chỉ dựa vào màu sắc của tấm.",
    options: "Nếu đã có bản vẽ, hãy gửi kích thước, số lượng và loại mặt hoàn thiện mong muốn. Tùng Phát sẽ kiểm tra lựa chọn phù hợp, đồng thời trao đổi về phần cắt ván, CNC hoặc dán cạnh khi cần.",
    related: ["mdf-chong-am", "van-okal", "melamine"], references: ["egger-fibreboard", "medite-mr"],
  },
  "van-hdf": {
    intro: productIntros["van-hdf" as keyof typeof productIntros],
    structure: "HDF được ép từ sợi gỗ với mật độ cao hơn MDF. Bề mặt có thể để mộc, phủ hoặc kết hợp với các lớp hoàn thiện khác tùy dòng sản phẩm; tấm nền HDF và sàn HDF hoàn chỉnh vì thế là hai sản phẩm khác nhau.",
    applications: ["Tấm nền và chi tiết hoàn thiện dùng HDF","Lớp lõi trong một số sản phẩm sàn","Tấm trang trí theo thiết kế"],
    applicationCopy: "HDF có thể xuất hiện dưới dạng tấm nền hoặc là một lớp trong sản phẩm hoàn thiện như sàn. Với nội thất, ứng dụng phụ thuộc vào dạng tấm, độ dày, bề mặt và chỉ dẫn gia công của dòng sản phẩm.",
    selection: "Với chi tiết nội thất, quy cách tấm, lớp mặt và cạnh sau cắt quyết định cách dùng. Sàn HDF là một cụm nhiều lớp có hèm và bề mặt bảo vệ; ván HDF nền không tự có cấu tạo đó.",
    options: "Gửi tên dòng ván hoặc bản vẽ nếu đã có chỉ định. Nếu đang chọn vật liệu, hãy cho biết hạng mục, kích thước và bề mặt mong muốn để Tùng Phát kiểm tra trước khi báo giá.",
    related: ["van-mdf", "mdf-chong-am", "laminate"], references: ["egger-fibreboard"],
  },
  "mdf-chong-am": {
    intro: productIntros["mdf-chong-am" as keyof typeof productIntros],
    structure: "Ván vẫn có kết cấu từ sợi gỗ và chất kết dính; chống ẩm không đồng nghĩa với chịu được ngâm nước. Các ký hiệu LMR, MMR và HMR cần được đối chiếu theo từng hãng.",
    applications: ["Tủ bếp và tủ lưu trữ ở vị trí phù hợp","Cánh tủ, vách và chi tiết nội thất phủ trang trí","Chi tiết cắt hoặc gia công CNC theo bản vẽ"],
    applicationCopy: "MDF chống ẩm thường được chọn cho một số chi tiết tủ bếp hoặc tủ lưu trữ trong nhà có độ ẩm cao hơn phòng khô. Cánh, vách và chi tiết CNC vẫn dùng lớp phủ, cạnh hoàn thiện và cấu tạo lắp ráp phù hợp với vị trí của từng bộ phận.",
    selection: "Nên phân biệt khu vực khô với vị trí gần chậu rửa hoặc nơi có nguy cơ rò nước. Cạnh cắt, lỗ khoan và mối nối cần được hoàn thiện cẩn thận; những chỗ thường xuyên tiếp xúc với nước cần được xem xét riêng.",
    options: "Khi liên hệ, hãy gửi vị trí sử dụng, loại ván hoặc nhãn tấm nếu đã chọn, cùng mã màu và số lượng. Tùng Phát sẽ kiểm tra dòng hàng và trao đổi phần gia công theo yêu cầu.",
    related: ["van-mdf", "van-nhua-pvc", "van-mfc"], references: ["medite-mr"],
  },
  "van-okal": {
    intro: productIntros["van-okal" as keyof typeof productIntros],
    structure: "Ở cạnh tấm Okal có thể thấy các hạt dăm gỗ; đây là điểm khác với bề mặt sợi nhỏ của MDF. Ván có thể để mộc hoặc được hoàn thiện bằng lớp phủ phù hợp.",
    applications: ["Thùng tủ, bàn và kệ nội thất","Chi tiết dạng tấm cần phủ màu hoặc vân gỗ","Đồ nội thất có yêu cầu dán cạnh đồng bộ"],
    applicationCopy: "Ván dăm thường được dùng cho thùng tủ, bàn và đợt kệ khi cấu tạo dựa trên chi tiết phẳng. MFC có bề mặt Melamine hoàn thiện sẵn, còn ván dăm mộc có thể làm nền cho một lớp phủ khác; ở cả hai dạng, cạnh cắt được hoàn thiện theo thiết kế.",
    selection: "Ở thân tủ và đợt kệ, chiều dày, nhịp đỡ và vị trí bắt vít quyết định cách bố trí chi tiết. Ván dăm mộc thường được phủ hoặc che bằng vật liệu hoàn thiện; MFC có lớp Melamine sẵn và cạnh cắt được dán chỉ theo thiết kế.",
    options: "Bạn có thể gửi kích thước, số lượng và mã màu mong muốn. Nếu cần cắt ván hoặc dán cạnh, hãy ghi rõ các cạnh cần hoàn thiện để Tùng Phát kiểm tra và báo giá.",
    related: ["van-mdf", "melamine", "chi-nep-nhua"], references: ["egger-chipboard"],
  },
  "van-mfc": {
    intro: productIntros["van-mfc" as keyof typeof productIntros],
    structure: "MFC là cốt ván dăm phủ Melamine. Cạnh cắt cho thấy hạt dăm bên trong; mặt ván có sẵn màu hoặc vân trang trí. MDF phủ Melamine có thể trông tương tự ở mặt trước nhưng dùng cốt sợi.",
    applications: ["Thùng tủ áo và tủ lưu trữ","Bàn làm việc và kệ nội thất","Chi tiết cần phối mặt ván với chỉ cạnh"],
    applicationCopy: "Mặt Melamine hoàn thiện sẵn phù hợp với thùng tủ, cánh, bàn và kệ có hình dạng phẳng. Màu và hướng vân của các tấm có thể được sắp thống nhất trong cùng bộ nội thất; cạnh cắt thường dán chỉ để che cốt ván.",
    selection: "Mã màu và hướng vân tạo nên sự liền mạch giữa các cánh tủ; chỉ cạnh giúp che cốt ở đường cắt. Với đợt kệ dài, độ dày và khoảng đỡ đi cùng tải sử dụng, còn ván thường được chọn theo môi trường trong nhà.",
    options: "Bạn có thể tra mã trong catalogue rồi gửi mã màu, quy cách và số lượng. Nếu cần cắt và dán chỉ, gửi thêm kích thước chi tiết để Tùng Phát kiểm tra.",
    related: ["van-okal", "melamine", "chi-nep-nhua"], catalogue: "/catalogue/?group=melamine", references: ["egger-chipboard", "egger-melamine"],
  },
  "van-plywood": {
    intro: productIntros["van-plywood" as keyof typeof productIntros],
    structure: "Các lớp gỗ thường được xếp đổi hướng thớ trước khi ép. Plywood có thể dùng mặt mộc hoặc kết hợp với Melamine, Laminate và Veneer tùy sản phẩm. Loại gỗ, chất lượng lớp mặt và chất kết dính khác nhau giữa các dòng ván.",
    applications: ["Thùng tủ, kệ và các chi tiết nội thất","Làm nền phủ Veneer hoặc Laminate","Chi tiết để lộ cạnh nhiều lớp theo thiết kế"],
    applicationCopy: "Plywood được dùng làm thùng tủ, kệ và nền để phủ veneer hoặc laminate. Khi cạnh nhiều lớp được để lộ, các lớp veneer trở thành một nét của thiết kế; lớp phủ lại tạo bề mặt màu hoặc vân riêng cho mặt tấm.",
    selection: "Nếu cạnh nhiều lớp là một phần của thiết kế, đường xếp veneer và mặt tấm sẽ cùng tạo nên vẻ ngoài. Với thùng tủ hoặc kệ phủ mặt, chọn plywood theo cấp bề mặt, loại keo và điều kiện ghi trong tài liệu sản phẩm.",
    options: "Hãy gửi hạng mục, quy cách và yêu cầu về mặt ván khi cần tư vấn. Với ván đã phủ Melamine, nên ghi thêm mã màu, số mặt phủ và phần cạnh cần dán.",
    related: ["tam-veneer", "melamine", "laminate"], references: ["apa-plywood"],
  },
  "plywood-phu-melamine": {
    intro: productIntros["plywood-phu-melamine" as keyof typeof productIntros],
    structure: "Phần ván ép và lớp phủ là hai phần cần xem khi chọn sản phẩm. Loại này khác với ván dăm phủ Melamine và cũng khác ván ép phủ phim. Mỗi loại có cấu tạo và mục đích sử dụng riêng.",
    applications: ["Thùng tủ và kệ dùng ván ép phủ mặt","Chi tiết nội thất cần mặt màu hoàn thiện","Phối bề mặt ván với chỉ dán cạnh"],
    applicationCopy: "Tấm plywood phủ Melamine kết hợp cốt nhiều lớp với mặt màu hoàn thiện sẵn, phù hợp cho thùng tủ, kệ và chi tiết nội thất phẳng. Cạnh lộ lớp veneer hoặc được dán chỉ tùy cách thiết kế; mặt phủ tạo màu và vân cho bề mặt nhìn thấy.",
    selection: "Mặt Melamine tạo màu hoàn thiện, còn cạnh plywood để lộ các lớp veneer. Thiết kế có thể dán chỉ để đồng màu hoặc giữ cạnh nhiều lớp; phần nền và điều kiện sử dụng được ghi theo từng dòng ván.",
    options: "Gửi mã màu, số mặt cần phủ, quy cách và số lượng để Tùng Phát kiểm tra. Nếu có bản vẽ cắt hoặc yêu cầu dán cạnh, bạn có thể gửi kèm khi hỏi hàng.",
    related: ["van-plywood", "van-mfc", "melamine"], catalogue: "/catalogue/?group=melamine", references: ["apa-plywood", "egger-melamine"],
  },
  "go-ghep-cao-su": {
    intro: productIntros["go-ghep-cao-su" as keyof typeof productIntros],
    structure: "Tấm gỗ ghép cao su được tạo từ các thanh cao su tự nhiên; trên mặt nhìn thấy vân gỗ và các đường ghép chạy song song. Những thanh có thể khác nhau nhẹ về sắc độ và mắt gỗ, nên mặt bàn rộng thường chọn theo mẫu tấm thay vì chỉ dựa vào ảnh mã màu.",
    applications: ["Mặt bàn ăn, bàn làm việc và mặt kệ","Cánh tủ, mặt ngăn kéo và chi tiết để lộ vân","Vách trang trí hoặc sản phẩm cần giữ bề mặt gỗ tự nhiên"],
    applicationCopy: "Các thanh cao su ghép thành panel rộng dùng làm mặt bàn, mặt kệ, cánh tủ và chi tiết trang trí để lộ vân. Cạnh tấm có thể để mộc, bo hoặc soi; lớp hoàn thiện trong giữ lại màu và nhịp thanh tự nhiên.",
    selection: "Mặt bàn thường để lộ cả đường ghép và cạnh tấm, còn đợt kệ có thể cần xử lý cạnh theo cùng tông màu. Với nhiều cánh đặt cạnh nhau, xếp thanh cùng hướng giúp nhịp vân liền mạch; lớp dầu hoặc sơn trong giữ lại sắc độ tự nhiên của gỗ.",
    options: "Gửi kích thước mặt bàn hoặc danh sách chi tiết, số lượng và yêu cầu cạnh. Nếu có bản vẽ CNC, đánh dấu chiều vân và mặt nhìn thấy để trao đổi cách bố trí chi tiết trên tấm.",
    related: ["tam-veneer", "van-plywood", "van-mdf"], references: ["cms-rubberwood", "wood-handbook"],
  },
  "go-ghep-tram": {
    intro: productIntros["go-ghep-tram" as keyof typeof productIntros],
    structure: "Các thanh gỗ tràm được ghép cạnh thành tấm; chiều thanh, màu gỗ và mối nối thể hiện rõ trên mặt. Vân và mắt gỗ phụ thuộc phôi được chọn, nên hai tấm cùng tên vật liệu vẫn có thể khác diện mạo.",
    applications: ["Mặt bàn và mặt kệ","Cánh tủ hoặc chi tiết nội thất để lộ vân","Vách trang trí và các chi tiết cắt theo thiết kế"],
    applicationCopy: "Gỗ ghép tràm thường được gia công thành mặt bàn, kệ, cánh tủ và vách trang trí. Mặt tấm giữ lại sắc độ, mắt gỗ và đường ghép của các thanh; cạnh để lộ làm rõ cấu tạo panel.",
    selection: "Mặt tấm có thể để lộ mắt gỗ và chênh màu giữa các thanh, tạo vẻ mộc cho bàn, kệ và cánh tủ. Ở mặt rộng, hướng thanh và cạnh hoàn thiện ảnh hưởng nhiều đến bố cục; đợt kệ dài cần có khoảng đỡ phù hợp với tải sử dụng.",
    options: "Gửi kích thước, số lượng và ảnh mẫu nếu đã có thiết kế. Với chi tiết cần cắt hoặc CNC, thể hiện chiều thanh và mặt gia công trên bản vẽ.",
    related: ["go-ghep-cao-su", "tam-veneer", "van-plywood"], references: ["cms-acacia", "wood-handbook"],
  },
  "go-ghep": {
    intro: "Gỗ ghép thanh được tạo từ những thanh gỗ tự nhiên liên kết thành tấm rộng. Đường ghép, thớ gỗ và sắc độ của từng thanh vẫn hiện trên mặt, tạo nên vẻ riêng cho bàn, kệ và các chi tiết nội thất để lộ vân.",
    structure: "Một tấm gỗ ghép gồm các thanh gỗ đã gia công cạnh, keo tại bề mặt tiếp xúc và các mối nối đầu nếu cần nối phôi ngắn thành thanh dài. Ghép cạnh tạo bề rộng cho tấm; finger joint nối các đoạn gỗ theo chiều dài và có thể được dùng trong cùng một panel.",
    applications: ["Mặt bàn làm việc, bàn ăn và mặt kệ", "Cánh tủ, mặt ngăn kéo và vách trang trí", "Chi tiết nội thất cần để lộ thớ gỗ và cạnh tấm"],
    applicationCopy: "Mặt bàn và kệ thường để lộ cả đường ghép lẫn cạnh tấm, nên hướng thanh và cách hoàn thiện ảnh hưởng trực tiếp đến hình thức. Cánh tủ, mặt ngăn kéo và vách trang trí có thể dùng tấm ghép để giữ lại vân gỗ tự nhiên; các chi tiết đặt cạnh nhau thường được sắp cùng hướng để mặt nội thất liền mạch.",
    selection: "Gỗ ghép cao su và gỗ ghép tràm có các trang riêng để xem đặc điểm bề mặt và ứng dụng. Kích thước, cấp mặt và cách nối được công bố theo từng dòng sản phẩm; khi thiết kế mặt bàn hoặc kệ, chiều dày cần đi cùng chiều dài chi tiết, khoảng đỡ và kiểu liên kết.",
    options: "Đọc bài [Gỗ ghép thanh là gì?](/bai-viet/go-ghep-la-gi/) để xem cấu tạo, các phương pháp ghép, phân loại mặt và ví dụ kích thước được nêu theo từng tài liệu.",
    related: ["go-ghep-cao-su", "go-ghep-tram"], references: ["wood-panel-dataholz", "wood-handbook"],
  },
  "melamine": {
    intro: productIntros["melamine" as keyof typeof productIntros],
    structure: "Bề mặt Melamine thường được tạo từ giấy trang trí tẩm nhựa rồi ép lên tấm ván phù hợp. Ván bên dưới có thể là MDF, ván dăm hoặc loại khác tùy sản phẩm. Cùng một màu nhìn bên ngoài vẫn cần chọn rõ loại ván và cách hoàn thiện cạnh.",
    applications: ["Cánh tủ, thùng tủ và kệ nội thất","Mặt bàn và vách trang trí","Phối màu mặt ván với chỉ dán cạnh"],
    applicationCopy: "Melamine hoàn thiện sẵn mặt cánh, thùng tủ, đợt kệ và bàn. Bảng màu rộng giúp phối các mảng phẳng trong cùng căn phòng; chỉ cạnh che lõi và hoàn thiện mép sau khi cắt.",
    selection: "Màu, hướng vân và độ nhám thể hiện rõ trên từng cánh tủ; chỉ cạnh được phối theo mã mặt để đường viền hài hòa. Ở nơi có độ ẩm cao hơn phòng khô, loại cốt, cạnh và mối nối cùng ảnh hưởng đến cách hoàn thiện tấm.",
    options: "Bạn có thể tra mã màu trong catalogue và gửi mã cùng quy cách, số lượng. Tùng Phát sẽ kiểm tra loại ván, mặt phủ và chỉ cạnh phù hợp trước khi báo giá.",
    related: ["van-okal", "van-mdf", "chi-nep-nhua"], catalogue: "/catalogue/?group=melamine", references: ["egger-melamine"],
  },
  "laminate": {
    intro: productIntros["laminate" as keyof typeof productIntros],
    structure: "Tấm Laminate gồm nhiều lớp vật liệu được ép với nhau; dòng HPL được sản xuất dưới nhiệt và áp lực cao. Khác với Melamine ép trực tiếp lên ván, Laminate thường được dán lên bề mặt nền bằng phương pháp phù hợp.",
    applications: ["Mặt bàn và quầy nội thất","Cánh tủ, vách và tấm trang trí","Các chi tiết cần phối màu mặt và cạnh"],
    applicationCopy: "Laminate được dùng trên mặt bàn, quầy, cánh và vách trang trí. Tấm bề mặt được liên kết với nền theo quy trình của từng dòng; cạnh và mối nối có thể phối màu hoặc tạo điểm nhấn riêng.",
    selection: "Mặt bàn, quầy và cánh tủ có thể dùng Laminate theo màu, vân và độ nhám của từng dòng. Cạnh, mối nối và lỗ khoét được thiết kế cùng lớp nền; với chi tiết cong, bán kính uốn được nêu trong tài liệu của dòng tấm.",
    options: "Gửi mã Laminate, loại ván nền, kích thước và yêu cầu hoàn thiện để được tư vấn. Nếu có bản vẽ, hãy đánh dấu những mặt nhìn thấy và các cạnh cần xử lý.",
    related: ["melamine", "van-plywood", "chi-nep-nhua"], catalogue: "/catalogue/?group=laminate", references: ["egger-laminate"],
  },
  "acrylic": {
    intro: productIntros["acrylic" as keyof typeof productIntros],
    structure: "Trong sản phẩm nội thất, lớp Acrylic được kết hợp với một tấm nền phù hợp. Chất lượng mặt hoàn thiện còn phụ thuộc độ phẳng của tấm nền và cách xử lý cạnh. Bề mặt Acrylic nội thất không nên nhầm với mọi loại tấm mica dùng trong quảng cáo.",
    applications: ["Cánh tủ và mặt ngăn kéo","Tấm trang trí trong nhà","Chi tiết phối mặt bóng và chỉ cạnh đồng màu"],
    applicationCopy: "Acrylic thường xuất hiện trên cánh tủ, mặt ngăn kéo và mảng trang trí cần mặt bóng hoặc mờ liền. Độ phẳng của cốt, đường cạnh và tay nắm ảnh hưởng rõ đến hình thức của những bề mặt phản chiếu.",
    selection: "Ánh sáng cửa sổ và đèn phòng phản chiếu trên mặt bóng, khiến độ phẳng của cánh dễ nhận ra; mặt mờ cho hiệu ứng dịu hơn. Vị trí tay nắm và cách vệ sinh cũng ảnh hưởng đến dấu tay và vết xước nhìn thấy trên cánh.",
    options: "Gửi mã màu, loại ván nền, kích thước và số lượng khi hỏi hàng. Nếu cần hoàn thiện cạnh, hãy cho biết yêu cầu để Tùng Phát kiểm tra phương án gia công.",
    related: ["van-mdf", "melamine", "chi-nep-nhua"], catalogue: "/catalogue/?group=acrylic", references: ["rehau-acrylic"],
  },
  "tam-veneer": {
    intro: productIntros["tam-veneer" as keyof typeof productIntros],
    structure: "Veneer có loại tự nhiên và loại tái cấu trúc, với màu và cách thể hiện vân khác nhau. Sau khi phủ lên ván, bề mặt thường được sơn hoặc hoàn thiện theo yêu cầu. Tấm Veneer rời và ván đã phủ Veneer là hai sản phẩm cần phân biệt khi đặt hàng.",
    applications: ["Cánh tủ, mặt bàn và vách trang trí","Nội thất cần bề mặt có vân gỗ","Chi tiết cần phối hướng vân giữa các mặt"],
    applicationCopy: "Veneer phủ lên cánh tủ, mặt bàn và vách để đưa vân gỗ lên nền ván ổn định. Các lá veneer được nối thành mảng; cách sắp vân quyết định vẻ liền mạch của cánh lớn hoặc nhiều chi tiết đặt cạnh nhau.",
    selection: "Với cánh tủ đặt cạnh nhau, hướng lá và vị trí nối quyết định dòng vân chạy qua cả bộ cánh. Lớp sơn phủ làm thay đổi độ bóng và sắc độ, nên mẫu hoàn thiện thể hiện gần nhất diện mạo sau khi lắp.",
    options: "Hãy cho biết bạn cần lá Veneer hay ván đã phủ, loại ván nền và số mặt cần hoàn thiện. Nếu có bản vẽ cắt, đánh dấu chiều vân và mặt sử dụng để trao đổi với Tùng Phát.",
    related: ["van-plywood", "van-mdf", "go-ghep-cao-su"], catalogue: "/catalogue/thanh-thuy/veneer/", references: ["wood-handbook", "thanh-thuy-veneer"],
  },
  "pvc-film-pet": {
    intro: productIntros["pvc-film-pet" as keyof typeof productIntros],
    structure: "Hai loại màng có vật liệu và cách gia công khác nhau. PVC Film hay PET không phải là ván nhựa dạng tấm; khi chọn cần xem tên dòng sản phẩm, màu sắc và hướng dẫn gia công tương ứng.",
    applications: ["Bề mặt cánh tủ và ngăn kéo","Chi tiết trang trí nội thất","Phối màu theo catalogue nhà cung cấp"],
    applicationCopy: "PVC Film và PET được dùng làm bề mặt trang trí cho cánh tủ, mặt ngăn kéo và một số chi tiết nội thất. Màu, độ bóng và nền ván đi theo cấu hình của từng dòng màng; biên dạng cánh quyết định cách tạo hình và hoàn thiện mép.",
    selection: "Màu và mặt sau của màng cần đi cùng nền ván mà nhà sản xuất quy định. Trên cánh có rãnh hoặc góc bo, biên dạng và bán kính tạo hình ảnh hưởng đến độ bám của màng và đường hoàn thiện ở mép.",
    options: "Bạn có thể gửi mã catalogue cùng kích thước, số lượng và bản vẽ. Tùng Phát sẽ kiểm tra lựa chọn phù hợp trước khi trao đổi báo giá.",
    related: ["acrylic", "melamine", "van-nhua-pvc"], catalogue: "/catalogue/thanh-thuy/pvc/", references: ["thanh-thuy-pvc"],
  },
  "van-nhua-pvc": {
    intro: productIntros["van-nhua-pvc" as keyof typeof productIntros],
    structure: "Ván nhựa PVC có thành phần và cấu tạo khác với ván gỗ; một số dòng có cấu trúc xốp. Sản phẩm này cũng khác với PVC Film là màng trang trí. Độ cứng, cách bắt vít và đặc điểm sử dụng cần xem theo từng loại tấm.",
    applications: ["Chi tiết nội thất có yêu cầu dùng ván nhựa","Tấm trang trí và trưng bày","Chi tiết cắt, khoan theo khả năng của từng loại tấm"],
    applicationCopy: "Tấm PVC có thể được dùng cho chi tiết nội thất hoặc hạng mục trang trí khi cấu tạo của dòng ván phù hợp với cách bắt vít và tải sử dụng. Tấm đặc và lõi xốp được gia công khác nhau; kích thước cánh và khoảng đỡ cần tính theo độ cứng của tấm.",
    selection: "Cánh và kệ PVC cần được thiết kế theo độ dày, nhịp đỡ và vị trí bản lề của đúng loại tấm. Tấm đặc và tấm lõi xốp giữ vít khác nhau; gần bếp hoặc cửa sổ, phạm vi nhiệt độ của dòng sản phẩm cũng ảnh hưởng đến vị trí lắp.",
    options: "Gửi hạng mục, kích thước, số lượng và mẫu bề mặt mong muốn. Nếu đã có tên dòng sản phẩm hoặc ảnh nhãn, bạn có thể gửi kèm để Tùng Phát kiểm tra.",
    related: ["mdf-chong-am", "melamine", "chi-nep-nhua"], references: ["palram-pvc"],
  },
  "chi-nep-nhua": {
    intro: productIntros["chi-nep-nhua" as keyof typeof productIntros],
    structure: "Chỉ cạnh là dải vật liệu được dán lên mép tấm để che phần lõi sau khi cắt và hoàn thiện đường viền. Màu, vân, độ bóng cùng khổ chỉ tạo nên hình thức của cạnh khi nhìn trực diện hoặc nghiêng.",
    applications: ["Dán cạnh cánh tủ và thùng tủ","Hoàn thiện cạnh bàn, kệ và các tấm ván","Phối chỉ với bề mặt màu hoặc vân gỗ"],
    applicationCopy: "Chỉ cạnh hoàn thiện các mép lộ của cánh tủ, thùng tủ, bàn và đợt kệ. Dải chỉ có thể đi cùng màu mặt ván hoặc tạo viền tương phản; đường chỉ gọn giúp cạnh tấm sẵn sàng cho lắp ráp và sử dụng.",
    selection: "Chọn khổ chỉ theo độ dày tấm và phối màu dưới cùng ánh sáng để mặt với cạnh trông liền nhau. Với cạnh cong, biên dạng và phương pháp dán quyết định cách chỉ ôm theo tấm.",
    options: "Gửi mã màu hoặc ảnh mẫu, kích thước chi tiết và các cạnh cần dán. Tùng Phát sẽ kiểm tra chỉ phù hợp và trao đổi phần gia công theo yêu cầu.",
    related: ["van-okal", "melamine", "laminate"], references: ["rehau-edgeband"],
  },
};

export function getMaterialEditorial(slug: string) {
  return productEditorial[slug];
}

const materialSectionLabels: Record<string, { structure: string; applications: string; selection: string }> = {
  "van-mdf": { structure: "Cốt MDF và lớp hoàn thiện", applications: "Cánh tủ, kệ và chi tiết dùng MDF", selection: "MDF theo vị trí khô và khu vực ẩm" },
  "van-hdf": { structure: "Ván HDF và các dạng hoàn thiện", applications: "HDF trong tấm nền và sản phẩm hoàn thiện", selection: "Phân biệt ván HDF với sàn HDF" },
  "mdf-chong-am": { structure: "Cấu tạo của MDF chống ẩm", applications: "MDF chống ẩm trong nội thất", selection: "Bề mặt và cạnh ván trong khu vực dễ ẩm" },
  "van-okal": { structure: "Ván dăm nhìn từ mặt cắt", applications: "Ván dăm trong thân tủ và kệ", selection: "Chọn ván mộc hay ván phủ Melamine" },
  "van-mfc": { structure: "Cốt ván dăm và lớp Melamine", applications: "MFC trong tủ, kệ và bàn", selection: "Phối màu mặt ván với chỉ cạnh" },
  "van-plywood": { structure: "Các lớp veneer trong plywood", applications: "Plywood trong kết cấu nội thất", selection: "Chọn mặt và cạnh plywood theo thiết kế" },
  "plywood-phu-melamine": { structure: "Cốt plywood kết hợp mặt Melamine", applications: "Plywood phủ Melamine trong nội thất", selection: "Mặt phủ sẵn và cạnh nhiều lớp" },
  "go-ghep-cao-su": { structure: "Vân gỗ và đường ghép cao su", applications: "Mặt bàn, kệ và cánh gỗ ghép", selection: "Sắp thanh theo mặt nhìn thấy" },
  "go-ghep-tram": { structure: "Màu gỗ và cách sắp thanh tràm", applications: "Gỗ ghép tràm trong đồ nội thất", selection: "Tính hướng thanh và cạnh tấm" },
  "melamine": { structure: "Lớp Melamine trên cốt ván", applications: "Mặt phủ Melamine trong tủ và kệ", selection: "Màu ván, hướng vân và chỉ cạnh" },
  "laminate": { structure: "Các lớp của bề mặt Laminate", applications: "Laminate trên bàn, quầy và cánh tủ", selection: "Chọn tấm rời hay ván đã phủ" },
  "acrylic": { structure: "Acrylic trên cốt ván nội thất", applications: "Bề mặt Acrylic trong thiết kế tủ", selection: "Màu, độ bóng và cạnh Acrylic" },
  "tam-veneer": { structure: "Lá veneer và nền ván", applications: "Veneer trong cánh tủ và vách", selection: "Hướng vân và cách nối lá veneer" },
  "pvc-film-pet": { structure: "Màng PVC Film, PET và nền ván", applications: "Màng trang trí trên cánh và ngăn kéo", selection: "Màu màng, mặt sau và biên dạng cánh" },
  "van-nhua-pvc": { structure: "Tấm PVC đặc và lõi xốp", applications: "Ván nhựa PVC trong nội thất", selection: "Độ cứng, liên kết và khoảng đỡ" },
  "chi-nep-nhua": { structure: "Chỉ cạnh và phần lõi tấm ván", applications: "Chỉ dán cạnh bàn, kệ và cánh tủ", selection: "Màu chỉ, độ dày và hình dáng cạnh" },
};

/** One public record per slug. CMS owns visibility and lifecycle for existing records;
 * this versioned catalogue owns the reviewed educational copy and representative image.
 * Missing CMS records are material-family guides, never inventory/SKU offers.
 */
export function mergeProductEditorial(cmsProducts: ContentEntry<ProductFrontmatter>[]): ContentEntry<ProductFrontmatter>[] {
  const bySlug = new Map(cmsProducts.map((product) => [product.slug, product]));
  const cmsManaged = new Set<string>(cmsManagedMaterialSlugs);
  for (const original of allMaterialCards) {
    const card = homeProductCards.find((item) => item.id === original.id) ?? original;
    const slug = card.href.replace(/^\//u, "").replace(/\/$/u, "");
    const editorial = productEditorial[slug];
    if (!editorial) throw new Error(`Missing material editorial: ${slug}`);
    const cms = bySlug.get(slug);
    if (cmsManaged.has(slug) && !cms) continue;
    const image = imageIndex[slug as keyof typeof imageIndex];
    const headings = materialSectionLabels[slug];
    if (!headings) throw new Error(`Missing material section headings: ${slug}`);
    const body = [
      `## ${headings.structure}`, editorial.structure,
      `## ${headings.applications}`, editorial.applicationCopy ?? editorial.applications.map((item) => `- ${item}`).join("\n"),
      `## ${headings.selection}`, editorial.selection,
      ...(materialAdditionalSections[slug] ? [materialAdditionalSections[slug]] : []),
      ...(extraMaterialGuidance[slug] ? [extraMaterialGuidance[slug]] : []),
    ].join("\n\n");
    bySlug.set(slug, {
      ...(cms ?? {}),
      title: card.title, slug,
      category: card.group === "surface" ? "Bề mặt trang trí" : card.group === "accessory" ? "Vật tư hoàn thiện" : "Ván và vật liệu",
      materialType: card.title,
      supplier: "", dimensions: [], thicknesses: [], surfaces: [], standards: [],
      applications: editorial.applications,
      advantages: [original.description], limitations: ["Chọn theo tài liệu của đúng dòng hàng, điều kiện sử dụng và cách hoàn thiện."],
      orderingSteps: ["Gửi hạng mục, loại vật liệu, quy cách và số lượng cần hỏi.", "Gửi mã hoặc ảnh mẫu bề mặt, bản vẽ và yêu cầu gia công nếu có.", "Tùng Phát kiểm tra dòng hàng và trao đổi lựa chọn trước khi báo giá."],
      excerpt: card.description, featuredImage: card.image || cms?.featuredImage || "", featuredImageAlt: card.alt || cms?.featuredImageAlt || "",
      gallery: image?.gallery.length ? image.gallery.map((item) => item.image) : cms?.gallery ?? [],
      video: cms?.video ?? "", catalogue: cms?.catalogue ?? "", ogImage: card.image || cms?.ogImage || "",
      status: cms?.status ?? "guide", quoteCta: "Gửi yêu cầu báo giá",
      publishedAt: cms?.publishedAt ?? "2026-11-03", updatedAt: cms?.updatedAt && cms.updatedAt > "2026-12-02" ? cms.updatedAt : "2026-12-03",
      draft: cms?.draft ?? false, featured: cms?.featured ?? false,
      seoTitle: `${card.title} | Đặc điểm và tư vấn | Tùng Phát`,
      seoDescription: slug === "acrylic"
        ? "Tìm hiểu bề mặt Acrylic, ván nền, cạnh, ưu nhược điểm và cách so sánh với Melamine, Laminate trước khi chọn vật liệu."
        : slug === "van-mdf"
          ? "Tìm hiểu cấu tạo ván MDF, cách chọn ván nền và bề mặt, lưu ý chịu ẩm, khoảng đỡ, gia công và kiểm tra quy cách."
          : `${original.description} Liên hệ Tùng Phát để tư vấn và kiểm tra quy cách.`,
      canonical: cms?.canonical || `${PUBLIC_SITE_URL}/${slug}/`, noindex: cms?.noindex ?? false,
      faq: [], relatedArticles: cms?.relatedArticles ?? [], body: materialBodyOverrides[slug] ?? body,
      sourcePath: cms?.sourcePath ?? `catalogue-editorial://${slug}`,
      mediaMetadata: image?.image ? { featuredImage: { width: image.width, height: image.height, type: "image/webp" }, ogImage: { width: image.width, height: image.height, type: "image/webp" } } : cms?.mediaMetadata,
    });
  }
  const goGhep = bySlug.get("go-ghep");
  if (goGhep) {
    const editorial = productEditorial["go-ghep"];
    bySlug.set("go-ghep", {
      ...goGhep,
      title: "Gỗ ghép thanh tại Thủ Đức",
      category: "Ván và vật liệu",
      materialType: "Gỗ ghép thanh",
      excerpt: "Tìm hiểu cấu tạo gỗ ghép thanh, các dòng cao su và tràm, cùng ứng dụng làm mặt bàn, kệ, cánh tủ và chi tiết nội thất.",
      featuredImage: "/sanpham-media/go-ghep-cao-su.webp",
      featuredImageAlt: "Tấm gỗ ghép cao su với các thanh gỗ và đường ghép cạnh",
      ogImage: "/sanpham-media/go-ghep-cao-su.webp",
      applications: editorial.applications,
      faq: [],
      updatedAt: "2026-12-03",
      body: materialBodyOverrides["go-ghep"] ?? goGhep.body,
    });
  }
  return [...bySlug.values()];
}
