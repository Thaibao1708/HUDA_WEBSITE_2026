import Link from "next/link";
import styles from "./san-pham/products.module.css";

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <p>404</p>
      <h1 tabIndex={-1}>Không tìm thấy trang</h1>
      <p>Trang bạn tìm không tồn tại hoặc đã được chuyển đi.</p>
      <Link href="/" className="huda-button">
        Về trang chủ <span className="huda-arrow" aria-hidden="true" />
      </Link>{" "}
      <Link href="/san-pham/" className="huda-button huda-button--outline">
        Xem danh sách sản phẩm <span className="huda-arrow" aria-hidden="true" />
      </Link>
    </main>
  );
}
