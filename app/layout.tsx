import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASST Tracker | Strive Bitcoin Treasury Intelligence",
  description:
    "Track the intrinsic value of Strive Inc ($ASST) based on Bitcoin holdings using the CEBE (Common Equity per Bitcoin Equivalent) metric.",
  openGraph: {
    title: "ASST Tracker — Strive Bitcoin Treasury Intelligence",
    description: "Live CEBE calculator, BTC price projections, and Strive business model breakdown.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
