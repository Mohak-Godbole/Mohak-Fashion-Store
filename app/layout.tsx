import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Atelier — Luxury Fashion",
  description:
    "A premium cinematic fashion editorial experience. Discover timeless elegance through four curated collections.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
