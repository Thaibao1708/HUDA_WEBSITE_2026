import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { aboutCopy, aboutMilestones } from "./about-copy";
import styles from "./page.module.css";

const stories = [
  {
    title: "Dấu mốc",
    image: "/images/about-milestone.webp",
    mobileImage: "/images/about-milestone-mobile.webp",
    alt: "Các phiên bản lon HUDA trong hành trình hơn 30 năm gắn kết với miền Trung",
    copy: aboutCopy.history,
    milestones: true,
  },
  {
    title: "Giá trị",
    id: "gia-tri",
    image: "/images/about-values.webp",
    mobileImage: "/images/about-values-mobile.webp",
    alt: "HUDA đồng hành và sẻ chia cùng cộng đồng miền Trung",
    copy: aboutCopy.values,
    milestones: false,
  },
  {
    title: "Định vị",
    id: "dinh-vi",
    image: "/images/about-positioning.webp",
    mobileImage: "/images/about-positioning-mobile.webp",
    alt: "Dây chuyền sản xuất bia HUDA tại nhà máy Phú Bài, Huế",
    copy: aboutCopy.positioning,
    milestones: false,
  },
] as const;

export default function AboutPage() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="about-title">
        <picture>
          <source
            media="(max-width: 1023px)"
            srcSet="/images/about-hero-mobile.webp"
          />
          <Image
            className={styles.heroImage}
            src="/images/about-hero-update.jpg"
            alt="Bờ biển miền Trung sôi động bên chai bia HUDA"
            fill
            priority
            sizes="100vw"
          />
        </picture>
        <div className={styles.overlay} />
        <SiteHeader />
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <span>Về HUDA</span>
        </nav>
        <div className={styles.heroTitle}>
          <Image
            src="/images/about-flourish.svg"
            alt=""
            width={510}
            height={52}
            aria-hidden="true"
          />
          <h1 id="about-title" tabIndex={-1}>
            Về HUDA
          </h1>
        </div>
      </section>

      <section className={styles.history} aria-labelledby="history-title">
        <h2 id="history-title" tabIndex={-1}>
          Lịch sử hình thành
        </h2>
        <div className={styles.stories}>
          {stories.map((story, index) => (
            <Reveal key={story.title}>
              <article
                className={`${styles.story} ${styles[`story${index + 1}`]}`}
              >
                <picture className={styles.storyPicture}>
                  <source
                    media="(max-width: 767px)"
                    srcSet={story.mobileImage}
                  />
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 767px) 342px, 700px"
                  />
                </picture>
                <div className={styles.storyText}>
                  <h3
                    id={"id" in story ? story.id : undefined}
                    tabIndex={"id" in story ? -1 : undefined}
                  >
                    {story.title}
                  </h3>
                  {story.milestones ? (
                    <p className={styles.mobileMilestones}>
                      {aboutMilestones.map(([year, copy]) => (
                        <span key={year}>
                          <b>{year}</b> <span>{copy}</span>
                        </span>
                      ))}
                    </p>
                  ) : null}
                  <p
                    className={
                      story.milestones ? styles.desktopCopy : undefined
                    }
                  >
                    {story.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
