"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AGE_GATE_DURATION_MS, isAdultDecisionValid } from "./age-gate-state";
import styles from "./age-gate.module.css";

type GateState = "question" | "underage" | "confirmed" | "allowed";

export function AgeGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GateState>("question");
  const dialog = useRef<HTMLDialogElement>(null);
  const adultButton = useRef<HTMLButtonElement>(null);
  const exitLink = useRef<HTMLAnchorElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);
  const headingContainer = useRef<HTMLDivElement>(null);
  const confirmed = useRef(false);

  useEffect(() => {
    const modal = dialog.current;
    if (modal && !modal.matches(":modal")) {
      modal.removeAttribute("open");
      modal.showModal();
    }
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        if (sessionStorage.getItem("huda-underage") === "true") {
          setState("underage");
          return;
        }
      } catch {
        /* Local storage can still be available. */
      }
      try {
        if (isAdultDecisionValid(localStorage.getItem("huda-age-gate"))) setState("allowed");
      } catch {
        /* Without storage, ask on every visit. */
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (state === "question") adultButton.current?.focus();
    else if (state === "underage") exitLink.current?.focus();
    else if (state === "confirmed") {
      continueButton.current?.focus();
      const timer = window.setTimeout(() => setState("allowed"), 1500);
      return () => window.clearTimeout(timer);
    } else {
      // Fragment targets are not in the initial HTML while the gate blocks entry.
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && headingContainer.current?.contains(target)) {
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      } else if (confirmed.current) headingContainer.current?.querySelector("h1")?.focus();
    }
  }, [state]);

  const keepFocus = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const controls = dialog.current?.querySelectorAll<HTMLElement>("button, a");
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

  const allow = () => {
    try {
      localStorage.setItem(
        "huda-age-gate",
        JSON.stringify({ expiresAt: Date.now() + AGE_GATE_DURATION_MS }),
      );
    } catch {
      /* Keep this decision in memory. */
    }
    confirmed.current = true;
    setState("confirmed");
  };

  const deny = () => {
    try {
      sessionStorage.setItem("huda-underage", "true");
    } catch {
      /* Keep this decision in memory. */
    }
    setState("underage");
  };

  return (
    <>
      {state !== "allowed" && (
        <dialog
          ref={dialog}
          className={styles.backdrop}
          aria-label="Xác nhận độ tuổi"
          open
          onCancel={(event) => event.preventDefault()}
          onKeyDown={keepFocus}
        >
          <section className={styles.card}>
            <Image src="/images/home-logo.webp" alt="HUDA" width={120} height={80} priority />
            {state === "question" ? (
              <>
                <p className={styles.eyebrow}>DÀNH CHO NGƯỜI TỪ ĐỦ 18 TUỔI</p>
                <h2>Bạn đã đủ 18 tuổi chưa?</h2>
                <p>
                  Website này có thông tin về sản phẩm bia và chỉ dành cho người từ đủ 18 tuổi trở
                  lên. Vui lòng xác nhận độ tuổi để tiếp tục.
                </p>
                <div className={styles.actions}>
                  <button ref={adultButton} className="huda-button" type="button" onClick={allow}>
                    Tôi đủ 18 tuổi
                  </button>
                  <button className="huda-button huda-button--outline" type="button" onClick={deny}>
                    Tôi chưa đủ 18 tuổi
                  </button>
                </div>
              </>
            ) : state === "confirmed" ? (
              <>
                <p className={styles.eyebrow}>XÁC NHẬN THÀNH CÔNG</p>
                <h2>Cảm ơn bạn!</h2>
                <p>Đang đưa bạn vào website...</p>
                <button
                  ref={continueButton}
                  className="huda-button"
                  type="button"
                  onClick={() => setState("allowed")}
                >
                  Tự động chuyển tới Trang chủ <span className="huda-arrow" aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <p className={styles.eyebrow}>CHƯA THỂ TRUY CẬP</p>
                <h2>Rất tiếc, bạn chưa thể truy cập</h2>
                <p>
                  Website này chỉ dành cho người từ đủ 18 tuổi trở lên, nên hiện tại bạn chưa thể
                  xem nội dung.
                </p>
                <a
                  ref={exitLink}
                  className="huda-button huda-button--outline"
                  href="https://www.google.com/"
                >
                  Rời khỏi website <span className="huda-arrow" aria-hidden="true" />
                </a>
                <small>Bạn có thể quay lại khi đủ 18 tuổi.</small>
              </>
            )}
          </section>
        </dialog>
      )}
      {state === "allowed" && <div ref={headingContainer}>{children}</div>}
    </>
  );
}
