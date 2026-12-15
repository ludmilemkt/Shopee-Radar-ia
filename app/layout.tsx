
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopee Radar AI",
  description: "Painel de análise de produtos para afiliados Shopee."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
