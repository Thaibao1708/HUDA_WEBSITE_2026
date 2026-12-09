"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { normalizeSearch } from "./normalize";
import type { searchSite } from "./search-index";
import styles from "./search.module.css";

const types = ["Tất cả", "Sản phẩm", "Câu chuyện", "Tin tức"] as const;
const pageSize = 6;
const suggestions = [
  ["Sản phẩm", "/san-pham/"],
  ["Tin tức", "/tin-tuc/"],
  ["Điểm bán", "/tim-diem-ban/"],
] as const;
type Load = { query: string; results: ReturnType<typeof searchSite> | "error" };

export function SearchResults() {
  const input = (useSearchParams().get("q") ?? "").slice(0, 160);
  return <Results key={input} input={input} />;
}

function Results({ input }: { input: string }) {
  const query = normalizeSearch(input);
  const [load, setLoad] = useState<Load>();
  const [type, setType] = useState<(typeof types)[number]>("Tất cả");
  const [page, setPage] = useState(1);
  const resultList = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!query) return;
    let current = true;
    const showLoading = window.setTimeout(() => {
      void import("./search-index")
        .then(({ searchSite }) => searchSite(query))
        .then(
          (results) => {
            if (current) setLoad({ query, results });
          },
          () => {
            if (current) setLoad({ query, results: "error" });
          },
        );
    }, 350);
    return () => {
      current = false;
      window.clearTimeout(showLoading);
    };
  }, [query]);

  const results = load?.query === query ? load.results : undefined;
  const filtered = Array.isArray(results)
    ? results.filter((item) => type === "Tất cả" || item.type === type)
    : [];
  const totalPages = Math.ceil(filtered.length / pageSize);
  const turnPage = (next: number) => {
    setPage(next);
    resultList.current?.focus();
  };

  return (
    <>
      <form action="/tim-kiem/" role="search" className={styles.form}>
        <input
          type="search"
          name="q"
          aria-label="Từ khóa"
          placeholder="Nhập nội dung cần tìm kiếm..."
          maxLength={160}
          defaultValue={input}
        />
        <button className="huda-button huda-button--search" type="submit">
          Tìm <span className="huda-arrow" aria-hidden="true" />
        </button>
      </form>
      {query && results !== "error" && (
        <div className={styles.filters} role="group" aria-label="Loại nội dung">
          {types.map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={type === label}
              onClick={() => {
                setType(label);
                setPage(1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {!query ? (
        <section className={styles.message}>
          <h2>Nhập từ khóa để tìm kiếm</h2>
          <p>Tìm Sản phẩm HUDA, câu chuyện thương hiệu và Tin tức &amp; hoạt động.</p>
        </section>
      ) : !results ? (
        <div className={styles.loading}>
          <p role="status">Đang tải kết quả…</p>
          <div className={styles.skeletons} aria-hidden="true">
            {Array.from({ length: pageSize }, (_, i) => (
              <div key={i} />
            ))}
          </div>
        </div>
      ) : results === "error" ? (
        <section className={styles.message}>
          <div role="alert">
            <b className={styles.stateIcon} aria-hidden="true">
              !
            </b>
            <h2>Không thể tải kết quả lúc này</h2>
            <p>Vui lòng thử lại.</p>
          </div>
          <button className="huda-button" type="button" onClick={() => window.location.reload()}>
            Thử lại
          </button>
        </section>
      ) : !filtered.length ? (
        <section className={styles.message}>
          <div role="status">
            <b className={styles.stateIcon} aria-hidden="true">
              ⌕
            </b>
            <h2>Không tìm thấy kết quả phù hợp</h2>
            <p>Thử từ khóa khác hoặc xem các trang gợi ý.</p>
          </div>
          <nav className={styles.suggestions} aria-label="Trang gợi ý">
            {suggestions.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/tim-kiem/" className="huda-button">
            Xóa từ khóa
          </Link>
        </section>
      ) : (
        <section className={styles.results} aria-label="Danh sách kết quả">
          <p className={styles.count} role="status">
            {filtered.length} kết quả
          </p>
          <ul
            role="list"
            className={styles.cards}
            aria-label="Kết quả tìm kiếm"
            ref={resultList}
            tabIndex={-1}
          >
            {filtered.slice((page - 1) * pageSize, page * pageSize).map((item) => (
              <li key={item.href} className={styles.card}>
                <Image src={item.image} width={400} height={300} alt="" />
                <div>
                  <span className={styles.badge}>{item.type}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                  <Link href={item.href} aria-label={`Xem chi tiết: ${item.title}`}>
                    Xem chi tiết <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <nav className={styles.pagination} aria-label="Phân trang">
            <button
              type="button"
              aria-label="Trang trước"
              disabled={page === 1}
              onClick={() => turnPage(page - 1)}
            >
              ←
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
              <button
                key={number}
                type="button"
                aria-label={`Trang ${number}`}
                aria-current={number === page ? "page" : undefined}
                onClick={() => turnPage(number)}
              >
                {number}
              </button>
            ))}
            <button
              type="button"
              aria-label="Trang sau"
              disabled={page === totalPages}
              onClick={() => turnPage(page + 1)}
            >
              →
            </button>
          </nav>
        </section>
      )}
    </>
  );
}
