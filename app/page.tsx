import Image from "next/image";
import Link from "next/link";

import { HeroVideo } from "@/components/hero-video";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductLink } from "./san-pham/product-ui";
import { products } from "./san-pham/products";
import { displayDate, news, newsHref } from "./tin-tuc/news";
import styles from "./page.module.css";

const featured: Partial<Record<string, [string, string, string?]>> = {
  "huda-original": [
    "original",
    "Một thương hiệu bia đậm tình miền Trung. Chất lượng hảo hạng cũng là cơ sở để Huda nhận được nhiều huy chương và giải thưởng quốc tế.",
    "Trong gần 30 năm qua, Huda giúp mọi người cảm thấy tự hào là một phần của miền Trung. Gần 30 năm chân thành gắn kết với người tiêu dùng bằng uy tín và chất lượng. Một thương hiệu bia đậm tình miền Trung.",
  ],
  "huda-gold": [
    "gold",
    "Huda Gold là dòng bia cao cấp của Huda, được nấu với loại đại mạch Pilsner tinh chọn cùng các hoa bia quý hiếm.",
  ],
  "huda-ice-twist": [
    "ice",
    "Huda Ice Twist – Bia sảng khoái cho cuộc vui nối dài",
  ],
};

const newsArtwork: Partial<Record<string, string>> = {
  "beach-water": "beach",
  "ice-blast": "ice",
  festival: "fest",
};
const eventImages: Partial<Record<string, string>> = {
  "beach-water": "beach",
  football: "football",
  festival: "festival",
};

function HomeNewsCards({ events = false }: { events?: boolean }) {
  return (
    <div className={styles.newsGrid}>
      {news.map(({ slug, cardTitle, image, date }) => {
        const artwork = (events ? eventImages : newsArtwork)[image];
        if (!artwork) return null;
        return (
          <Reveal key={slug}>
            <article>
              <Link href={newsHref(slug)}>
                <picture>
                  <source
                    media="(min-width: 1024px)"
                    srcSet={
                      events
                        ? `/images/home-event-${artwork}-desktop.webp`
                        : `/images/home-news-desktop-${artwork}.webp`
                    }
                  />
                  <Image
                    src={
                      events
                        ? `/images/home-event-${artwork}-mobile.webp`
                        : `/images/home-news-mobile-${artwork}.webp`
                    }
                    alt=""
                    width={800}
                    height={550}
                  />
                </picture>
                {events && image === "beach-water" && (
                  <span className={styles.eventTag}>Sự kiện</span>
                )}
                {events ? (
                  <div className={styles.eventCaption}>
                    <time dateTime={date}>{displayDate(date)}</time>
                    <h3>{cardTitle}</h3>
                  </div>
                ) : (
                  <h3>{cardTitle}</h3>
                )}
              </Link>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section
        id="home-top"
        className={styles.hero}
        aria-labelledby="home-title"
        tabIndex={-1}
      >
        <SiteHeader />
        <h1 id="home-title" tabIndex={-1}>
          Đậm tình
          <br />
          miền <span className={styles.heroAccent}>Trung</span>
        </h1>
        <div className={styles.heroActions}>
          <Link className="huda-button" href="#about-heading">
            Khám phá HUDA
          </Link>
          <Link
            className="huda-button huda-button--store"
            href="#story-heading"
          >
            Xem câu chuyện
          </Link>
        </div>
        <div className={styles.heroMedia}>
          <HeroVideo />
          <div className={styles.heroOverlay} />
        </div>
      </section>

      <Reveal>
        <section className={styles.intro} aria-labelledby="about-heading">
          <div className={styles.introTitle}>
            <h2 id="about-heading" className={styles.kicker}>
              Về HUDA
            </h2>
            <h3>
              Một thương hiệu lớn lên cùng nắng, gió, biển và nghĩa tình miền
              Trung.
            </h3>
          </div>
          <div className={styles.introCopy}>
            <p>
              HUDA là thương hiệu bia gắn bó với miền Trung từ năm 1990, được
              nấu tại Huế và hiện thuộc hệ thống Carlsberg Việt Nam. Hơn ba thập
              kỷ qua, HUDA đồng hành cùng những mùa lễ hội, những dịp sum vầy và
              các hoạt động vì cộng đồng trong vùng.
            </p>
            <Link className="huda-button" href="/ve-huda">
              Tìm hiểu về HUDA{" "}
              <span className="huda-arrow" aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.introArt}>
            <picture>
              <source
                media="(min-width: 1024px)"
                srcSet="/images/home-sunset.webp"
              />
              <Image
                src="/images/home-lantern.webp"
                alt="Hoàng hôn trên mặt nước miền Trung"
                width={458}
                height={541}
              />
            </picture>
            <picture>
              <source
                media="(min-width: 1024px)"
                srcSet="/images/home-boats.webp"
              />
              <Image
                src="/images/home-food.webp"
                alt="Thuyền đánh cá trên bờ biển miền Trung"
                width={460}
                height={390}
              />
            </picture>
          </div>
          <Image
            className={styles.introFoam}
            src="/images/home-foam.svg"
            alt=""
            width={244}
            height={58}
          />
        </section>
      </Reveal>

      <section
        className={styles.milestones}
        aria-labelledby="milestone-heading"
      >
        <p className={styles.kicker}>HÀNH TRÌNH</p>
        <h2 id="milestone-heading">Dấu mốc</h2>
        <div className={styles.timeline}>
          {[
            [
              "1990",
              "Thương hiệu HUDA ra đời tại Huế, gắn với vùng đất miền Trung.",
            ],
            [
              "1994",
              "Carlsberg trở thành cổ đông của công ty sở hữu thương hiệu, mở đường cho giai đoạn phát triển mới.",
            ],
            [
              "2018",
              "Ra mắt HUDA Ice Blast tại Lễ hội Bia Quốc tế, trong khuôn khổ Festival Huế 2018.",
            ],
          ].map(([year, copy]) => (
            <Reveal key={year}>
              <article>
                <strong>{year}</strong>
                <p>{copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className={styles.story} aria-labelledby="story-heading">
          <picture>
            <Image
              src="/images/home-people.webp"
              alt="HUDA đồng hành cùng cộng đồng miền Trung"
              fill
              sizes="100vw"
            />
          </picture>
          <div>
            <h2 id="story-heading">Câu chuyện</h2>
            <p>
              Đó là cách HUDA kể về con người, ẩm thực và vùng đất đã nuôi dưỡng
              bản sắc của mình.
            </p>
            <h3>Con người</h3>
            <p>
              Cùng cộng đồng, HUDA gửi quà Tết đến các hộ gia đình có hoàn cảnh
              đặc biệt tại nhiều tỉnh miền Trung, nơi nghĩa tình luôn được đặt
              lên trước.
            </p>
            <Link
              className={`${styles.storyAction} huda-button huda-button--store`}
              href="/ve-huda"
            >
              Khám phá câu chuyện{" "}
              <span className="huda-arrow" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Reveal>

      <section className={styles.products} aria-labelledby="products-heading">
        <p className={styles.kicker}>KHÁM PHÁ</p>
        <h2 id="products-heading">Sản phẩm nổi bật</h2>
        <div className={styles.productGrid}>
          {products.map(
            ({ slug, name, alcohol, volume, packaging, compactDetail }) => {
              const entry = featured[slug];
              if (!entry) return null;
              const [image, summary, mobileCopy] = entry;
              return (
                <Reveal key={slug}>
                  <article>
                    <div className={styles.productInfo}>
                      <h3>{name}</h3>
                      <p className={styles.productSummary}>{summary}</p>
                      <p className={styles.productSpecs}>
                        <span>{volume}</span> <span>{alcohol}</span>{" "}
                        <span>{packaging}</span>
                      </p>
                    </div>
                    <picture
                      className={
                        slug === "huda-gold"
                          ? `${styles.productArt} ${styles.goldArt}`
                          : styles.productArt
                      }
                    >
                      <source
                        media="(min-width: 1024px)"
                        srcSet={`/images/home-product-${image}.webp`}
                      />
                      <Image
                        src={`/images/product-${image}.webp`}
                        alt={`Bia ${name}`}
                        width={430}
                        height={570}
                      />
                    </picture>
                    <div className={styles.productCopy}>
                      <p>{mobileCopy ?? compactDetail}</p>
                      <ProductLink
                        href={`/san-pham/${slug}/`}
                        label="Xem chi tiết"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            },
          )}
        </div>
        <ProductLink
          href="/san-pham/"
          label="Xem tất cả sản phẩm"
          variant="outline"
        />
      </section>

      <section className={styles.news} aria-labelledby="news-heading">
        <h2 id="news-heading">Tin tức &amp; hoạt động</h2>
        <Link
          className={`${styles.newsActionWide} huda-button huda-button--store`}
          href="/tin-tuc/"
        >
          Xem tất cả tin tức <span className="huda-arrow" aria-hidden="true" />
        </Link>
        <HomeNewsCards />
        <Link
          className={`${styles.newsActionCompact} huda-button huda-button--store`}
          href="/tin-tuc/"
        >
          Xem tất cả tin tức <span className="huda-arrow" aria-hidden="true" />
        </Link>
      </section>

      <section className={styles.events} aria-labelledby="events-heading">
        <h2 id="events-heading">Chương trình &amp; sự kiện</h2>
        <p className={styles.eventsIntro}>
          Những sự kiện nổi bật của thương hiệu HUDA.
        </p>
        <HomeNewsCards events />
        <p className={styles.eventsNote}>
          Nội dung dành cho người từ đủ 18 tuổi trở lên. Vui lòng uống có trách
          nhiệm.
        </p>
      </section>

      <Reveal>
        <section className={styles.storeCta} aria-labelledby="store-heading">
          <span aria-hidden="true" className={styles.storeQuote}>
            “
          </span>
          <h2 id="store-heading">
            Tìm điểm bán HUDA chính thức ở gần bạn trên toàn quốc.
          </h2>
          <Link className="huda-button" href="/tim-diem-ban/">
            Tìm điểm bán <span className="huda-arrow" aria-hidden="true" />
          </Link>
          <div className={styles.storeArt}>
            {["coop", "lotte", "go"].map((store) => (
              <picture key={store}>
                <source
                  media="(min-width: 1024px)"
                  srcSet={`/images/home-store-${store}-desktop.webp`}
                />
                <Image
                  src={`/images/home-store-${store}-mobile.webp`}
                  alt=""
                  width={200}
                  height={280}
                />
              </picture>
            ))}
          </div>
          <a
            className={`${styles.storeTop} huda-control`}
            href="#home-top"
            aria-label="Về đầu trang"
          />
        </section>
      </Reveal>
      <SiteFooter />
    </main>
  );
}
