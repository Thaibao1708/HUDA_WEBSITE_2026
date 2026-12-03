"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AGE_GATE_DURATION_MS, isAdultDecisionValid } from "./age-gate-state";
import styles from "./age-gate.module.css";

type GateState = "question" | "underage" | "allowed";

export function AgeGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GateState>("question");
  const dialog = useRef<HTMLDialogElement>(null);
  const adultButton = useRef<HTMLButtonElement>(null);
  const exitLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (sessionStorage.getItem("huda-underage") === "true") setState("underage");
      else if (isAdultDecisionValid(localStorage.getItem("huda-age-gate"))) setState("allowed");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (state === "question" || state === "underage") {
      if (state === "question") adultButton.current?.focus();
      else exitLink.current?.focus();
    }
  }, [state]);


  const keepFocus = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const controls = dialog.current?.querySelectorAll<HTMLElement>("button, a");
    if (!controls?.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };

  const allow = () => {
    localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() + AGE_GATE_DURATION_MS }));
    sessionStorage.removeItem("huda-underage");
    setState("allowed");
  };

  const deny = () => {
    localStorage.removeItem("huda-age-gate");
    sessionStorage.setItem("huda-underage", "true");
    setState("underage");
  };

  return <>
    {state !== "allowed" && <dialog ref={dialog} className={styles.backdrop} aria-label="Xác nhận độ tuổi" open onCancel={(event) => event.preventDefault()} onKeyDown={keepFocus}>
      <section className={styles.card}>
        <Image src="/images/home-logo.webp" alt="HUDA" width={120} height={80} priority />
        {state === "question" ? <>
          <p className={styles.eyebrow}>NỘI DUNG DÀNH CHO NGƯỜI TỪ ĐỦ 18 TUỔI</p>
          <h2>Bạn đã đủ 18 tuổi?</h2>
          <p>Vui lòng xác nhận độ tuổi để tiếp tục khám phá HUDA.</p>
          <div className={styles.actions}>
            <button ref={adultButton} className={styles.primary} type="button" onClick={allow}>Tôi đã đủ 18 tuổi <span>↗</span></button>
            <button className={styles.secondary} type="button" onClick={deny}>Tôi chưa đủ 18 tuổi <span>↗</span></button>
          </div>
          <small>Bằng việc tiếp tục, bạn xác nhận mình đủ tuổi hợp pháp để xem nội dung về đồ uống có cồn.</small>
        </> : <>
          <p className={styles.eyebrow}>CHƯA THỂ TRUY CẬP</p>
          <h2>Rất tiếc, bạn chưa thể truy cập</h2>
          <p>Website này chỉ dành cho người từ đủ 18 tuổi trở lên, nên hiện tại bạn chưa thể xem nội dung.</p>
          <a ref={exitLink} className={styles.secondary} href="https://www.google.com/">Rời khỏi website <span>↗</span></a>
          <small>Bạn có thể quay lại khi đủ 18 tuổi.</small>
        </>}
      </section>
    </dialog>}
    <div inert={state !== "allowed" ? true : undefined} aria-hidden={state !== "allowed"}>{children}</div>
  </>;
}
