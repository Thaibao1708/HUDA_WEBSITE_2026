import Link from "next/link";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SearchResults } from "./search-results";
import styles from "./search.module.css";

export default function SearchPage() {
  return (
    <>
      <SiteHeader onLight />
      <main className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Tìm kiếm</span>
        </nav>
        <h1 tabIndex={-1}>Kết quả tìm kiếm</h1>
        <Suspense fallback={<p role="status">Đang chuẩn bị tìm kiếm…</p>}>
          <SearchResults />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
