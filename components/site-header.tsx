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

export function SiteHeader({ variant = "overlay" }: { variant?: "overlay" | "light" | "catalog" }) {
export function SiteHeader({ onLight = false, activeSection }: { onLight?: boolean; activeSection?: string }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    node?.showModal();
    closeButton.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => menuButton.current?.focus());
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      node?.close();
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    requestAnimationFrame(() => menuButton.current?.focus());
  };

  const keepFocusInMenu = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const controls = dialog.current?.querySelectorAll<HTMLElement>("a, button");
    if (!controls?.length) return;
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
    <header role="banner" className={`${styles.header} ${styles[variant] ?? ""}`}>
    <header role="banner" className={onLight ? `${styles.header} ${styles.onLight}` : styles.header}>
      <Link href="/ve-huda" className={styles.logoLink} aria-label="HUDA — trang Về HUDA">
        <Image src="/images/huda-logo.webp" alt="HUDA" width={120} height={80} priority />
      </Link>

      <nav className={styles.desktopNav} aria-label="Điều hướng chính">
        {navigation.map(([label, href]) => (
          <Link key={href} href={href} aria-current={activeSection === href ? "true" : undefined}>{label}</Link>
        ))}
      </nav>

      <div className={styles.utilities}>
        <Link href="/tim-kiem" className={styles.search} aria-label="Tìm kiếm">
          <Image src="/images/search.svg" alt="" width={22} height={22} />
        </Link>
        <Link href="/lien-he" className={styles.contact}>Liên hệ <span aria-hidden="true">↗</span></Link>
        {activeSection !== "/tim-diem-ban" && <Link href="/tim-diem-ban" className={styles.store}>Tìm điểm bán <span aria-hidden="true">↗</span></Link>}
        <button
          ref={menuButton}
          className={styles.menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Mở menu"
          onClick={() => setOpen(true)}
        >
          <Image src="/images/menu.svg" alt="" width={44} height={44} />
        </button>
      </div>

      {open && (
        <dialog ref={dialog} className={styles.mobileMenu} id="mobile-menu" aria-label="Menu chính" onKeyDown={keepFocusInMenu} onCancel={(event) => { event.preventDefault(); closeMenu(); }}>
          <div className={styles.menuTop}>
            <Image src="/images/huda-logo.webp" alt="HUDA" width={96} height={64} />
            <button ref={closeButton} type="button" onClick={closeMenu} aria-label="Đóng menu">×</button>
          </div>
          <nav aria-label="Điều hướng mobile">
            {navigation.map(([label, href]) => (
              <Link key={href} href={href} onClick={closeMenu} aria-current={activeSection === href ? "true" : undefined}>{label}</Link>
            ))}
            <Link href="/lien-he" onClick={closeMenu}>Liên hệ</Link>
            <Link href="/tim-diem-ban" onClick={closeMenu} aria-current={activeSection === "/tim-diem-ban" ? "page" : undefined}>Tìm điểm bán</Link>
          </nav>
        </dialog>
      )}
    </header>
  );
}
