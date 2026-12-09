import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StoreLocator } from "./store-locator";
import styles from "./stores.module.css";

export default function StoresPage() {
  return (
    <div className={styles.shell}>
      <SiteHeader activeSection="/tim-diem-ban" />
      <StoreLocator />
      <SiteFooter />
    </div>
  );
}
