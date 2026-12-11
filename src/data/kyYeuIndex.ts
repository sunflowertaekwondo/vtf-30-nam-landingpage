// Nội dung lấy từ "Kỷ yếu 30 năm Liên đoàn Taekwondo Việt Nam 1996 - 2026". Chỉ sửa lỗi chính tả rõ ràng, không đổi nội dung.
export interface KyYeuPhoto { src: string; width: number; height: number; caption: string; }
export interface KyYeuDoc {
  id: string; name: string; title: string; subtitle: string; author?: string; lead?: string;
  blocks: { t: string; h?: number }[]; photos: KyYeuPhoto[];
}
export interface KyYeuCard { id: string; name: string; subtitle: string; cover: string; photos: number; }

export const KY_YEU_NOI_BAT: KyYeuCard[] = [
  {
    "id": "chu-tich",
    "name": "Taekwondo Việt Nam sau 30 năm",
    "subtitle": "Phát huy sức mạnh cộng đồng và nâng tầm hội nhập quốc tế",
    "cover": "/images/ky-yeu/chu-tich-04.jpg",
    "photos": 4
  },
  {
    "id": "album",
    "name": "Những khoảnh khắc không thể nào quên",
    "subtitle": "",
    "cover": "/images/ky-yeu/album-01.jpg",
    "photos": 13
  }
];

export const KY_YEU_DIA_PHUONG: KyYeuCard[] = [
  {
    "id": "tp-hcm",
    "name": "TP. Hồ Chí Minh",
    "subtitle": "Dấu ấn ngọn cờ đầu phong trào Taekwondo cả nước",
    "cover": "/images/ky-yeu/tp-hcm-02.jpg",
    "photos": 6
  },
  {
    "id": "ha-noi",
    "name": "Hà Nội",
    "subtitle": "Chuẩn hóa nền tảng, phát huy vai trò đầu tàu khu vực phía Bắc",
    "cover": "/images/ky-yeu/ha-noi-05.jpg",
    "photos": 6
  },
  {
    "id": "quan-doi",
    "name": "Quân đội",
    "subtitle": "Bản lĩnh người lính trên sàn đấu",
    "cover": "/images/ky-yeu/quan-doi-02.jpg",
    "photos": 4
  },
  {
    "id": "hai-phong",
    "name": "Hải Phòng",
    "subtitle": "Đoàn kết, Kỷ luật, Nghĩa tình",
    "cover": "/images/ky-yeu/hai-phong-05.jpg",
    "photos": 5
  },
  {
    "id": "quang-ninh",
    "name": "Quảng Ninh",
    "subtitle": "",
    "cover": "/images/ky-yeu/quang-ninh-03.jpg",
    "photos": 6
  },
  {
    "id": "thai-nguyen",
    "name": "Thái Nguyên",
    "subtitle": "Hơn ba thập kỷ xây nền, giữ lửa, vươn xa",
    "cover": "/images/ky-yeu/thai-nguyen-01.jpg",
    "photos": 4
  },
  {
    "id": "nghe-an",
    "name": "Nghệ An",
    "subtitle": "Vùng đất địa linh nhân kiệt và hành trình 30 năm",
    "cover": "/images/ky-yeu/nghe-an-01.jpg",
    "photos": 2
  },
  {
    "id": "son-la",
    "name": "Sơn La",
    "subtitle": "Từ lớp võ đầu tiên đến đỉnh cao châu lục",
    "cover": "/images/ky-yeu/son-la-02.jpg",
    "photos": 2
  },
  {
    "id": "tay-ninh",
    "name": "Tây Ninh",
    "subtitle": "Hành trình phát triển",
    "cover": "/images/ky-yeu/tay-ninh-02.jpg",
    "photos": 2
  },
  {
    "id": "hue",
    "name": "Huế",
    "subtitle": "Vươn lên từ gian khó",
    "cover": "/images/ky-yeu/hue-01.jpg",
    "photos": 2
  },
  {
    "id": "khanh-hoa",
    "name": "Khánh Hòa",
    "subtitle": "Dấu ấn võ sư Trần Đình Cải",
    "cover": "/images/ky-yeu/khanh-hoa-02.jpg",
    "photos": 3
  },
  {
    "id": "lam-dong",
    "name": "Lâm Đồng",
    "subtitle": "Quê hương các nhà vô địch thế giới",
    "cover": "/images/ky-yeu/lam-dong-04.jpg",
    "photos": 5
  },
  {
    "id": "can-tho",
    "name": "Cần Thơ",
    "subtitle": "Từ nền móng phong trào đến khát vọng vươn xa",
    "cover": "/images/ky-yeu/can-tho-02.jpg",
    "photos": 6
  },
  {
    "id": "dak-lak",
    "name": "Đắk Lắk",
    "subtitle": "Dấu ấn phát triển phong trào Taekwondo trên địa bàn tỉnh",
    "cover": "/images/ky-yeu/dak-lak-03.jpg",
    "photos": 5
  },
  {
    "id": "an-giang",
    "name": "An Giang",
    "subtitle": "Hành trình hợp nhất",
    "cover": "/images/ky-yeu/an-giang-01.jpg",
    "photos": 4
  },
  {
    "id": "quang-ngai",
    "name": "Quảng Ngãi",
    "subtitle": "Đoàn kết, hội nhập và phát triển",
    "cover": "/images/ky-yeu/quang-ngai-03.jpg",
    "photos": 4
  },
  {
    "id": "tuyen-quang",
    "name": "Tuyên Quang",
    "subtitle": "Từ phong trào Hà Giang đến hôm nay",
    "cover": "/images/ky-yeu/tuyen-quang-02.jpg",
    "photos": 5
  },
  {
    "id": "dong-nai",
    "name": "Đồng Nai",
    "subtitle": "Nâng cao chất lượng huấn luyện",
    "cover": "/images/ky-yeu/dong-nai-01.jpg",
    "photos": 2
  },
  {
    "id": "ca-mau",
    "name": "Cà Mau",
    "subtitle": "Vững nền phong trào, tiếp nối những thành công",
    "cover": "/images/ky-yeu/ca-mau-03.jpg",
    "photos": 6
  }
];

export const KY_YEU_LABELS: Record<string, string> = {
  "chu-tich": "Bài của Chủ tịch VTF",
  "album": "Album khoảnh khắc",
  "tp-hcm": "TP. Hồ Chí Minh",
  "ha-noi": "Hà Nội",
  "quan-doi": "Quân đội",
  "hai-phong": "Hải Phòng",
  "quang-ninh": "Quảng Ninh",
  "thai-nguyen": "Thái Nguyên",
  "nghe-an": "Nghệ An",
  "son-la": "Sơn La",
  "tay-ninh": "Tây Ninh",
  "hue": "Huế",
  "khanh-hoa": "Khánh Hòa",
  "lam-dong": "Lâm Đồng",
  "can-tho": "Cần Thơ",
  "dak-lak": "Đắk Lắk",
  "an-giang": "An Giang",
  "quang-ngai": "Quảng Ngãi",
  "tuyen-quang": "Tuyên Quang",
  "dong-nai": "Đồng Nai",
  "ca-mau": "Cà Mau"
};

// Người trong danh sách được nhắc tên ở bài nào (khóa: nhóm|họ tên|địa phương). Đã loại các trường hợp trùng tên.
export const KY_YEU_MENTIONS: Record<string, string[]> = {
  "ds1_pioneers|Trương Ngọc Để|TP.HCM": ["chu-tich", "album"],
  "ds1_pioneers|Đặng Quốc Tiến|Hà Nội": ["chu-tich"],
  "ds1_pioneers|Đại võ sư Nguyễn Thanh Huy (8 Đẳng Kukkiwon)|TP.HCM": ["chu-tich", "tp-hcm", "tay-ninh", "can-tho", "ca-mau"],
  "ds1_pioneers|Nguyễn Đăng Khánh|TP.HCM": ["chu-tich"],
  "ds1_pioneers|Trần Đình Cải|Khánh Hòa": ["khanh-hoa"],
  "ds1_pioneers|Nguyễn Mạnh Hùng|Hà Nội": ["ha-noi"],
  "ds1_pioneers|Đỗ Minh Đức|Lâm Đồng": ["lam-dong"],
  "ds1_pioneers|Trần Hiếu Ngân|Phú Yên": ["chu-tich", "album", "dak-lak"],
  "ds1_pioneers|Trần Quang Hạ|TP.HCM": ["chu-tich", "album"],
  "ds1_pioneers|Hồ Nhất Thống|TP.HCM": ["chu-tich"],
  "ds1_pioneers|Nguyễn Thị Huyền Diệu|TP.HCM": ["chu-tich"],
  "ds1_pioneers|Châu Tuyết Vân|TP.HCM": ["chu-tich", "tp-hcm"],
  "ds1_pioneers|Trương Thị Kim Tuyền|Vĩnh Long": ["chu-tich"],
  "ds1_pioneers|Trịnh Văn Hòa|Kiên Giang": ["an-giang"],
  "ds1_pioneers|Võ Danh Hải|TP.HCM": ["album"],
  "ds1_pioneers|Nguyễn Thành|Thành phố Huế": ["hue"],
  "ds1_pioneers|Nguyễn Thị Lệ Kim|Lâm Đồng": ["chu-tich", "lam-dong"],
  "ds1_pioneers|Nguyễn Văn Hiếu|TP.HCM": ["tp-hcm"],
  "ds2_champions|Nguyễn Văn Hùng|Thanh Hóa": ["chu-tich"],
  "ds2_champions|Bạc Thị Khiêm|Sơn La": ["chu-tich", "son-la"],
  "ds2_champions|Nguyễn Thiên Phụng|TP.HCM": ["chu-tich", "tp-hcm"],
  "ds2_champions|Trần Tiến Khoa|Cần Thơ": ["can-tho"],
  "ds2_champions|Nguyễn Đình Toàn|Hà Nội": ["ha-noi"],
  "ds2_champions|Nguyễn Minh Tú|Hà Nội": ["ha-noi"],
  "ds2_champions|Hứa Văn Huy|An Giang": ["an-giang"],
  "ds2_champions|Trần Hồ Duy|TP.HCM": ["tp-hcm"],
  "ds2_champions|Nguyễn Ngọc Minh Hy|TP.HCM": ["tp-hcm"],
  "ds2_champions|Trần Đăng Khoa|TP.HCM": ["tp-hcm"],
  "ds2_champions|Vũ Thành Dương|Hải Phòng": ["hai-phong"],
  "ds2_champions|Nguyễn Duy Linh|Quân Đội": ["quan-doi"],
  "ds2_champions|Ngô Thị Thùy Dung|An Giang": ["an-giang"],
  "ds3_technical_referees|Nguyễn Minh Trí|Cần Thơ": ["hai-phong", "can-tho"],
  "ds3_technical_referees|Phạm Thị Hồng Lam|Hải Phòng": ["hai-phong"],
  "ds3_technical_referees|Mùi Anh Tuất|Sơn La (Đã nghỉ)": ["son-la"],
  "ds3_technical_referees|Nguyễn Quốc Hùng|Lâm Đồng (Bình Thuận)": ["lam-dong"],
  "ds3_technical_referees|Võ Dũng Đức|An Giang": ["an-giang"],
  "ds3_technical_referees|Trần Nguyễn Trường Trí|Tây Ninh": ["tay-ninh"],
  "ds3_technical_referees|Đinh Văn Dũng|Hải Phòng": ["hai-phong"],
  "ds3_technical_referees|Đào Phúc Thế|Quân Đội": ["quan-doi"],
  "ds3_technical_referees|Nguyễn Thị Hồng Thảo|Cần Thơ": ["can-tho"],
  "ds3_technical_referees|Vũ Thái Hùng|Thái Nguyên": ["thai-nguyen"],
  "ds4_local_masters|Nguyễn Thu|Khánh Hòa": ["khanh-hoa"],
  "ds4_local_masters|Trần Trọng Cần|Cần Thơ": ["can-tho"],
  "ds4_local_masters|Nguyễn Bích Thủy|An Giang": ["an-giang"],
  "ds4_local_masters|Đặng Đình Hưng|Nghệ An": ["nghe-an"],
  "ds4_local_masters|Đặng Phước Rin|Tây Ninh": ["tay-ninh"],
  "ds4_local_masters|Vũ Anh Tuấn|Hà Nội": ["chu-tich"],
  "ds4_local_masters|Sái Đức Tiến|Quân Đội": ["quan-doi"],
  "ds4_local_masters|Ngô Thúy Duy|Cần Thơ": ["can-tho"],
  "ds4_local_masters|Nguyễn Văn Huệ|An Giang": ["an-giang"],
  "ds5_current_hdkt|Nguyễn Thiên Phụng|TP.HCM": ["chu-tich", "tp-hcm"],
  "ds5_current_hdkt|Nguyễn Quốc Hùng|Lâm Đồng": ["lam-dong"],
  "ds5_current_hdkt|Võ Dũng Đức|An Giang": ["an-giang"],
  "ds5_current_hdkt|Trịnh Văn Hòa|An Giang": ["an-giang"],
  "ds5_current_hdkt|Nguyễn Đình Toàn|Hà Nội": ["ha-noi"],
  "ds5_current_hdkt|Phạm Thị Hồng Lam|Hải Phòng": ["hai-phong"],
  "ds5_current_hdkt|Đỗ Thị Bích Hạnh|Hà Nội": ["ha-noi"],
  "ds5_current_hdkt|Nguyễn Đăng Dũng|Lâm Đồng": ["lam-dong"],
  "ds5_current_hdkt|Vũ Thái Hùng|Thái Nguyên": ["thai-nguyen"],
  "ds5_current_hdkt|Mùi Anh Tuất|Sơn La": ["son-la"],
  "ds5_current_hdkt|Nguyễn Thị Ngọc Ngân|Đồng Nai": ["dong-nai"],
  "ds5_current_hdkt|Đinh Văn Dũng|Hải Phòng": ["hai-phong"],
  "ds6_national_referees|Lê Minh Khải|Quảng Ngãi": ["quang-ngai"],
  "ds6_national_referees|Nguyễn Thị Hồng Thảo|Cần Thơ": ["can-tho"],
  "ds6_national_referees|Vũ Thái Hùng|Thái Nguyên": ["thai-nguyen"],
  "ds6_national_referees|Phạm Dương Thúy Kiều|Cà Mau": ["ca-mau"],
  "ds6_national_referees|Nguyễn Thị Hồng Thuận|Cần Thơ": ["can-tho"],
  "ds6_national_referees|Nguyễn Đình Toàn|Hà Nội": ["ha-noi"],
  "ds6_national_referees|Vũ Thành Dương|Hải Phòng": ["hai-phong"],
  "ds6_national_referees|Văn Thị Kim Thu|Khánh Hòa": ["khanh-hoa"],
  "ds6_national_referees|Nguyễn Thế Hưng|Thái Nguyên": ["thai-nguyen"],
  "ds6_national_referees|Trần Nguyễn Trường Trí|Tây Ninh": ["tay-ninh"],
  "ds7_vtf_dan_6_7|Trịnh Văn Hòa|An Giang": ["an-giang"],
  "ds7_vtf_dan_6_7|Nguyễn Thị Lệ Kim|Việt Nam": ["chu-tich", "lam-dong"],
  "ds7_vtf_dan_6_7|Châu Tuyết Vân|Việt Nam": ["chu-tich", "tp-hcm"],
  "ds7_vtf_dan_6_7|Nguyễn Văn Huệ|An Giang": ["an-giang"],
  "ds7_vtf_dan_6_7|Võ Dũng Đức|An Giang": ["an-giang"],
  "ds7_vtf_dan_6_7|Nguyễn Bích Thủy|An Giang": ["an-giang"],
  "ds7_vtf_dan_6_7|Phạm Dương Thúy Kiều|Liên đoàn Võ thuật tỉnh Cà Mau": ["ca-mau"],
  "ds7_vtf_dan_6_7|Kim Trung|Thành phố Cần Thơ": ["can-tho"],
  "ds7_vtf_dan_6_7|Nguyễn Minh Trí|Thành phố Cần Thơ": ["hai-phong", "can-tho"],
  "ds7_vtf_dan_6_7|Hà Thái Long|Thành phố Cần Thơ": ["can-tho"],
  "ds7_vtf_dan_6_7|Ngô Thúy Duy|Thành phố Cần Thơ": ["can-tho"],
  "ds7_vtf_dan_6_7|Nguyễn Thị Ngọc Ngân|Đồng Nai": ["dong-nai"],
  "ds7_vtf_dan_6_7|Nguyễn Đình Toàn|Thành phố Hà Nội": ["ha-noi"],
  "ds7_vtf_dan_6_7|Nguyễn Minh Tú|Thành phố Hà Nội": ["ha-noi"],
  "ds7_vtf_dan_6_7|Phạm Thị Hồng Lam|Bộ môn Taekwondo Hải Phòng": ["hai-phong"],
  "ds7_vtf_dan_6_7|Trần Ngọc Hai|Khánh Hòa": ["khanh-hoa"],
  "ds7_vtf_dan_6_7|Nguyễn Văn Thảo|Lâm Đồng": ["lam-dong"],
  "ds7_vtf_dan_6_7|Nguyễn Đăng Dũng|Lâm Đồng": ["lam-dong"],
  "ds7_vtf_dan_6_7|Lê Minh Khải|Quảng Ngãi": ["quang-ngai"],
  "ds7_vtf_dan_6_7|Mùi Anh Tuất|Bộ môn Taekwondo Sơn La": ["son-la"],
  "ds7_vtf_dan_6_7|Dương Cảnh Đức|Liên đoàn Võ thuật tỉnh Thái Nguyên": ["thai-nguyen"],
  "ds7_vtf_dan_6_7|Trần Phương Vũ|Tây Ninh": ["tay-ninh"],
  "ds7_vtf_dan_6_7|Đặng Phước Rin|Tây Ninh": ["tay-ninh"],
  "ds7_vtf_dan_6_7|Trần Nguyễn Trường Trí|Tây Ninh": ["tay-ninh"],
  "ds7_vtf_dan_6_7|Nguyễn Thiên Phụng|Việt Nam": ["chu-tich", "tp-hcm"],
  "ds7_vtf_dan_6_7|Trần Tiến Khoa|Việt Nam": ["can-tho"],
  "ds7_vtf_dan_6_7|Hứa Văn Huy|Việt Nam": ["an-giang"],
  "ds7_vtf_dan_6_7|Liên Thị Tuyết Mai|Việt Nam": ["chu-tich", "tp-hcm"],
  "ds7_vtf_dan_6_7|Nguyễn Thị Mộng Quỳnh|Việt Nam": ["tp-hcm"],
};
