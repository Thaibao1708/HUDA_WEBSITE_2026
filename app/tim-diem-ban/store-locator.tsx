"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import styles from "./stores.module.css";

const cities = ["Toàn quốc", "Thành phố Đà Nẵng", "Tỉnh Quảng Trị", "Cà Mau"] as const;
type Store = {
  name: string;
  city: (typeof cities)[number];
  district?: string;
  address: string;
  hours: string;
  phone: string;
};
const stores: Store[] = [
  {
    name: "WinMart & WinMart+",
    city: "Toàn quốc",
    address: "Hệ thống siêu thị và cửa hàng WinMart trên toàn quốc.",
    hours: "08:00 – 21:00",
    phone: "0247 106 6866",
  },
  {
    name: "Nhà phân phối Hoa Dung",
    city: "Thành phố Đà Nẵng",
    district: "Hải Châu",
    address: "147 đường 3 Tháng 2, Hải Châu, TP. Đà Nẵng.",
    hours: "Liên hệ đại lý",
    phone: "0236 3820 935",
  },
  {
    name: "Nhà phân phối Nam Hưng",
    city: "Tỉnh Quảng Trị",
    district: "Phường Nam Đông Hà",
    address: "219 Lê Duẩn, Phường Nam Đông Hà, tỉnh Quảng Trị",
    hours: "Liên hệ đại lý",
    phone: "0233 3852 735",
  },
  {
    name: "Co.opmart",
    city: "Toàn quốc",
    address: "Hệ thống siêu thị Co.opmart thuộc Saigon Co.op.",
    hours: "07:00 – 22:00",
    phone: "1900 5555 68",
  },
];
const emptyCopy =
  "Hiện chưa có thông tin điểm bán xác thực cho khu vực bạn chọn. Bạn có thể thử khu vực khác hoặc liên hệ với HUDA.";

function Artwork({ group }: { group: "hero" | "empty" | "cta" }) {
  return (
    <div className={group === "cta" ? styles.ctaArt : styles.heroArt} aria-hidden="true">
      {(group === "cta" ? ["lantern", "coast", "rice"] : ["lantern", "coast"]).map((image) => (
        <picture key={image}>
          {group !== "empty" && (
            <source
              media="(max-width: 767px)"
              srcSet={`/images/stores/${group}-${image}-mobile.webp`}
            />
          )}
          <Image
            src={`/images/stores/${group}-${image}.webp`}
            alt=""
            width={398}
            height={520}
            loading={group === "cta" ? "lazy" : "eager"}
          />
        </picture>
      ))}
    </div>
  );
}

function MapDialog({ store, onClose }: { store: Store; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const directions = useRef<HTMLAnchorElement>(null);
  const closeBottom = useRef<HTMLButtonElement>(null);
  const chain = store.city === "Toàn quốc";
  const query = encodeURIComponent(chain ? store.name : store.address);
  const maps = "https://www.google.com/maps";

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    close.current?.focus();
    return () => node?.close();
  }, []);

  function containFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    // ponytail: map is a preview; use Google Maps for interaction outside the dialog.
    const last = closeBottom.current?.getClientRects().length
      ? closeBottom.current
      : directions.current;
    if (event.shiftKey && document.activeElement === close.current) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      close.current?.focus();
    }
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="map-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={containFocus}
    >
      <div className={styles.mapCard}>
        <button
          ref={close}
          className={`${styles.closeIcon} huda-close`}
          type="button"
          aria-label="Đóng bản đồ"
          onClick={onClose}
        >
          ×
        </button>
        <div className={styles.mapHeading}>
          <h2 id="map-title">{store.name}</h2>
          <p>{store.address}</p>
        </div>
        <iframe
          inert
          className={styles.mapFrame}
          title={`Bản đồ: ${store.name}`}
          src={`${maps}?q=${query}&output=embed`}
          tabIndex={-1}
          referrerPolicy="no-referrer"
        />
        <dl className={styles.mapDetails}>
          <dt>Giờ mở cửa</dt>
          <dd>{store.hours}</dd>
          <dt>Điện thoại</dt>
          <dd>{store.phone}</dd>
        </dl>
        <div className={styles.mapActions}>
          <a
            ref={directions}
            className="huda-button"
            href={
              chain
                ? `${maps}/search/?api=1&query=${query}`
                : `${maps}/dir/?api=1&destination=${query}`
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            Chỉ đường <span className="huda-arrow" aria-hidden="true" />
          </a>
          <button
            ref={closeBottom}
            className={`${styles.closeBottom} huda-button huda-button--outline`}
            type="button"
            onClick={onClose}
          >
            Đóng <span className="huda-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function StoreLocator() {
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [filter, setFilter] = useState({ city: "", district: "" });
  const [selected, setSelected] = useState<Store | null>(null);
  const mapTrigger = useRef<HTMLButtonElement>(null);
  const districts = stores
    .filter((store) => store.city === city)
    .flatMap((store) => store.district ?? []);
  const results = stores.filter(
    (store) =>
      (!filter.city || store.city === filter.city) &&
      (!filter.district || store.district === filter.district),
  );
  const empty = results.length === 0;

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilter({ city, district });
  }

  return (
    <main>
      <section
        className={`${styles.hero} ${empty ? styles.heroEmpty : ""}`}
        aria-labelledby="store-title"
      >
        <div className={styles.heroContent}>
          <nav className={styles.breadcrumb} aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">Tìm điểm bán</span>
          </nav>
          <h1 id="store-title" tabIndex={-1}>
            Tìm điểm bán <br />
            gần bạn
          </h1>
          <form className={styles.filters} onSubmit={search} aria-label="Lọc điểm bán">
            <select
              aria-label="Chọn tỉnh / thành phố"
              value={city}
              onChange={(event) => {
                setCity(event.target.value);
                setDistrict("");
              }}
            >
              <option value="">Chọn tỉnh / thành phố</option>
              {cities.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <select
              aria-label="Chọn quận / huyện"
              value={district}
              disabled={!districts.length}
              onChange={(event) => setDistrict(event.target.value)}
            >
              <option value="">Chọn quận / huyện</option>
              {districts.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <button className="huda-button huda-button--store" type="submit">
              Tìm điểm bán <span className="huda-arrow" aria-hidden="true" />
            </button>
          </form>
        </div>
        <Artwork group={empty ? "empty" : "hero"} />
      </section>
      <p role="status" className={styles.srOnly}>
        {results.length} điểm bán
        {filter.city && ` — ${[filter.city, filter.district].filter(Boolean).join(", ")}`}
      </p>
      {empty ? (
        <section className={`${styles.container} ${styles.empty}`} aria-labelledby="empty-title">
          <h2 id="empty-title">Chưa có điểm bán trong khu vực này</h2>
          <p>{emptyCopy}</p>
          <Link className="huda-button" href="/lien-he/">
            Liên hệ với HUDA <span className="huda-arrow" aria-hidden="true" />
          </Link>
        </section>
      ) : (
        <>
          <section className={styles.container} aria-label="Danh sách điểm bán">
            <p className={styles.dataNote}>Chỉ hiển thị điểm bán có dữ liệu được xác thực.</p>
            {results.map((store) => (
              <article key={store.name} className={styles.store}>
                <div>
                  <h2>{store.name}</h2>
                  <span className={styles.chip}>{store.city}</span>
                </div>
                <div className={styles.details}>
                  <p>{store.address}</p>
                  <p>
                    Giờ mở cửa: {store.hours}
                    <br />
                    Điện thoại: <a href={`tel:${store.phone.replaceAll(" ", "")}`}>{store.phone}</a>
                  </p>
                </div>
                <button
                  className={`${styles.pin} huda-control`}
                  type="button"
                  aria-label={`Mở bản đồ: ${store.name}`}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    mapTrigger.current = event.currentTarget;
                    setSelected(store);
                  }}
                >
                  <picture>
                    <source media="(max-width: 767px)" srcSet="/images/stores/pin-mobile.svg" />
                    <Image src="/images/stores/pin.svg" alt="" width={48} height={48} />
                  </picture>
                  <span>Mở bản đồ</span>
                </button>
              </article>
            ))}
            {/* ponytail: four records only; enable pagination when more verified stores are supplied. */}
            <div className={styles.more}>
              <button className="huda-button huda-button--outline" type="button" disabled>
                Xem thêm điểm bán <span className="huda-arrow" aria-hidden="true" />
              </button>
            </div>
          </section>
          <section className={`${styles.container} ${styles.cta}`} aria-labelledby="store-contact">
            <span className={styles.quote} aria-hidden="true">
              “
            </span>
            <h2 id="store-contact">Không thấy điểm bán phù hợp? Hãy liên hệ với HUDA.</h2>
            <Link className="huda-button huda-button--outline" href="/lien-he/">
              Liên hệ <span className="huda-arrow" aria-hidden="true" />
            </Link>
            <Artwork group="cta" />
          </section>
        </>
      )}
      {selected && (
        <MapDialog
          store={selected}
          onClose={() => {
            setSelected(null);
            requestAnimationFrame(() => mapTrigger.current?.focus());
          }}
        />
      )}
    </main>
  );
}
