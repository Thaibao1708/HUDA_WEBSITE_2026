// Nội dung riêng của Trang chủ (app/page.tsx).

// Sản phẩm nổi bật: slug sản phẩm -> [tên ảnh, tóm tắt (desktop), mô tả mobile (không bắt buộc)].
// Ảnh lấy từ public/images/home-product-<tên ảnh>.webp và public/images/product-<tên ảnh>.webp.
export const homeFeaturedProducts: Partial<Record<string, [string, string, string?]>> = {
  "huda-original": [
    "original",
    "Một thương hiệu bia đậm tình miền Trung. Chất lượng hảo hạng cũng là cơ sở để Huda nhận được nhiều huy chương và giải thưởng quốc tế.",
    "Trong gần 30 năm qua, Huda giúp mọi người cảm thấy tự hào là một phần của miền Trung. Gần 30 năm chân thành gắn kết với người tiêu dùng bằng uy tín và chất lượng. Một thương hiệu bia đậm tình miền Trung.",
  ],
  "huda-gold": [
    "gold",
    "Huda Gold là dòng bia cao cấp của Huda, được nấu với loại đại mạch Pilsner tinh chọn cùng các hoa bia quý hiếm.",
  ],
  "huda-ice-twist": ["ice", "Huda Ice Twist – Bia sảng khoái cho cuộc vui nối dài"],
};

// Ảnh thẻ tin trên Trang chủ: trường `image` của bài viết (content/news.ts) -> tên ảnh trong public/images.
// Bài nào không có trong danh sách thì không hiện ở Trang chủ.
export const homeNewsImages: Partial<Record<string, string>> = {
  "beach-water": "beach",
  "ice-blast": "ice",
  festival: "fest",
};
export const homeEventImages: Partial<Record<string, string>> = {
  "beach-water": "beach",
  football: "football",
  festival: "festival",
};

// Các mốc ở mục "Dấu mốc".
export const homeMilestones = [
  ["1990", "Thương hiệu HUDA ra đời tại Huế, gắn với vùng đất miền Trung."],
  [
    "1994",
    "Carlsberg trở thành cổ đông của công ty sở hữu thương hiệu, mở đường cho giai đoạn phát triển mới.",
  ],
  ["2018", "Ra mắt HUDA Ice Blast tại Lễ hội Bia Quốc tế, trong khuôn khổ Festival Huế 2018."],
] as const;
