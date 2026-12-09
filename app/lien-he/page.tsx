import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { contacts } from "@/content/contact";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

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
