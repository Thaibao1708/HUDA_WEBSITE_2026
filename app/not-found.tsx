import Link from "next/link";
import styles from "./san-pham/products.module.css";

export default function NotFound() {
  return <main className={styles.notFound}>
    <h1 tabIndex={-1}>Không tìm thấy trang</h1>
    <p>Trang bạn đang tìm không tồn tại.</p>
    <Link href="/san-pham/">Xem danh sách sản phẩm</Link>
  </main>;
}
