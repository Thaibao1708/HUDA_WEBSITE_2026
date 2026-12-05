import Image from "next/image";
import Link from "next/link";

import { HeroVideo } from "@/components/hero-video";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "./page.module.css";

const products = [
  ["HUDA ORIGINAL", "/images/product-original.webp", "4,7%", "330 ml (chai)", "Trong gần 30 năm qua, Huda giúp mọi người cảm thấy tự hào là một phần của miền Trung. Gần 30 năm chân thành gắn kết với người tiêu dùng bằng uy tín và chất lượng. Một thương hiệu bia đậm tình miền Trung."],
  ["HUDA Gold", "/images/product-gold.webp", "4,7%", "330 ml", "Huda Gold là dòng bia cao cấp của Huda, được nấu với loại đại mạch Pilsner tinh chọn cùng các hoa bia quý hiếm. Nhờ vậy Huda Gold mang lại hương vị mạch nha tươi mát dịu nhẹ để hòa quyện hoàn hảo cùng ẩm thực cay nồng Miền Trung."],
  ["HUDA Ice Twist", "/images/product-ice.webp", "4,2%", "330 ml / 250 ml", "Huda Ice Twist là dòng bia sảng khoái, dịu nhẹ và dễ uống, ngày càng được giới trẻ ưa chuộng trong những buổi gặp gỡ và tiệc vui cùng bạn bè. Mang tinh thần “Cho cuộc vui nối dài”, Huda Ice Twist như một con sóng niềm vui, góp phần làm cho hàng triệu khoảnh khắc sum họp trở nên sôi động và ý nghĩa hơn."],
] as const;

const news = [
  ["10/07/2026", "Đại nhạc hội biển sôi động HUDA Beach Water Fest 2026", "/images/news-1.webp"],
  ["10/8/2018", "Dòng bia HUDA Ice Blast chính thức ra mắt tại Huế 2018", "/images/news-2.webp"],
  ["10/08/2026", "Bùng nổ cảm xúc cùng lễ hội bia tại Festival Huế 2024", "/images/news-3.webp"],
] as const;

export default function Home() {
  return <main>
    <section className={styles.hero} aria-labelledby="home-title">
      <SiteHeader />
      <h1 id="home-title" tabIndex={-1}>Đậm tình<br />miền Trung</h1>
      <div className={styles.heroActions}><Link className={styles.button} href="#about-heading">Khám phá HUDA</Link><Link className={styles.buttonLight} href="#story-heading">Xem câu chuyện</Link></div>
      <div className={styles.heroMedia}><HeroVideo /><div className={styles.heroOverlay} /></div>
    </section>

    <Reveal><section className={styles.intro} aria-labelledby="about-heading">
      <div><h2 id="about-heading" className={styles.kicker}>Về HUDA</h2><h3>Một thương hiệu lớn lên cùng nắng, gió, biển và nghĩa tình miền Trung.</h3></div>
      <div><p>HUDA là thương hiệu bia gắn bó với miền Trung từ năm 1990, được nấu tại Huế và hiện thuộc hệ thống Carlsberg Việt Nam. Hơn ba thập kỷ qua, HUDA đồng hành cùng những mùa lễ hội, những dịp sum vầy và các hoạt động vì cộng đồng trong vùng.</p><Link className={styles.button} href="/ve-huda">Tìm hiểu về HUDA <span>↗</span></Link></div>
      <div className={styles.introArt}><Image src="/images/home-lantern.webp" alt="Phố đèn lồng" width={458} height={541} /><Image src="/images/home-food.webp" alt="Ẩm thực miền Trung" width={460} height={390} /></div>
    </section></Reveal>

    <section className={styles.milestones} aria-labelledby="milestone-heading">
      <p className={styles.kicker}>HÀNH TRÌNH</p><h2 id="milestone-heading">Dấu mốc</h2>
      <div className={styles.timeline}>{[["1990", "Thương hiệu HUDA ra đời tại Huế, gắn với vùng đất miền Trung."], ["1994", "Carlsberg trở thành cổ đông của công ty sở hữu thương hiệu, mở đường cho giai đoạn phát triển mới."], ["2018", "Ra mắt HUDA Ice Blast tại Lễ hội Bia Quốc tế, trong khuôn khổ Festival Huế 2018."]].map(([year, copy]) => <Reveal key={year}><article><strong>{year}</strong><p>{copy}</p></article></Reveal>)}</div>
    </section>

    <Reveal><section className={styles.story} aria-labelledby="story-heading">
      <picture><Image src="/images/home-people.webp" alt="HUDA đồng hành cùng cộng đồng miền Trung" fill sizes="100vw" /></picture>
      <div><p className={styles.kicker}>ĐẬM TÌNH MIỀN TRUNG</p><h2 id="story-heading">Câu chuyện</h2><p>Đó là cách HUDA kể về con người, ẩm thực và vùng đất đã nuôi dưỡng bản sắc của mình.</p><h3>Con người</h3><p>Cùng cộng đồng, HUDA gửi quà Tết đến các hộ gia đình có hoàn cảnh đặc biệt tại nhiều tỉnh miền Trung, nơi nghĩa tình luôn được đặt lên trước.</p><Link className={styles.buttonLight} href="/ve-huda">Khám phá câu chuyện <span>↗</span></Link></div>
    </section></Reveal>

    <section className={styles.products} aria-labelledby="products-heading"><p className={styles.kicker}>KHÁM PHÁ</p><h2 id="products-heading">Sản phẩm nổi bật</h2>
      <div className={styles.productGrid}>
        {products.map(([name, image, abv, size, description]) => <Reveal key={name}><article>
          <div className={styles.productInfo}><h3>{name}</h3><p className={styles.productSpecs}><span>{size}</span> <span>{abv} vol</span></p></div>
          <Image src={image} alt={`Bia ${name}`} width={430} height={570} />
          <div className={styles.productCopy}><p>{description}</p><Link className={styles.button} href="/san-pham">Xem chi tiết <span aria-hidden="true">↗</span></Link></div>
        </article></Reveal>)}
      </div>
      <Link className={styles.button} href="/san-pham">Xem tất cả sản phẩm <span>↗</span></Link>
    </section>

    <section className={styles.news} aria-labelledby="news-heading"><p className={styles.kicker}>CẬP NHẬT</p><h2 id="news-heading">Tin tức &amp; hoạt động</h2><div className={styles.newsGrid}>{news.map(([date, title, image]) => <Reveal key={title}><article><Image src={image} alt="" width={700} height={450} /><p>{date}</p><h3>{title}</h3></article></Reveal>)}</div><Link className={styles.button} href="/tin-tuc">Xem tất cả tin tức <span>↗</span></Link></section>

    <Reveal><section className={styles.storeCta} aria-labelledby="store-heading"><div><p className={styles.kicker}>HUDA GẦN BẠN</p><h2 id="store-heading">Tìm điểm bán gần bạn</h2><p>Tìm điểm bán HUDA chính thức ở gần bạn trên toàn quốc.</p><Link className={styles.buttonLight} href="/tim-diem-ban">Tìm điểm bán <span>↗</span></Link></div><div className={styles.storeArt}><Image src="/images/store-lantern.webp" alt="" width={399} height={434} /><Image src="/images/store-coast.webp" alt="" width={431} height={502} /><Image src="/images/home-rice.webp" alt="" width={260} height={340} /></div></section></Reveal>
    <SiteFooter />
  </main>;
}
