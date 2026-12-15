import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductDepth } from "@/components/ui/product-depth";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductBreadcrumb, ProductChips, ProductImage, ProductLink } from "../product-ui";
import { products } from "@/content/products";
import styles from "../products.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const specs = [
    ["Dung tích", product.volume],
    ["Nồng độ cồn", product.alcohol],
    ["Thành phần", product.ingredients ?? "Nước, đại mạch, ngũ cốc, hoa bia"],
    ["Quy cách", product.packaging.replace(" · ", " - ")],
  ];
  const related = products
    .filter(
      (item) =>
        item !== product &&
        (slug === "huda-gold" || slug === "huda-ice-twist"
          ? item.slug === "huda-original" || item.slug === "huda-ice-blast"
          : item.slug !== "huda-ice-blast"),
    )
    .slice(0, 2);

  return (
    <div className={styles.page}>
      <ProductDepth />
      <SiteHeader variant="light" />
      <main className={styles.container}>
        <div className={styles.detailBreadcrumb}>
          <ProductBreadcrumb name={product.name} />
        </div>
        <div className={styles.detail}>
          {slug === "huda-ice-blast" ? (
            <figure className={styles.blastArt}>
              <ProductImage product={product} detail />
              <figcaption>
                Người dưới 18 tuổi
                <br />
                không được uống rượu bia
              </figcaption>
              <Image
                src="/images/catalog/huda-ice-blast-warning.webp"
                width={235}
                height={62}
                alt="18+; không uống rượu bia khi mang thai hoặc lái xe"
              />
            </figure>
          ) : (
            <ProductImage product={product} detail />
          )}
          <div className={styles.detailCopy}>
            <h1 tabIndex={-1}>{product.name}</h1>
            <ProductChips product={product} />
            <ProductLink href="/tim-diem-ban/" label="Tìm điểm bán" />
            <section className={styles.description}>
              <h2>Mô tả</h2>
              <p>
                <span className={styles.wideCopy}>{product.detail}</span>
                <span className={styles.compactCopy}>{product.compactDetail}</span>
              </p>
            </section>
            <details className={styles.specs} open>
              <summary>
                Thông số
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                  <path
                    d="M13 17l7 7 7-7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <dl>
                {specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        </div>
        <section className={styles.related} aria-labelledby="related-title">
          <h2 id="related-title">
            {slug === "huda-original" && <span className={styles.wideCopy}>Khám phá thêm</span>}
            <span className={slug === "huda-original" ? styles.compactCopy : undefined}>
              Sản phẩm khác
            </span>
          </h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <article className={styles.relatedCard} key={item.slug}>
                <div className={styles.relatedImage} data-depth>
                  <Image
                    src={`/images/catalog/${item.slug}-mobile.webp`}
                    width={item.packaging === "Lon" ? 341 : 240}
                    height={item.packaging === "Lon" ? 640 : 760}
                    alt={`Bao bì ${item.name}`}
                  />
                </div>
                <h3>{item.name}</h3>
                <div className={styles.relatedInfo}>
                  <ProductChips product={item} />
                  <ProductLink
                    href={`/san-pham/${item.slug}/`}
                    label="Xem chi tiết"
                    name={item.name}
                  />
                </div>
              </article>
            ))}
          </div>
          <ProductLink href="/san-pham/" label="Xem tất cả sản phẩm" variant="outline" />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
