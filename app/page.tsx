import Image from "next/image";
import Link from "next/link";
import { AgeGate } from "@/components/age-gate";
import { HeroVideo } from "@/components/hero-video";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "./page.module.css";

const products = [
  ["HUDA ORIGINAL", "/images/product-original.webp", "4.7%", "330 ml"],
  ["HUDA GOLD", "/images/product-gold.webp", "5.0%", "330 ml"],
  ["HUDA ICE TWIST", "/images/product-ice.webp", "4.7%", "330 ml"],
] as const;

const news = [
  ["12.05.2026", "HUDA ra mắt diện mạo mới, tiếp nối tinh thần miền Trung", "/images/news-1.webp"],
  ["28.04.2026", "HUDA chính thức giới thiệu mùa hè đậm tình", "/images/news-2.webp"],
  ["15.03.2026", "HUDA Ice Twist ra mắt lon mới", "/images/news-3.webp"],
] as const;

export default function Home() {
  return <main><AgeGate>
    <section className={styles.hero} aria-labelledby="home-title">
      <HeroVideo />
      <div className={styles.heroOverlay} />
      <SiteHeader />
      <h1 id="home-title">Đậm tình<br />miền Trung</h1>
    </section>

    <Reveal><section className={styles.intro} aria-labelledby="about-heading">
      <div><h2 id="about-heading" className={styles.kicker}>Về HUDA</h2><h3>Một thương hiệu lớn lên cùng nắng, gió, biển và nghĩa tình miền Trung.</h3></div>
      <div><p>HUDA là thương hiệu bia gắn bó với miền Trung từ năm 1990, được nấu tại Huế và hiện thuộc hệ thống Carlsberg Việt Nam. Hơn ba thập kỷ qua, HUDA đồng hành cùng những mùa lễ hội, những dịp sum vầy và các hoạt động vì cộng đồng trong vùng.</p><Link className={styles.button} href="/ve-huda">Tìm hiểu về HUDA <span>↗</span></Link></div>
    </section></Reveal>

    <section className={styles.milestones} aria-labelledby="milestone-heading">
      <p className={styles.kicker}>HÀNH TRÌNH</p><h2 id="milestone-heading">Dấu mốc</h2>
      <div className={styles.timeline}>{[["1990", "Thương hiệu HUDA ra đời tại Huế, gắn với vùng đất miền Trung."], ["1994", "Carlsberg trở thành cổ đông, mở đường cho giai đoạn phát triển mới."], ["2018", "Ra mắt HUDA Ice Blast trong khuôn khổ Festival Huế 2018."]].map(([year, copy]) => <Reveal key={year}><article><strong>{year}</strong><p>{copy}</p></article></Reveal>)}</div>
    </section>

    <Reveal><section className={styles.story} aria-labelledby="story-heading">
      <picture><source media="(max-width: 767px)" srcSet="/images/home-story-mobile.webp" /><Image src="/images/home-people.webp" alt="HUDA đồng hành cùng cộng đồng miền Trung" fill sizes="100vw" /></picture>
      <div><p className={styles.kicker}>ĐẬM TÌNH MIỀN TRUNG</p><h2 id="story-heading">Câu chuyện</h2><p>Đó là cách HUDA kể về con người, ẩm thực và vùng đất đã nuôi dưỡng bản sắc của mình.</p><Link className={styles.buttonLight} href="/ve-huda">Khám phá câu chuyện <span>↗</span></Link></div>
    </section></Reveal>

    <section className={styles.products} aria-labelledby="products-heading"><p className={styles.kicker}>KHÁM PHÁ</p><h2 id="products-heading">Sản phẩm nổi bật</h2><div className={styles.productGrid}>{products.map(([name, image, abv, size]) => <Reveal key={name}><article><Image src={image} alt={`Lon bia ${name}`} width={430} height={570} /><h3>{name}</h3><p>{abv} ABV <span>•</span> {size}</p><Link href="/san-pham">Xem chi tiết ↗</Link></article></Reveal>)}</div></section>

    <section className={styles.news} aria-labelledby="news-heading"><p className={styles.kicker}>CẬP NHẬT</p><h2 id="news-heading">Tin tức &amp; hoạt động</h2><div className={styles.newsGrid}>{news.map(([date, title, image]) => <Reveal key={title}><article><Image src={image} alt="" width={700} height={450} /><p>{date}</p><h3>{title}</h3></article></Reveal>)}</div><Link className={styles.button} href="/tin-tuc">Xem tất cả tin tức <span>↗</span></Link></section>

    <Reveal><section className={styles.storeCta} aria-labelledby="store-heading"><Image src="/images/home-rice.webp" alt="Ruộng lúa miền Trung" fill sizes="100vw" /><div><p className={styles.kicker}>HUDA GẦN BẠN</p><h2 id="store-heading">Tìm điểm bán gần bạn</h2><Link className={styles.buttonLight} href="/tim-diem-ban">Tìm điểm bán <span>↗</span></Link></div></section></Reveal>
    <SiteFooter />
  </AgeGate></main>;
}
