type Product = {
  slug: string;
  name: string;
  volume: string;
  alcohol: string;
  packaging: string;
  description: string;
  compactDescription: string;
  detail: string;
  compactDetail: string;
  ingredients?: string;
};

export const products: readonly Product[] = [
  {
    slug: "huda-original",
    name: "HUDA ORIGINAL",
    volume: "330 ml (chai)",
    alcohol: "4,7% vol",
    packaging: "Chai · Lon",
    description:
      "Huda Original mang hương vị bia lager cân bằng, vị đắng nhẹ và hậu vị thanh mát. Sắc bia vàng óng cùng lớp bọt mịn gợi cảm hứng cho bữa cơm sum vầy, nơi câu chuyện miền Trung được sẻ chia qua từng khoảnh khắc.",
    compactDescription:
      "Bia lager nấu tại Huế từ nước, đại mạch, ngũ cốc và hoa bia. Có ở dạng chai và lon.",
    detail:
      "Lager nấu tại Huế, vị êm dịu và hậu vị sảng khoái. Đậm đà bản sắc miền Trung. Hãy uống có trách nhiệm.",
    compactDetail:
      "Mang hương vị bia Lager truyền thống, HUDA Original nổi bật với vị đậm đà, hương thơm đặc trưng của đại mạch và hoa bia cùng hậu vị cân bằng. Sản phẩm mang đậm bản sắc miền Trung, gắn liền với văn hóa và ẩm thực địa phương.",
  },
  {
    slug: "huda-gold",
    name: "HUDA Gold",
    volume: "330 ml",
    alcohol: "4,7% vol",
    packaging: "Chai · Lon",
    description:
      "Huda Gold nổi bật với hương đại mạch dịu thơm, sắc vàng óng và vị bia êm mượt. Hương vị hài hòa kết hợp cùng những món ăn đậm đà miền Trung, mang đến điểm nhấn tinh tế cho bữa tiệc và những dịp gặp gỡ thân tình.",
    compactDescription:
      "Dòng bia pilsner nấu và đóng chai tại Huế, dùng hoa bia đặc biệt cho hương vị riêng, hợp với các món đậm vị, cay.",
    detail:
      "Huda Gold là dòng bia cao cấp của Huda, được nấu với loại đại mạch Pilsner tinh chọn cùng các hoa bia quý hiếm.",
    compactDetail:
      "Huda Gold là dòng bia cao cấp của Huda, được nấu với loại đại mạch Pilsner tinh chọn cùng các hoa bia quý hiếm. Nhờ vậy Huda Gold mang lại hương vị mạch nha tươi mát dịu nhẹ để hòa quyện hoàn hảo cùng ẩm thực cay nồng Miền Trung.",
  },
  {
    slug: "huda-ice-twist",
    name: "HUDA Ice Twist",
    volume: "330 ml / 250 ml",
    alcohol: "4,2% vol",
    packaging: "Chai · Lon",
    description:
      "Huda Ice Twist mang đến cảm giác sảng khoái với vị bia dịu nhẹ và hậu vị tươi mát. Sắc vàng trong trẻo cùng hương vị dễ thưởng thức tạo nên lựa chọn mới cho những buổi gặp gỡ thân quen. Ướp lạnh trước khi dùng, kết hợp cùng món nướng hay hải sản để cảm nhận trọn vẹn nét thanh nhẹ trong từng ngụm bia.",
    compactDescription:
      "Mang đến trải nghiệm bia Lager êm dịu với vị đắng nhẹ, kết hợp hương chanh miền Trung thơm mát.",
    detail: "Êm mượt, sảng khoái, hậu vị dịu nhẹ.",
    compactDetail:
      "Huda Ice Twist là dòng bia sảng khoái, dịu nhẹ và dễ uống, ngày càng được giới trẻ ưa chuộng trong những buổi gặp gỡ và tiệc vui cùng bạn bè. Mang tinh thần “Cho cuộc vui nối dài”, Huda Ice Twist như một con sóng niềm vui, góp phần làm cho hàng triệu khoảnh khắc sum họp trở nên sôi động và ý nghĩa hơn.",
  },
  {
    slug: "huda-ice-blast",
    name: "HUDA Ice Blast",
    volume: "330 ml (lon)",
    alcohol: "4,7% vol",
    packaging: "Lon",
    description: "Huda Ice Blast – Bia được ủ ở −1°C, mang đến vị sảng khoái đặc trưng.",
    compactDescription: "Bia được ủ ở −1°C, mang đến vị sảng khoái đặc trưng.",
    detail: "Huda Ice Blast – Bia được ủ ở −1°C, mang đến vị sảng khoái đặc trưng.",
    compactDetail: "Huda Ice Blast – Bia được ủ ở −1°C, mang đến vị sảng khoái đặc trưng.",
    ingredients: "Xem trên bao bì",
  },
];

export type { Product };
