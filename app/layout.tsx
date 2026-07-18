import type { Metadata } from "next";
import { Archivo, Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-latin", display: "swap" });
const noto = Noto_Sans_SC({ subsets: ["latin"], variable: "--font-cjk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Robot Hub", template: "%s · Robot Hub" },
  description: "Authorized robot discovery and procurement consultation for manufacturing and logistics.",
  openGraph: { type: "website", siteName: "Robot Hub" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${noto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
