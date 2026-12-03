import Link from "next/link";

export default function NotFound() {
  return <main style={{ margin: "var(--space-16) var(--grid-margin)" }}>
    <p>404</p>
    <h1 tabIndex={-1}>Không tìm thấy trang</h1>
    <p>Trang bạn tìm không tồn tại hoặc đã được chuyển đi.</p>
    <Link href="/">Về trang chủ</Link>
  </main>;
}
