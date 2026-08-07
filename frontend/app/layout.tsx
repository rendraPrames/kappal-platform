import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "KAPPAL — Lintas Generasi", template: "%s · KAPPAL" },
  description: "Arsip digital, direktori anggota, dan ruang temu lintas generasi KAPPAL.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><Header /><main>{children}</main><Footer /></body></html>;
}
