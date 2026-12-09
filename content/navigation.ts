// Menu chính trên đầu trang (desktop và mobile): [chữ hiển thị, đường dẫn].
export const mainNavigation = [
  ["Về HUDA", "/ve-huda"],
  ["Sản phẩm", "/san-pham"],
  ["Tin tức & hoạt động", "/tin-tuc"],
] as const;

// Các cột liên kết ở chân trang.
export const footerColumns = [
  {
    id: "explore",
    title: "Khám phá",
    links: [
      ["Về HUDA", "/ve-huda"],
      ["Sản phẩm", "/san-pham"],
      ["Tin tức & hoạt động", "/tin-tuc"],
    ],
  },
  {
    id: "support",
    title: "Hỗ trợ",
    links: [
      ["Liên hệ", "/lien-he"],
      ["Tìm điểm bán", "/tim-diem-ban"],
    ],
  },
  {
    id: "legal",
    title: "Pháp lý & trách nhiệm",
    links: [
      ["Cảnh báo uống có trách nhiệm", "/uong-co-trach-nhiem"],
      ["Chính sách quyền riêng tư", "/quyen-rieng-tu"],
      ["Điều khoản sử dụng", "/dieu-khoan"],
    ],
  },
] as const;
