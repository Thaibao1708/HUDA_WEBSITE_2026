import Image from "next/image";
import Link from "next/link";
import { contacts } from "@/content/contact";
import { footerColumns } from "@/content/navigation";
import styles from "./site-footer.module.css";

// [chữ hiển thị ở chân trang, nhãn của dòng tương ứng trong content/contact.ts]
const footerContact = [
  ["Địa chỉ", "Địa chỉ"],
  ["Hotline", "Điện thoại trụ sở Huế"],
  ["Email", "Email"],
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
          {footerColumns.map((column) => (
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
        <section className={styles.contact} aria-labelledby="footer-contact">
          <h2 id="footer-contact">Liên hệ</h2>
          <dl>
            {footerContact.map(([label, source]) => {
              const entry = contacts.find(([name]) => name === source);
              if (!entry) return null;
              const [, value, href] = entry;
              return (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                </div>
              );
            })}
          </dl>
        </section>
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
