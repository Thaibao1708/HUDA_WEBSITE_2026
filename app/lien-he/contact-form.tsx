"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import styles from "./contact.module.css";

const disclaimer = "Biểu mẫu chỉ là bản demo, không gửi hoặc lưu dữ liệu.";
const fields = [
  {
    id: "name",
    label: "Họ và tên *",
    placeholder: "Nhập họ và tên",
    autoComplete: "name",
    required: true,
  },
  {
    id: "phone",
    label: "Số điện thoại *",
    placeholder: "Nhập số điện thoại",
    autoComplete: "tel",
    type: "tel",
    required: true,
  },
  { id: "email", label: "Email", placeholder: "Nhập email", autoComplete: "email", type: "email" },
  { id: "topic", label: "Chủ đề" },
  { id: "message", label: "Nội dung *", placeholder: "Nhập nội dung bạn muốn gửi", required: true },
] as const;

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const home = useRef<HTMLAnchorElement>(null);
  const submit = useRef<HTMLButtonElement>(null);

  function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const next: Record<string, string> = {};
    const getControl = (id: string) =>
      form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#contact-${id}`)!;
    const phone = getControl("phone").value.trim();
    if (!getControl("name").value.trim()) next.name = "Vui lòng nhập họ và tên";
    if (!phone) next.phone = "Vui lòng nhập số điện thoại";
    else if (!/^\+?\d{8,15}$/.test(phone.replace(/[\s().-]/g, "")))
      next.phone = "Số điện thoại chưa đúng định dạng";
    if (!getControl("email").validity.valid) next.email = "Email chưa đúng định dạng";
    if (!getControl("message").value.trim()) next.message = "Vui lòng nhập nội dung";
    if (getControl("consent").validity.valueMissing)
      next.consent = "Bạn cần đồng ý để hoàn tất demo";
    if (Object.keys(next).length) {
      flushSync(() => setErrors(next));
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setErrors({});
    form.reset();
    dialog.current?.showModal();
    close.current?.focus();
  }

  const errorProps = (id: string) => ({
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `contact-${id}-error` : undefined,
  });
  const errorText = (id: string) =>
    errors[id] && (
      <span id={`contact-${id}-error`} className={styles.error}>
        {errors[id]}
      </span>
    );

  return (
    <section aria-labelledby="contact-form-title" className={styles.formSection}>
      <h2 id="contact-form-title">Gửi yêu cầu cho HUDA</h2>
      <p className={styles.disclaimer}>{disclaimer}</p>
      <form
        aria-labelledby="contact-form-title"
        className={styles.form}
        noValidate
        autoComplete="off"
        onSubmit={validate}
      >
        {Object.keys(errors).length > 0 && (
          <p className={styles.summary} role="status">
            Vui lòng kiểm tra lại {Object.keys(errors).length} trường được đánh dấu.
          </p>
        )}
        {/* Controls intentionally have no name, so native submission cannot serialize demo data. */}
        {fields.map((field) => {
          const { id, label } = field;
          const control = { id: `contact-${id}`, ...errorProps(id) };
          return (
            <div
              key={id}
              className={
                id === "name" || id === "phone" ? `${styles.field} ${styles.half}` : styles.field
              }
            >
              <label htmlFor={control.id}>{label}</label>
              {id === "topic" ? (
                <>
                  <select {...control} defaultValue="" aria-describedby="contact-topic-options">
                    <option value="">Chọn chủ đề</option>
                    {["Góp ý", "Hợp tác", "Điểm bán", "Khác"].map((topic) => (
                      <option key={topic}>{topic}</option>
                    ))}
                  </select>
                  <span className={styles.topicOptions} id="contact-topic-options">
                    Góp ý / Hợp tác / Điểm bán / Khác
                  </span>
                </>
              ) : id === "message" ? (
                <textarea {...control} placeholder={field.placeholder} required />
              ) : (
                <input
                  {...control}
                  type={"type" in field ? field.type : "text"}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  required={"required" in field}
                />
              )}
              {errorText(id)}
            </div>
          );
        })}
        <div className={styles.consent}>
          <label>
            <input id="contact-consent" type="checkbox" required {...errorProps("consent")} /> Tôi
            đồng ý với Chính sách quyền riêng tư *
          </label>
          {errorText("consent")}
        </div>
        <button className={`${styles.pill} huda-button`} ref={submit} type="submit">
          Gửi liên hệ <span className="huda-arrow" aria-hidden="true" />
        </button>
      </form>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="contact-result-title"
        aria-describedby="contact-result-note"
        onClose={() => submit.current?.focus()}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const target =
            event.shiftKey && document.activeElement === close.current
              ? home.current
              : !event.shiftKey && document.activeElement === home.current
                ? close.current
                : null;
          if (!target) return;
          event.preventDefault();
          target.focus({ preventScroll: true });
          const modal = event.currentTarget;
          modal.scrollTop = target === close.current ? 0 : modal.scrollHeight;
        }}
      >
        <button
          className={`${styles.close} huda-close`}
          ref={close}
          type="button"
          aria-label="Đóng"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <picture className={styles.check}>
          <source
            media="(min-width: 1024px)"
            srcSet="/images/contact/check-desktop.svg"
            width={36}
            height={26}
          />
          <source
            media="(min-width: 768px)"
            srcSet="/images/contact/check-tablet.svg"
            width={35}
            height={28}
          />
          <Image
            src="/images/contact/check-mobile.svg"
            alt=""
            width={25}
            height={19}
            loading="eager"
          />
        </picture>
        <h2 id="contact-result-title">Hoàn tất demo liên hệ</h2>
        <p id="contact-result-note">{disclaimer}</p>
        {/* Plain navigation avoids speculative route requests when the popup opens. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className={`${styles.pill} huda-button`} ref={home} href="/">
          Về trang chủ <span className="huda-arrow" aria-hidden="true" />
        </a>
      </dialog>
    </section>
  );
}
