import Image from "next/image";
import Link from "next/link";
import styles from "./site-footer.module.css";

const columns = [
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

export function SiteFooter() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.main}>
        <div className={styles.brand}>
          <Image src="/images/huda-logo.webp" alt="HUDA" width={120} height={80} />
          <p>
            Thương hiệu bia của Carlsberg Việt Nam.
            <br />
            Đậm tình miền Trung.
          </p>
        </div>
        <nav className={styles.columns} aria-label="Điều hướng cuối trang">
          {columns.map((column) => (
            <section key={column.title} aria-labelledby={`footer-${column.id}`}>
              <h2 id={`footer-${column.id}`}>{column.title}</h2>
              <div>
                {column.links.map(([label, href]) => (
                  <Link key={label} href={href}>
                    {label}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </nav>
      </div>
      <div className={styles.legal}>
        <div className={styles.age}>
          <strong>18+</strong>
          <span>Nội dung dành cho người từ đủ 18 tuổi trở lên</span>
        </div>
        <p>© 2026 Carlsberg Việt Nam. Thương hiệu HUDA.</p>
      </div>
    </footer>
  );
}
