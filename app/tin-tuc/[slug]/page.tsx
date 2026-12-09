import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { displayDate, news, newsHref, newsImage, type NewsSlug } from "@/content/news";
import styles from "../news.module.css";
import { aboutHuda, articleCopy } from "@/content/news-articles";

const relatedCards = [
  {
    slug: "huda-sun-carnival-2025",
    artwork: "sun-carnival-related",
    summary: "Lễ hội Mặt trời khuấy động mùa hè miền Trung.",
  },
  {
    slug: "huda-trao-qua-tet-mien-trung",
    title: "HUDA trao quà Tết miền Trung",
    summary: "Hành trình đồng hành và sẻ chia cùng cộng đồng.",
  },
  {
    slug: "huda-bong-da-bien",
    summary:
      "Chuỗi sự kiện kết hợp thể thao, âm nhạc và giải trí sôi động, kết nối cộng đồng tại các tỉnh miền Trung.",
  },
] satisfies { slug: NewsSlug; artwork?: string; title?: string; summary: string }[];

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map(({ slug }) => ({ slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = news.find((entry) => entry.slug === slug);
  if (!article) notFound();
  const copy = articleCopy[article.slug];

  return (
    <main>
      <article>
        <header className={`${styles.wrap} ${styles.articleHead}`}>
          <nav className={styles.breadcrumb} aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <Link href="/tin-tuc/">Tin tức &amp; hoạt động</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.title}</span>
          </nav>
          <p className={styles.articleTag}>{article.category}</p>
          <h1 className={styles.articleTitle} tabIndex={-1}>
            {article.title}
          </h1>
          <time dateTime={article.date}>{displayDate(article.date)}</time>
        </header>
        <div className={styles.cover}>
          <Image
            src={newsImage(article.image)}
            alt={copy.alt}
            width={1440}
            height={960}
            loading="eager"
          />
        </div>
        <div className={`${styles.wrap} ${styles.articleBody}`}>
          <h2>{copy.heading}</h2>
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>Về HUDA</h2>
          {aboutHuda.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link className={`${styles.pill} huda-button`} href="/tin-tuc/">
            Quay lại danh sách tin <span className="huda-arrow" aria-hidden="true" />
          </Link>
        </div>
      </article>
      <section className={`${styles.wrap} ${styles.related}`} aria-labelledby="related-news">
        <h2 id="related-news">Bài viết liên quan</h2>
        <ul className={styles.grid}>
          {relatedCards
            .filter((item) => item.slug !== article.slug)
            .map((item) => {
              const related = news.find((entry) => entry.slug === item.slug);
              if (!related) return null;
              const title = item.title ?? related.cardTitle;
              return (
                <li key={related.slug}>
                  <Image
                    src={newsImage(item.artwork ?? related.image)}
                    alt=""
                    width={820}
                    height={540}
                  />
                  <p className={styles.articleTag}>{related.category}</p>
                  <time className={styles.tabletMeta} dateTime={related.date}>
                    {displayDate(related.date)}
                  </time>
                  <h3>{title}</h3>
                  <p>{item.summary}</p>
                  <Link href={newsHref(related.slug)} aria-label={`Đọc tiếp: ${title}`}>
                    Đọc tiếp <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              );
            })}
        </ul>
      </section>
    </main>
  );
}
