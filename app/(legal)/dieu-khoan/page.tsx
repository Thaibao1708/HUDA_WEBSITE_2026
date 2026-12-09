import Link from "next/link";
import { LegalPage } from "../legal-page";

const title = "Điều khoản sử dụng";
export const metadata = { title: `${title} | HUDA` };

export default function TermsPage() {
  return (
    <LegalPage
      title={title}
      intro="Thông tin cần biết khi truy cập website thương hiệu HUDA và sử dụng các tiện ích trên trang."
      sections={[
        {
          id: "pham-vi",
          title: "Phạm vi và đối tượng",
          content: (
            <p>
              Website dành cho người từ đủ 18 tuổi. Bạn có thể tìm hiểu về thương hiệu, sản phẩm,
              tin tức và điểm bán. Website không có chức năng đặt hàng hoặc thanh toán.
            </p>
          ),
        },
        {
          id: "noi-dung",
          title: "Sử dụng nội dung",
          content: (
            <p>
              Khi chia sẻ thông tin từ website, hãy dẫn về trang gốc để người đọc xem được đầy đủ
              ngữ cảnh. Nếu muốn sử dụng lại hình ảnh hoặc nhận diện thương hiệu, hãy gửi yêu cầu
              qua trang <Link href="/lien-he">Liên hệ</Link>.
            </p>
          ),
        },
        {
          id: "diem-ban",
          title: "Thông tin điểm bán",
          content: (
            <p>
              Danh sách giúp bạn tìm địa điểm để tham khảo, không hiển thị hàng tồn theo thời gian
              thực. Hãy kiểm tra giờ mở cửa và tình trạng sản phẩm trực tiếp với điểm bán trước khi
              đến.
            </p>
          ),
        },
        {
          id: "lien-ket",
          title: "Liên kết bên ngoài",
          content: (
            <p>
              Khi mở một liên kết bên ngoài, bạn chuyển sang dịch vụ của bên thứ ba. Xem{" "}
              <Link href="/quyen-rieng-tu">Chính sách quyền riêng tư</Link> để biết khi nào trình
              duyệt kết nối với Google Maps.
            </p>
          ),
        },
      ]}
    />
  );
}
