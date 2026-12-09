"use client";

import { useState, type ReactNode } from "react";
import styles from "./products.module.css";

export function MoreProducts({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div
        id="san-pham-bo-sung"
        className={styles.listRows}
        hidden={!expanded}
        tabIndex={-1}
        ref={(section) => {
          if (expanded) section?.focus();
        }}
      >
        {expanded && children}
      </div>
      <button
        type="button"
        className={styles.more}
        aria-expanded={expanded}
        aria-controls="san-pham-bo-sung"
        onClick={() => setExpanded(!expanded)}
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="70" height="70" rx="35" stroke="currentColor" strokeWidth="2" />
          <path
            d="M24 30L36 42L48 30"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {expanded ? "Thu gọn" : "Xem thêm"}
      </button>
    </>
  );
}
