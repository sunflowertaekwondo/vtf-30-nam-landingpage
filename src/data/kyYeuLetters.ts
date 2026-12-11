// Nội dung lấy từ "Kỷ yếu 30 năm Liên đoàn Taekwondo Việt Nam 1996 - 2026". Chỉ sửa lỗi chính tả rõ ràng, không đổi nội dung.
export interface KyYeuLetter {
  org: string; author: string; title: string; subtitle: string; portrait: string; logo: string;
  greeting: string; paragraphs: string[]; closing: string; signature: string[];
}

export type KyYeuLetterId = 'wt' | 'atu' | 'atf';

export const KY_YEU_LETTERS: Record<KyYeuLetterId, KyYeuLetter> = {
  "wt": {
    "org": "Liên đoàn Taekwondo Thế giới (World Taekwondo – WT)",
    "author": "Chungwon Choue – Chủ tịch WT",
    "title": "Thư Chúc Mừng",
    "subtitle": "Nhân kỷ niệm 30 năm thành lập Liên đoàn Taekwondo Việt Nam",
    "portrait": "/images/ky-yeu/thu-wt-chungwon-choue.jpg",
    "logo": "/images/logos/logo-world-taekwondo.jpg",
    "greeting": "Kính gửi: ÔNG TRƯƠNG NGỌC ĐỂ, Chủ tịch Liên đoàn Taekwondo Việt Nam",
    "paragraphs": [
      "Thay mặt Liên đoàn Taekwondo Thế giới và đại gia đình Taekwondo toàn cầu, tôi rất vui mừng gửi lời chúc mừng nồng nhiệt nhất tới Liên đoàn Taekwondo Việt Nam (VTF) nhân dịp kỷ niệm 30 năm thành lập.",
      "Trong ba thập niên qua, Liên đoàn Taekwondo Việt Nam đã có những đóng góp đáng kể cho sự phát triển của môn Taekwondo, bồi dưỡng nhiều thế hệ vận động viên và lan tỏa những giá trị của môn thể thao này trên khắp Việt Nam.",
      "Dịp kỷ niệm năm nay càng thêm ý nghĩa khi năm 2026 cũng đánh dấu 20 năm Ngày Taekwondo. Ngày Taekwondo được chính thức xác lập tại Đại hội đồng Liên đoàn Taekwondo Thế giới tổ chức ở Thành phố Hồ Chí Minh, Việt Nam, năm 2006, nhằm kỷ niệm quyết định của Ủy ban Olympic Quốc tế (IOC) đưa Taekwondo trở thành môn thể thao chính thức của Thế vận hội Olympic. Đây vẫn là một trong những dấu ấn lâu dài mà Việt Nam để lại cho Liên đoàn Taekwondo Thế giới và đại gia đình Taekwondo toàn cầu.",
      "Tôi xin bày tỏ sự trân trọng chân thành tới Chủ tịch Trương Ngọc Để, ban lãnh đạo Liên đoàn và toàn thể gia đình Taekwondo Việt Nam vì sự tận tâm, gắn bó và những đóng góp dành cho môn thể thao của chúng ta. Trong khi cùng nhau kỷ niệm những dấu mốc ý nghĩa này với khẩu hiệu năm 2026 của Liên đoàn Taekwondo Thế giới - “Tái sinh, Cùng nhau” - tôi hy vọng lễ kỷ niệm sẽ không chỉ tôn vinh 30 năm thành tựu đáng tự hào, mà còn mở ra một chương mới đầy triển vọng cho Taekwondo tại Việt Nam. Cùng nhau, chúng ta sẽ tiếp tục đưa Taekwondo tiến lên và xây dựng một tương lai vững mạnh hơn cho các thế hệ mai sau.",
      "Một lần nữa, xin chúc mừng Liên đoàn Taekwondo Việt Nam nhân cột mốc đáng nhớ này. Kính chúc Liên đoàn tiếp tục gặt hái nhiều thành công trong những năm tới."
    ],
    "closing": "Trân trọng./.",
    "signature": [
      "Chủ tịch WT",
      "Ông Chungwon Choue"
    ]
  },
  "atu": {
    "org": "Liên đoàn Taekwondo châu Á (ATU)",
    "author": "Kim Sang Jin – Chủ tịch ATU",
    "title": "Thư Chúc Mừng",
    "subtitle": "Nhân kỷ niệm 30 năm thành lập Liên đoàn Taekwondo Việt Nam (1996-2026)",
    "portrait": "/images/ky-yeu/thu-atu-kim-sang-jin.jpg",
    "logo": "/images/logos/logo-atu.jpg",
    "greeting": "",
    "paragraphs": [
      "Thay mặt Liên đoàn Taekwondo châu Á, tôi xin gửi lời chúc mừng chân thành đến Liên đoàn Taekwondo Việt Nam nhân dịp kỷ niệm 30 năm thành lập.",
      "Trong ba thập niên qua, Liên đoàn Taekwondo Việt Nam đã góp phần thúc đẩy Taekwondo phát triển ổn định tại Việt Nam và luôn là thành viên tích cực của Liên đoàn Taekwondo châu Á. Kỷ niệm này là một dấu mốc ý nghĩa, ghi nhận sự tận tâm và nỗ lực của nhiều vận động viên, huấn luyện viên, trọng tài, cán bộ và tình nguyện viên đã chung tay hỗ trợ sự phát triển của Taekwondo tại Việt Nam.",
      "Tôi cũng xin bày tỏ sự trân trọng chân thành tới Liên đoàn Taekwondo Việt Nam vì đã liên tục hỗ trợ đăng cai các sự kiện lớn của Liên đoàn Taekwondo châu Á. Việt Nam đã đón tiếp đại gia đình Taekwondo châu Á và tổ chức Giải vô địch Taekwondo châu Á tại Thành phố Hồ Chí Minh vào các năm 1998, 2012 và 2018, cũng như tại Đà Nẵng năm 2024. Việt Nam còn đăng cai Giải vô địch Taekwondo trẻ và thiếu niên châu Á tại Thành phố Hồ Chí Minh vào các năm 2003, 2012 và 2022, cùng Giải vô địch Taekwondo mở rộng châu Á tại Thành phố Hồ Chí Minh năm 2019. Chúng tôi chân thành trân trọng sự cam kết bền bỉ của Việt Nam trong việc hỗ trợ Taekwondo châu Á thông qua tổ chức những sự kiện quan trọng này trong nhiều năm qua.",
      "Taekwondo không chỉ là một môn thể thao. Môn võ này dạy con người sự lễ phép, tôn trọng, kiên trì và tinh thần hòa hợp, đồng thời giúp người trẻ xây dựng nhân cách vững vàng và sự tự tin. Tôi hy vọng Liên đoàn Taekwondo Việt Nam sẽ tiếp tục truyền cảm hứng cho các thế hệ tương lai và phối hợp với Liên đoàn Taekwondo châu Á để tăng cường tình hữu nghị, hợp tác và phát triển Taekwondo trên khắp châu Á.",
      "Một lần nữa, xin chúc mừng Liên đoàn Taekwondo Việt Nam nhân kỷ niệm 30 năm thành lập. Kính chúc Liên đoàn tiếp tục thành công trong những năm tới."
    ],
    "closing": "Trân trọng./.",
    "signature": [
      "Chủ tịch Liên đoàn Taekwondo châu Á",
      "Ông Kim Sang Jin"
    ]
  },
  "atf": {
    "org": "Liên đoàn Taekwondo Đông Nam Á",
    "author": "Manuel Monsour Del Rosario III – Chủ tịch",
    "title": "Thông điệp của Chủ tịch Liên đoàn Taekwondo Đông Nam Á",
    "subtitle": "Nhân kỷ niệm 30 năm thành lập Liên đoàn Taekwondo Việt Nam",
    "portrait": "/images/ky-yeu/thu-atf-del-rosario.jpg",
    "logo": "/images/ky-yeu/logo-atf.jpg",
    "greeting": "",
    "paragraphs": [
      "Thay mặt Liên đoàn Taekwondo Đông Nam Á và gia đình Taekwondo khu vực Đông Nam Á, tôi xin gửi lời chúc mừng nồng nhiệt nhất đến Liên đoàn Taekwondo Việt Nam nhân dịp kỷ niệm 30 năm thành lập.",
      "Trong ba thập niên qua, Liên đoàn Taekwondo Việt Nam (VTF) đã có nhiều đóng góp quý báu cho sự phát triển của Taekwondo tại Việt Nam và trên toàn khu vực, đồng thời củng cố tình hữu nghị, đoàn kết và hợp tác giữa các quốc gia ASEAN.",
      "Tôi ghi nhận và đánh giá cao sự lãnh đạo của Chủ tịch Trương Ngọc Để cùng Liên đoàn Taekwondo Việt Nam, cũng như sự cam kết bền bỉ của Liên đoàn đối với sự phát triển của Taekwondo.",
      "Mong rằng dấu mốc ý nghĩa này sẽ tiếp thêm động lực để VTF đạt được những thành tựu lớn hơn nữa và tiếp tục gìn giữ, phát huy di sản đáng tự hào cho các thế hệ mai sau.",
      "Chúc mừng Liên đoàn Taekwondo Việt Nam nhân kỷ niệm 30 năm thành lập!"
    ],
    "closing": "Với lời chúc mừng nồng nhiệt và sự kính trọng sâu sắc./.",
    "signature": [
      "Chủ tịch",
      "Ông Manuel Monsour Del Rosario III"
    ]
  }
};

// Thư của Cục trưởng Cục TDTT Việt Nam, bản in trong kỷ yếu.
export const CUC_TDTT_LETTER: string[] = [
  "Nhân dịp kỷ niệm 30 năm thành lập Liên đoàn Taekwondo Việt Nam (22/12/1996 - 22/12/2026), thay mặt Lãnh đạo Cục Thể dục thể thao Việt Nam, Ủy ban Olympic Việt Nam và với tình cảm cá nhân, tôi thân ái gửi tới Liên đoàn Taekwondo Việt Nam, các thế hệ lãnh đạo, cán bộ, huấn luyện viên, trọng tài, vận động viên, hội viên và những người đã, đang đóng góp cho sự phát triển của Taekwondo Việt Nam lời chúc mừng tốt đẹp nhất.",
  "Trải qua 30 năm xây dựng và trưởng thành, Liên đoàn Taekwondo Việt Nam đã không ngừng phát triển, có nhiều đóng góp quan trọng đối với sự nghiệp thể dục thể thao nước nhà và phong trào Olympic Việt Nam. Taekwondo Việt Nam từng bước khẳng định vị thế trong khu vực và trên trường quốc tế, đạt nhiều thành tích đáng tự hào tại các kỳ Đại hội thể thao khu vực, châu lục và các giải đấu quốc tế, góp phần nâng cao vị thế của thể thao Việt Nam. Đặc biệt, với tâm huyết, trách nhiệm và sự cống hiến của các thế hệ lãnh đạo, cán bộ chuyên môn, huấn luyện viên, trọng tài, vận động viên và những người làm công tác Taekwondo trên cả nước, phong trào Taekwondo ngày càng phát triển sâu rộng tại các địa phương, thu hút đông đảo người dân tham gia tập luyện. Đây là nền tảng quan trọng để đẩy mạnh công tác tuyển chọn, đào tạo vận động viên trẻ, phát triển thể thao thành tích cao và xây dựng lực lượng kế cận cho Taekwondo Việt Nam.",
  "Cục Thể dục thể thao Việt Nam, Ủy ban Olympic Việt Nam ghi nhận và đánh giá cao những thành tích, đóng góp tích cực của Liên đoàn Taekwondo Việt Nam trong chặng đường 30 năm qua. Những kết quả đạt được là sự kết tinh của tinh thần đoàn kết, trách nhiệm, ý chí vươn lên và sự cống hiến bền bỉ của nhiều thế hệ những người làm công tác Taekwondo, cùng với sự quan tâm, phối hợp, đồng hành của các cơ quan, tổ chức, địa phương, đơn vị, các nhà tài trợ và người hâm mộ.",
  "Bước vào giai đoạn phát triển mới với nhiều thời cơ và thách thức, tôi tin tưởng rằng Liên đoàn Taekwondo Việt Nam sẽ tiếp tục phát huy truyền thống “Đoàn kết - Đổi mới - Sáng tạo”; nâng cao hiệu quả hoạt động, đổi mới phương thức quản lý, điều hành và tổ chức; chú trọng phát triển phong trào, đẩy mạnh công tác đào tạo trẻ, nâng cao chất lượng đội ngũ huấn luyện viên, trọng tài; xây dựng lực lượng vận động viên thành tích cao có chất lượng, bản lĩnh và khát vọng vươn lên, phấn đấu giành nhiều thành tích tại các đấu trường khu vực, châu lục và thế giới; đồng thời tiếp tục phối hợp chặt chẽ với các cơ quan quản lý nhà nước, Ủy ban Olympic Việt Nam, các địa phương, đơn vị và các tổ chức xã hội - nghề nghiệp; phát huy sức mạnh tổng hợp, huy động hiệu quả các nguồn lực xã hội để xây dựng Taekwondo Việt Nam phát triển bền vững, chuyên nghiệp và hội nhập quốc tế, đóng góp ngày càng thiết thực vào sự nghiệp phát triển thể dục thể thao và phong trào Olympic Việt Nam.",
  "Một lần nữa, xin nhiệt liệt chúc mừng 30 năm xây dựng và trưởng thành của Liên đoàn Taekwondo Việt Nam.",
  "Chúc các đồng chí lãnh đạo, các thế hệ cán bộ, huấn luyện viên, trọng tài, vận động viên, toàn thể hội viên Liên đoàn và những người đã, đang làm công tác Taekwondo trên cả nước mạnh khỏe, hạnh phúc và thành công.",
  "Chúc Liên đoàn Taekwondo Việt Nam tiếp tục phát triển vững mạnh, đạt nhiều thành tích mới, góp phần đưa Taekwondo Việt Nam vươn cao, vươn xa trên đấu trường quốc tế, xứng đáng với truyền thống và những thành quả đã đạt được trong hành trình 30 năm qua."
];
