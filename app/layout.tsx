import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Binance Square Content Playbook",
  description: "Top 10 high-engagement Binance Square posts curated by an expert creator."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
