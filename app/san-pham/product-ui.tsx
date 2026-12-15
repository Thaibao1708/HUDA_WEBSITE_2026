import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/products";
import styles from "./products.module.css";

export function ProductBreadcrumb({ name }: { name?: string }) {
  return (
    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
      <Link href="/">Trang chủ</Link>
      <span aria-hidden="true">/</span>
      {name ? (
        <>
          <Link href="/san-pham/">Sản phẩm</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{name}</span>
        </>
      ) : (
        <span aria-current="page">Sản phẩm</span>
      )}
    </nav>
  );
}

export function ProductChips({
  product,
}: {
  product: Pick<Product, "alcohol" | "packaging"> & { volume?: string };
}) {
  return (
    <ul className={styles.chips} aria-label="Thuộc tính sản phẩm">
      {[product.volume, product.alcohol, product.packaging].map(
        (value) => value && <li key={value}>{value}</li>,
      )}
    </ul>
  );
}

export function ProductImage({
  product,
  detail = false,
  format,
}: {
  product: Product;
  detail?: boolean;
  format?: "Chai" | "Lon";
}) {
  const base = `/images/catalog/${product.slug}`;
  const artwork = `${base}-${format === "Chai" ? "bottle" : "list"}.webp`;
  return (
    <picture className={styles.packshot} data-depth>
      {!format && (
        <source media="(min-width: 1024px)" srcSet={detail ? `${base}-detail.webp` : artwork} />
      )}
      <Image
        src={format ? artwork : `${base}-mobile.webp`}
        width={product.packaging === "Lon" ? 341 : 240}
        height={product.packaging === "Lon" ? 640 : 760}
        alt={format === "Lon" ? `Lon bia ${product.name}` : `Bao bì ${product.name}`}
        loading={detail ? "eager" : "lazy"}
      />
    </picture>
  );
}

export function ProductLink({
  href,
  label,
  name,
  variant = "primary",
}: {
  href: string;
  label: string;
  name?: string;
  variant?: "primary" | "outline" | "store";
}) {
  return (
    <Link
      href={href}
      className={`${styles.action} huda-button${variant === "primary" ? "" : ` huda-button--${variant}`}`}
      aria-label={name ? `${label}: ${name}` : undefined}
    >
      {label}
      <span className="huda-arrow" aria-hidden="true" />
    </Link>
  );
}
