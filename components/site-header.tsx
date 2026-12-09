"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./site-header.module.css";

const navigation = [
  ["Về HUDA", "/ve-huda"],
  ["Sản phẩm", "/san-pham"],
  ["Tin tức & hoạt động", "/tin-tuc"],
] as const;

export function SiteHeader({
  onLight = false,
  activeSection,
  variant,
}: {
  onLight?: boolean;
  activeSection?: string;
  variant?: "light" | "catalog";
}) {
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    node?.showModal();
    (open === "search" ? searchInput : closeButton).current?.focus();
    return () => node?.close();
  }, [open]);

  const closeDialog = () => {
    setOpen(null);
    requestAnimationFrame(() => (open === "search" ? searchButton : menuButton).current?.focus());
  };

  const keepFocus = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const controls = Array.from(
      dialog.current?.querySelectorAll<HTMLElement>("a[href], button, input") ?? [],
    ).filter((control) => control.getClientRects().length);
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header
      role="banner"
      className={`${styles.header} ${onLight || variant === "light" ? styles.onLight : variant === "catalog" ? styles.catalog : ""}`}
    >
      <Link href="/" className={styles.logoLink} aria-label="HUDA — trang chủ">
        <Image src="/images/huda-logo.webp" alt="HUDA" width={120} height={80} priority />
      </Link>

      <nav className={styles.desktopNav} aria-label="Điều hướng chính">
        {navigation.map(([label, href]) => (
          <Link key={href} href={href} aria-current={activeSection === href ? "true" : undefined}>
            {label}
          </Link>
        ))}
      </nav>

      <div className={styles.utilities}>
        <button
          ref={searchButton}
          type="button"
          className={`${styles.search} huda-control`}
          aria-label="Tìm kiếm"
          aria-haspopup="dialog"
          onClick={() => setOpen("search")}
        >
          <Image src="/images/search.svg" alt="" width={22} height={22} />
        </button>
        <Link href="/lien-he" className={`${styles.contact} huda-button huda-button--contact`}>
          Liên hệ <span className="huda-arrow" aria-hidden="true" />
        </Link>
        {activeSection !== "/tim-diem-ban" && (
          <Link href="/tim-diem-ban" className={`${styles.store} huda-button huda-button--store`}>
            Tìm điểm bán <span className="huda-arrow" aria-hidden="true" />
          </Link>
        )}
        <button
          ref={menuButton}
          className={`${styles.menuButton} huda-control`}
          type="button"
          aria-expanded={open === "menu"}
          aria-controls="mobile-menu"
          aria-label="Mở menu"
          onClick={() => setOpen("menu")}
        >
          <Image src="/images/menu.svg" alt="" width={44} height={44} />
        </button>
      </div>

      {open === "menu" && (
        <dialog
          ref={dialog}
          className={styles.mobileMenu}
          id="mobile-menu"
          aria-label="Menu chính"
          onKeyDown={keepFocus}
          onCancel={(event) => {
            event.preventDefault();
            closeDialog();
          }}
        >
          <div className={styles.menuTop}>
            <Image src="/images/huda-logo.webp" alt="HUDA" width={96} height={64} />
            <button
              ref={closeButton}
              className="huda-close"
              type="button"
              onClick={closeDialog}
              aria-label="Đóng menu"
            >
              ×
            </button>
          </div>
          <nav aria-label="Điều hướng mobile">
            {navigation.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={closeDialog}
                aria-current={activeSection === href ? "true" : undefined}
              >
                {label}
              </Link>
            ))}
            <Link href="/lien-he" onClick={closeDialog}>
              Liên hệ
            </Link>
            <Link
              href="/tim-diem-ban"
              onClick={closeDialog}
              aria-current={activeSection === "/tim-diem-ban" ? "page" : undefined}
            >
              Tìm điểm bán
            </Link>
          </nav>
        </dialog>
      )}
      {open === "search" && (
        <dialog
          ref={dialog}
          className={styles.searchDialog}
          aria-label="Tìm kiếm"
          onKeyDown={keepFocus}
          onCancel={(event) => {
            event.preventDefault();
            closeDialog();
          }}
        >
          <div className={styles.menuTop}>
            <Image src="/images/huda-logo.webp" alt="HUDA" width={96} height={64} />
            <button
              className="huda-close"
              type="button"
              onClick={closeDialog}
              aria-label="Đóng tìm kiếm"
            >
              ×
            </button>
          </div>
          <p className={styles.searchTagline}>
            Đậm tình
            <br />
            miền Trung
          </p>
          <form action="/tim-kiem/" role="search" className={styles.overlayForm}>
            <input
              ref={searchInput}
              type="search"
              name="q"
              aria-label="Từ khóa"
              placeholder="Nhập nội dung cần tìm kiếm..."
              required
              maxLength={160}
            />
            <button className="huda-control" type="submit" aria-label="Tìm">
              <Image src="/images/search.svg" alt="" width={22} height={22} />
            </button>
          </form>
          <p className={styles.tabletLabel}>Gợi ý từ khóa</p>
          <nav className={styles.shortcuts} aria-label="Gợi ý tìm kiếm">
            <Link href="/san-pham/" onClick={closeDialog}>
              Sản phẩm
            </Link>
            <Link
              className={styles.tabletLabel}
              href="/tim-kiem/?q=Đậm+tình+miền+Trung"
              onClick={closeDialog}
            >
              Đậm tình miền Trung
            </Link>
            <Link href="/tin-tuc/" onClick={closeDialog}>
              Tin tức
            </Link>
            <Link href="/tim-diem-ban/" onClick={closeDialog}>
              Điểm bán
            </Link>
            <Link className={styles.compactShortcut} href="/lien-he/" onClick={closeDialog}>
              Liên hệ
            </Link>
          </nav>
          <p className={styles.tabletLabel}>Trang phổ biến</p>
          <nav className={styles.popular} aria-label="Trang phổ biến">
            {[
              ["Sản phẩm", "/san-pham/"],
              ["Về HUDA", "/ve-huda/"],
              ["Đậm tình miền Trung", "/ve-huda/#gia-tri"],
              ["Tin tức & hoạt động", "/tin-tuc/"],
            ].map(([label, href], index) => (
              <Link
                key={href}
                className={index === 2 ? styles.tabletLabel : undefined}
                href={href}
                onClick={closeDialog}
              >
                {label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </dialog>
      )}
    </header>
  );
}
