import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./legal.module.css";

export function LegalPage({
  title,
  intro,
  notice,
  sections,
}: {
  title: string;
  intro: string;
  notice?: string;
  sections: readonly { id: string; title: string; content: ReactNode }[];
}) {
  return (
    <>
      <SiteHeader onLight />
      <main className={styles.main}>
        <header className={styles.hero}>
          <div className={styles.container}>
            <nav className={styles.breadcrumb} aria-label="Đường dẫn">
              <Link href="/">Trang chủ</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </nav>
            <p className={styles.eyebrow}>Pháp lý &amp; trách nhiệm</p>
            <h1 tabIndex={-1}>{title}</h1>
            <p className={styles.intro}>{intro}</p>
            {notice && (
              <p className={styles.warning}>
                <strong>{notice}</strong>
              </p>
            )}
            <p className={styles.draft}>Bản dự thảo · Chưa được HUDA phê duyệt.</p>
          </div>
        </header>
        <div className={`${styles.container} ${styles.layout}`}>
          <nav aria-label="Mục lục" className={styles.contents}>
            <p className={styles.eyebrow}>Mục lục</p>
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.sections}>
            {sections.map(({ id, title, content }) => (
              <section key={id} aria-labelledby={id}>
                <h2 id={id} tabIndex={-1}>
                  {title}
                </h2>
                {content}
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
