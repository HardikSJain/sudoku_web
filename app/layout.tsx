import type { Metadata } from "next";
import { Space_Mono, DM_Mono } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "no bs sudoku",
  description: "sudoku done right. no ads, no paywalls, no dark patterns.",
  openGraph: {
    title: "no bs sudoku",
    description: "sudoku done right. no ads, no paywalls, no dark patterns.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
