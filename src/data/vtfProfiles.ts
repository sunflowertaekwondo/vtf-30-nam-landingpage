// Tiểu sử và ảnh tư liệu của từng người, hiện khi bấm nút trên thẻ danh sách.
// Để riêng khỏi vtf8ListsData.ts vì tệp đó được tạo lại từ Google Sheet mỗi lần đồng bộ.
// Khóa = "<mã danh sách>|<họ tên đúng như trên thẻ>".

export interface VtfProfilePhoto {
  src: string;
  caption: string;
  width: number;
  height: number;
}

export interface VtfProfile {
  /** Ảnh đại diện hiện trên thẻ, dùng khi dữ liệu danh sách chưa có ảnh. */
  avatar?: string;
  heading: string;
  subheading: string;
  intro: string;
  /** Chuỗi = một đoạn văn; mảng = danh sách gạch đầu dòng. */
  blocks: (string | string[])[];
  photos: VtfProfilePhoto[];
  source: string;
}

export const VTF_PROFILES: Record<string, VtfProfile> = {
  'ds1_pioneers|Trần Đình Cải': {
    // Cắt từ ảnh nhận cờ 2002 (người cầm cờ ở bục số 1), đã được người quản lý trang xác nhận.
    avatar: '/images/tran-dinh-cai-chan-dung.jpg',
    heading: 'Cố Chủ tịch, Thầy Trần Đình Cải',
    subheading: 'Nguyên Chủ tịch Hội Taekwondo tỉnh Khánh Hòa',
    intro: 'Người có công lớn trong việc xây dựng, truyền bá bộ môn Taekwondo đầu tiên tại tỉnh Khánh Hòa.',
    blocks: [
      'Năm 1960, thầy theo học khóa K1 Taekwondo đầu tiên của Việt Nam tại Quân trường Thủ Đức, Sài Gòn; đến năm 1962 thi đậu I Đẳng. Năm 1964 thi đậu II Đẳng.',
      'Năm 1965, thầy ra trường, về Nha Trang dạy Taekwondo tại trường Khải Minh qua các khóa 1, 2 và 3.',
      'Năm 1967, thầy tiếp tục mở các lớp Taekwondo tại trường Juse Bạch Đằng, trường Bá Ninh, trường Lasan Hòn Chồng; tiếp tục sinh hoạt và thi III Đẳng tại Trung tâm TDTT Thanh niên cho tới năm 1975, khi miền Nam được giải phóng, đất nước thống nhất.',
      'Năm 1985, phong trào Taekwondo toàn quốc bắt đầu hoạt động. Thầy là con chim đầu đàn của bộ môn Taekwondo thành phố Nha Trang, cùng 11 thầy cộng tác với nhau thành lập Bộ môn dưới sự chỉ đạo của Phòng TDTT thành phố Nha Trang, tỉnh Khánh Hòa.',
      'Năm 1985, các tỉnh, thành trên cả nước được phép thành lập các Hội Võ, trong đó có Taekwondo.',
      'Từ năm 1985 đến năm 1995, thầy tiếp tục dự thi các khóa 5 Đẳng, 6 Đẳng tại TP.HCM; đến năm 2005, thầy được vinh dự nhận bằng 7 Đẳng danh dự do Liên đoàn Taekwondo Thế giới trao.',
      'Tháng 8/1997, Hội Taekwondo Khánh Hòa (nhiệm kỳ I) mới chính thức thành lập. Thầy được bầu làm Chủ tịch Hội Taekwondo Khánh Hòa, Phó Chủ tịch Liên đoàn Võ thuật Khánh Hòa, là thành viên Liên đoàn Taekwondo Việt Nam, và tiếp tục lãnh đạo qua 3 nhiệm kỳ.',
      'Là người cao niên nhất trong 12 thầy, thầy luôn nhắc nhở các thầy: dạy môn sinh phải có cái tâm, lấy đạo đức làm đầu; phải nghiên cứu chuyên môn, tuân thủ giáo án đã thống nhất, “văn ôn võ luyện” mới thành tài; các võ sinh phải biết tôn sư trọng đạo, chuyên cần tập luyện, nâng cao thể lực để bảo vệ Tổ quốc.',
      'Từ ngày thành lập bộ môn Taekwondo, được sự chỉ đạo của thầy cùng các cấp chính quyền của tỉnh, huyện, thị, thành phố, bộ môn Taekwondo phát triển được 4 Chi hội, 2 Bộ môn và 1 Ban Chuyên môn Taekwondo tỉnh:',
      [
        'Chi hội TP. Nha Trang',
        'Chi hội TP. Cam Ranh',
        'Chi hội TX. Ninh Hòa',
        'Chi hội huyện Diên Khánh',
        'Bộ môn Taekwondo huyện Vạn Ninh',
        'Bộ môn Taekwondo huyện Cam Lâm',
        'Ban Chuyên môn Taekwondo tỉnh',
      ],
      'Trong thời gian sinh hoạt tại Hội Taekwondo, thầy luôn mẫu mực: là một lãnh đạo, một người thầy rất gần gũi, tận tâm với môn sinh; là tấm gương sáng cho học trò, môn phái noi theo; là người thầy, người bạn của các môn võ cả nước, ai cũng kính trọng và quý mến, và tiếp tục phát triển sự nghiệp của môn phái Taekwondo mà thầy có công tạo dựng.',
    ],
    photos: [
      {
        src: '/images/tran-dinh-cai-phu-yen-2002.jpg',
        caption: 'Thầy nhận cờ nhất toàn đoàn Giải Taekwondo trẻ miền Trung lần thứ nhất, năm 2002 tại Phú Yên.',
        width: 720,
        height: 652,
      },
      {
        src: '/images/tran-dinh-cai-hkpd-hue-2004.jpg',
        caption: 'Thầy cùng đội Taekwondo học sinh Khánh Hòa dự Hội khỏe Phù Đổng toàn quốc năm 2004 tại Huế.',
        width: 720,
        height: 475,
      },
    ],
    source: 'Tư liệu và hình ảnh: trang thông tin Taekwondo Khánh Hòa.',
  },
};
