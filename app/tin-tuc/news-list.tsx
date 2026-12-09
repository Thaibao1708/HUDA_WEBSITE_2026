"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { displayDate, news, newsHref, newsImage, type NewsArticle } from "@/content/news";
import styles from "./news.module.css";

const filters = ["Tất cả", "Sự kiện", "Cộng đồng", "Tin mới"] as const;

export function NewsList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tất cả");
  const [latest, setLatest] = useState(false);
  const matches = news.filter((item) => filter === "Tất cả" || item.category === filter);
  const [lead] = news;
  if (latest) matches.sort((a, b) => b.date.localeCompare(a.date));
  const featured = latest ? matches[0] : matches.includes(lead) ? lead : undefined;
  const cards = matches.filter((item) => item !== featured);

  return (
    <>
      <div className={`${styles.wrap} ${styles.intro}`}>
        <nav className={styles.breadcrumb} aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Tin tức &amp; hoạt động</span>
        </nav>
        <h1 tabIndex={-1}>
          Hoạt động <span>mới nhất</span>
        </h1>
        <div role="group" aria-label="Lọc tin tức" className={styles.filters}>
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
          <select
            className={styles.sort}
            aria-label="Sắp xếp tin"
            value={latest ? "latest" : "featured"}
            onChange={(event) => setLatest(event.currentTarget.value === "latest")}
          >
            <option value="featured">Nổi bật</option>
            <option value="latest">Mới nhất</option>
          </select>
        </div>
      </div>
      <p role="status" className={styles.srOnly}>
        {matches.length ? `${matches.length} bài viết` : "Chưa có bài viết nào"}
      </p>
      {!matches.length ? (
        <section className={`${styles.wrap} ${styles.empty}`} aria-labelledby="empty-news">
          <div>
            <span className={styles.emptyIcon} aria-hidden="true">
              −
            </span>
            <h2 id="empty-news">Chưa có bài viết nào</h2>
            <p>Hãy chọn bộ lọc khác để xem thêm bài viết.</p>
            <Link href="/" className="huda-button">
              Về trang chủ <span className="huda-arrow" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : (
        <>
          {featured && (
            <section
              className={`${styles.wrap} ${styles.featured}`}
              aria-labelledby="featured-news"
            >
              <Link
                href={newsHref(featured.slug)}
                className={`${styles.featuredCard} huda-button-owner`}
              >
                <Image
                  src={newsImage(featured.image)}
                  alt=""
                  width={1200}
                  height={794}
                  loading="eager"
                />
                <p className={styles.tabletMeta}>
                  Tin nổi bật · <time dateTime={featured.date}>{displayDate(featured.date)}</time>
                </p>
                <h2 id="featured-news">{featured.cardTitle}</h2>
                <span className={`${styles.pill} huda-button`}>
                  Đọc bài viết <span className="huda-arrow" aria-hidden="true" />
                </span>
              </Link>
            </section>
          )}
          {cards.length > 0 && (
            <section className={`${styles.wrap} ${styles.list}`} aria-label="Danh sách tin">
              <ul className={styles.grid}>
                {cards.map((article) => (
                  <li key={article.slug}>
                    <ListingCard article={article} />
                  </li>
                ))}
              </ul>
              <div className={styles.pageNumber} aria-label="Phân trang">
                <button type="button" disabled aria-label="Trang trước">
                  ←
                </button>
                <span aria-current="page">1</span>
                <button type="button" disabled aria-label="Trang sau">
                  →
                </button>
              </div>
            </section>
          )}
          <section className={`${styles.wrap} ${styles.cta}`} aria-labelledby="news-story">
            <span aria-hidden="true">“</span>
            <h2 id="news-story">Đọc những câu chuyện làm nên “Đậm tình miền Trung”</h2>
            <Link className="huda-button" href="/ve-huda/">
              Xem câu chuyện <span className="huda-arrow" aria-hidden="true" />
            </Link>
            <div className={styles.ctaArt}>
              {["lantern", "coast", "rice"].map((name) => (
                <picture key={name}>
                  <source media="(min-width: 1024px)" srcSet={newsImage(`${name}-cover`)} />
                  <Image src={newsImage(`${name}-card`)} alt="" width={260} height={340} />
                </picture>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}

function ListingCard({ article }: { article: NewsArticle }) {
  return (
    <Link className={styles.card} href={newsHref(article.slug)}>
      <Image
        className={
          article.image === "beach-water" || article.image === "football"
            ? styles.cropLeft
            : undefined
        }
        src={newsImage(article.image)}
        alt=""
        width={700}
        height={480}
      />
      <p className={styles.tabletMeta}>
        {article.category} · <time dateTime={article.date}>{displayDate(article.date)}</time>
      </p>
      <h2>{article.cardTitle}</h2>
      <span className={styles.tabletMeta}>Đọc tiếp →</span>
    </Link>
  );
}
