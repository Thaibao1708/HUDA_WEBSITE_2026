"use client";

import { useEffect } from "react";

const MAX_TILT = 14;

// Nghiêng ảnh sản phẩm theo con trỏ chuột. Gắn `data-depth` vào khung chứa ảnh;
// CSS đọc hai biến --tilt-x, --tilt-y. Không chạy trên màn hình cảm ứng
// hoặc khi người dùng bật "giảm chuyển động".
export function ProductDepth() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const frameOf = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>("[data-depth]") : null;

    const onMove = (event: PointerEvent) => {
      const frame = frameOf(event.target);
      if (!frame || reducedMotion.matches) return;
      const box = frame.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      frame.style.setProperty("--tilt-x", `${-y * MAX_TILT}deg`);
      frame.style.setProperty("--tilt-y", `${x * MAX_TILT * 2}deg`);
    };
    const onOut = (event: PointerEvent) => {
      const frame = frameOf(event.target);
      if (!frame || frame.contains(event.relatedTarget as Node | null)) return;
      frame.style.removeProperty("--tilt-x");
      frame.style.removeProperty("--tilt-y");
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}
