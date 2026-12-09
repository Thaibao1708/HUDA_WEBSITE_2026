import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "./news.module.css";

export default function NewsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <SiteHeader onLight activeSection="/tin-tuc" />
      {children}
      <SiteFooter />
    </div>
  );
}
