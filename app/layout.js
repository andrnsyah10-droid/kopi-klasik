import { Libre_Caslon_Text, Work_Sans } from "next/font/google";
import "./globals.css";

const caslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const work = Work_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Kedai Kopi Klasik — Katalog Produk",
  description: "Katalog produk UMKM Kedai Kopi Klasik. Tugas Cloud Computing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${caslon.variable} ${work.variable}`}>
      <body>{children}</body>
    </html>
  );
}
