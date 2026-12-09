import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AgeGate } from "@/components/layout/age-gate";
import "./globals.css";

export const metadata: Metadata = {
  title: "HUDA — Đậm tình miền Trung",
  description: "Website thương hiệu HUDA.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <AgeGate>{children}</AgeGate>
      </body>
    </html>
  );
}
