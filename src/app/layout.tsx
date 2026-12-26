import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Public_Sans } from "next/font/google";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Diario de lectura", template: "%s · Diario de lectura" },
  description: "Anotá cada día lo que leíste y lo que te quedó de cada libro.",
};

export const viewport: Viewport = {
  themeColor: "#25185e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${publicSans.variable} ${barlow.variable}`}>
      <body>{children}</body>
    </html>
  );
}
