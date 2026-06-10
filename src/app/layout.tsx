import type { Metadata } from "next";
import { Inter, Sora, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Aditya Tripathi — Data Analyst & Financial Markets",
  description:
    "Self-taught Data Analyst specialising in financial markets. Builder of FinPulse (NLP sentiment tracker), Business 360 (Power BI), and quant finance tools. Available for Data Analyst, Business Analyst, and Financial Analyst roles.",
  keywords: [
    "Aditya Tripathi",
    "Data Analyst",
    "Financial Analyst",
    "Python",
    "Power BI",
    "NLP",
    "FinPulse",
    "Sentiment Analysis",
    "Lucknow",
    "India",
  ],
  authors: [{ name: "Aditya Tripathi" }],
  openGraph: {
    title: "Aditya Tripathi — Data Analyst & Financial Markets",
    description:
      "Self-taught data professional building tools that turn market noise into actionable signals. 500+ news sources, 84% NLP accuracy, 3 live projects.",
    type: "website",
    locale: "en_IN",
    siteName: "Aditya Tripathi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Tripathi — Data Analyst & Financial Markets",
    description:
      "Self-taught data professional specialising in financial markets. Builder of FinPulse and Business 360.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
