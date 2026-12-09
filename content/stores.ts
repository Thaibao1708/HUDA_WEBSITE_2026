// Danh sách điểm bán ở trang Tìm điểm bán (app/tim-diem-ban).
// Thêm khu vực mới: thêm tên vào `cities`, rồi thêm điểm bán có `city` trùng tên đó.

export const cities = ["Toàn quốc", "Thành phố Đà Nẵng", "Tỉnh Quảng Trị", "Cà Mau"] as const;
export type Store = {
  name: string;
  city: (typeof cities)[number];
  district?: string;
  address: string;
  hours: string;
  phone: string;
};
export const stores: Store[] = [
  {
    name: "WinMart & WinMart+",
    city: "Toàn quốc",
    address: "Hệ thống siêu thị và cửa hàng WinMart trên toàn quốc.",
    hours: "08:00 – 21:00",
    phone: "0247 106 6866",
  },
  {
    name: "Nhà phân phối Hoa Dung",
    city: "Thành phố Đà Nẵng",
    district: "Hải Châu",
    address: "147 đường 3 Tháng 2, Hải Châu, TP. Đà Nẵng.",
    hours: "Liên hệ đại lý",
    phone: "0236 3820 935",
  },
  {
    name: "Nhà phân phối Nam Hưng",
    city: "Tỉnh Quảng Trị",
    district: "Phường Nam Đông Hà",
    address: "219 Lê Duẩn, Phường Nam Đông Hà, tỉnh Quảng Trị",
    hours: "Liên hệ đại lý",
    phone: "0233 3852 735",
  },
  {
    name: "Co.opmart",
    city: "Toàn quốc",
    address: "Hệ thống siêu thị Co.opmart thuộc Saigon Co.op.",
    hours: "07:00 – 22:00",
    phone: "1900 5555 68",
  },
];
export const storesEmptyCopy =
  "Hiện chưa có thông tin điểm bán xác thực cho khu vực bạn chọn. Bạn có thể thử khu vực khác hoặc liên hệ với HUDA.";
