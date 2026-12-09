import Link from "next/link";
import { LegalPage } from "../legal-page";

const title = "Chính sách quyền riêng tư";
export const metadata = { title: `${title} | HUDA` };

export default function PrivacyPage() {
  return (
    <LegalPage
      title={title}
      intro="Trang này giải thích lựa chọn nào được lưu trong trình duyệt và khi nào bạn kết nối với dịch vụ bên ngoài."
      sections={[
        {
          id: "trinh-duyet",
          title: "Xác nhận độ tuổi",
          content: (
            <p>
              Website lưu lựa chọn đủ tuổi và thời điểm hết hạn trong trình duyệt để không hỏi lại
              trong 30 ngày. Lựa chọn chưa đủ tuổi chỉ được lưu trong phiên của tab hiện tại. Bạn có
              thể xóa lựa chọn đã lưu trong phần cài đặt dữ liệu trang web của trình duyệt.
            </p>
          ),
        },
        {
          id: "bieu-mau",
          title: "Biểu mẫu liên hệ",
          content: (
            <p>
              Biểu mẫu liên hệ là bản demo. Thông tin bạn nhập chỉ dùng để kiểm tra các trường ngay
              trên trang; biểu mẫu không gửi hoặc lưu nội dung đã nhập. Nếu cần liên hệ thật, dùng
              các kênh được liệt kê tại trang <Link href="/lien-he">Liên hệ</Link>.
            </p>
          ),
        },
        {
          id: "tim-kiem",
          title: "Tìm kiếm trên website",
          content: (
            <p>
              Khi bạn gửi truy vấn, từ khóa nằm trong URL gửi đến máy chủ website và có thể xuất
              hiện trong lịch sử trình duyệt. Việc lọc kết quả diễn ra trong trình duyệt. Không nhập
              thông tin cá nhân hoặc thông tin nhạy cảm vào ô tìm kiếm.
            </p>
          ),
        },
        {
          id: "ban-do",
          title: "Google Maps",
          content: (
            <p>
              Bản đồ nhúng chỉ tải khi bạn mở bản đồ của một điểm bán. Khi đó, trình duyệt kết nối
              với Google. Khi mở liên kết chỉ đường, bạn chuyển sang Google Maps. Xem{" "}
              <a href="https://policies.google.com/privacy?hl=vi">
                Chính sách quyền riêng tư của Google
              </a>{" "}
              để biết cách Google xử lý dữ liệu.
            </p>
          ),
        },
      ]}
    />
  );
}
