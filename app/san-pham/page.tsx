import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductBreadcrumb, ProductChips, ProductImage, ProductLink } from "./product-ui";
import { products, type Product } from "./products";
import styles from "./products.module.css";

function ProductCard({ product, format }: { product: Product; format?: "Chai" | "Lon" }) {
  const id = `${product.slug}${format === "Lon" ? "-lon" : ""}`;
  const name = `${product.name}${format === "Lon" ? " (lon)" : ""}`;
  return <Reveal>
    <article className={styles.listCard} aria-labelledby={id}>
      <div className={styles.identity}>
        <h2 id={id}>{name}</h2>
        <ProductChips product={{ alcohol: product.alcohol, packaging: format ?? product.packaging, volume: format === "Lon" ? undefined : product.volume }} />
      </div>
      <ProductImage product={product} format={format} />
      <div className={styles.cardCopy}>
        <p><span className={styles.wideCopy}>{product.description}</span><span className={styles.compactCopy}>{format === "Lon" && product.slug === "huda-gold" ? product.detail : product.compactDescription}</span></p>
        <ProductLink href={`/san-pham/${product.slug}/`} label="Xem chi tiết" name={name} />
      </div>
    </article>
  </Reveal>;
}

export default function ProductList() {
  const variants = products.filter(({ slug }) => slug === "huda-gold" || slug === "huda-ice-twist");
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
        <div className={styles.listRows}>{products.filter(({ packaging }) => packaging !== "Lon").map((product) =>
          <ProductCard key={product.slug} product={product} format={variants.includes(product) ? "Chai" : undefined} />
        )}</div>
        <details className={styles.more}>
          <summary>
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="70" height="70" rx="35" stroke="currentColor" strokeWidth="2" />
              <path d="M24 30L36 42L48 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={styles.moreLabel}>Xem thêm</span><span className={styles.lessLabel}>Thu gọn</span>
          </summary>
          <div className={styles.listRows}>
            {variants.map((product) => <ProductCard key={product.slug} product={product} format="Lon" />)}
            {products.filter(({ packaging }) => packaging === "Lon").map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </details>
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
