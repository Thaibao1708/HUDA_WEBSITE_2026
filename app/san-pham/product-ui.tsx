import Image from "next/image";
import Link from "next/link";
import type { Product } from "./products";
import styles from "./products.module.css";

export function ProductBreadcrumb({ name }: { name?: string }) {
  return <nav className={styles.breadcrumb} aria-label="Breadcrumb">
    <Link href="/">Trang chủ</Link><span aria-hidden="true">/</span>
    {name ? <><Link href="/san-pham/">Sản phẩm</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span></> : <span aria-current="page">Sản phẩm</span>}
  </nav>;
}

export function ProductChips({ product }: { product: Product }) {
  return <ul className={styles.chips} aria-label="Thuộc tính sản phẩm">
    {[product.volume, product.alcohol, product.packaging].map((value) => <li key={value}>{value}</li>)}
  </ul>;
}

export function ProductImage({ product, detail = false }: { product: Product; detail?: boolean }) {
  const base = `/images/catalog/${product.slug}`;
  return <picture className={styles.packshot}>
    <source media="(min-width: 1024px)" srcSet={`${base}-${detail ? "detail" : "list"}.webp`} />
    <Image src={`${base}-mobile.webp`} width={240} height={760} alt={`Chai bia ${product.name}`} loading={detail ? "eager" : "lazy"} />
  </picture>;
}

export function ProductLink({ href, label, name, variant = "primary" }: { href: string; label: string; name?: string; variant?: "primary" | "outline" | "store" }) {
  return <Link href={href} className={`${styles.action} huda-button${variant === "primary" ? "" : ` huda-button--${variant}`}`} aria-label={name ? `${label}: ${name}` : undefined}>
    {label}<span className="huda-arrow" aria-hidden="true" />
  </Link>;
}
