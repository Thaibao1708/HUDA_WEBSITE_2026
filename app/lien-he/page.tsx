import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

const contacts = [
  ["Điện thoại trụ sở Huế", "(+84) 234 3850164", "tel:+842343850164"],
  ["Địa chỉ", "Tầng 8, Tòa nhà BIDV, 41 Hùng Vương, phường Phú Hội, TP. Huế"],
  ["Hotline chăm sóc khách hàng", "+84 932 579579", "tel:+84932579579"],
  [
    "Văn phòng Hà Nội",
    "167 Minh Khai, phường Minh Khai, quận Hai Bà Trưng, Hà Nội",
    "tel:+842438631871",
    "(+84) 24 38631871",
  ],
  [
    "Văn phòng TP.HCM",
    "Tầng 10, Central Point, 106 Nguyễn Văn Trỗi, phường 8, quận Phú Nhuận, TP.HCM",
    "tel:+842838451748",
    "(+84) 28 3845 1748",
  ],
  ["Email", "hudasp@gmail.com", "mailto:hudasp@gmail.com"],
] as const;

export default function ContactPage() {
  return (
    <div className={styles.shell}>
      <SiteHeader onLight activeSection="/lien-he" />
      <main className={styles.container}>
        <nav aria-label="Đường dẫn" className={styles.breadcrumb}>
          <Link href="/">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Liên hệ</span>
        </nav>
        <section className={styles.hero}>
          <h1 tabIndex={-1}>
            Liên hệ <br />
            với HUDA
          </h1>
          <div className={styles.art}>
            <Image src="/images/contact/towers.webp" alt="" width={360} height={460} />
            <Image src="/images/contact/coast.webp" alt="" width={280} height={340} />
          </div>
        </section>
        <div className={styles.content}>
          <section aria-labelledby="contact-details" className={styles.details}>
            <h2 id="contact-details">Thông tin liên hệ</h2>
            <dl>
              {contacts.map(([label, value, href, phone]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {phone ? (
                      <>
                        {value}
                        <br />
                        <a href={href}>{phone}</a>
                      </>
                    ) : href ? (
                      <a href={href}>{value}</a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
