import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductBreadcrumb, ProductChips, ProductImage, ProductLink } from "./product-ui";
import { products } from "./products";
import styles from "./products.module.css";

export default function ProductList() {
  return <div className={styles.page}>
    <SiteHeader variant="catalog" />
    <main>
      <section className={styles.hero} aria-labelledby="catalog-title">
        <div className={styles.heroImage}>
          <Image src="/images/catalog/hero-mobile.webp" alt="" fill sizes="100vw" />
        </div>
        <ProductBreadcrumb />
        <h1 id="catalog-title" tabIndex={-1}>Sản phẩm<span className={styles.tabletOnly}> HUDA</span></h1>
        <Link className={styles.scroll} href="#danh-sach" aria-label="Cuộn xuống danh sách sản phẩm">↓</Link>
      </section>
      <div className={`${styles.container} ${styles.list}`} id="danh-sach">
        {products.map((product) => <Reveal key={product.slug}>
          <article className={styles.listCard} aria-labelledby={product.slug}>
            <div className={styles.identity}><h2 id={product.slug}>{product.name}</h2><ProductChips product={product} /></div>
            <ProductImage product={product} />
            <div className={styles.cardCopy}>
              <p><span className={styles.wideCopy}>{product.description}</span><span className={styles.compactCopy}>{product.compactDescription}</span></p>
              <ProductLink href={`/san-pham/${product.slug}/`} label="Xem chi tiết" name={product.name} />
            </div>
          </article>
        </Reveal>)}
      </div>
      <section className={`${styles.container} ${styles.storeCta}`} aria-labelledby="catalog-store-title">
        <span className={styles.quote} aria-hidden="true">“</span>
        <h2 id="catalog-store-title">Tìm điểm bán HUDA chính thức ở gần bạn trên toàn quốc.</h2>
        <ProductLink href="/tim-diem-ban/" label="Tìm điểm bán" variant="store" />
        <div className={styles.storeArt} aria-hidden="true">
          {['lantern', 'boats', 'rice'].map((photo) => <Image key={photo} src={`/images/catalog/${photo}.webp`} alt="" width={320} height={400} />)}
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
