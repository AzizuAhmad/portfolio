import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const siteUrl = "https://your-domain.com"; // TODO: replace with this site's actual production domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Azizu Ahmad Rozaki — Data Analyst & AI Practitioner",
    template: "%s | Azizu Ahmad Rozaki",
  },
  description:
    "Data Analyst with 1+ years building BI dashboards, automating reporting, and driving data-informed decisions across multi-entity operations serving 20,000+ users. Published IEEE researcher (99% model accuracy) in Python, SQL, Power BI, and Tableau.",
  keywords: [
    "Data Analyst",
    "AI Practitioner",
    "Business Intelligence",
    "Power BI",
    "Tableau",
    "Machine Learning",
    "Deep Learning",
    "IEEE Research",
  ],
  authors: [{ name: "Azizu Ahmad Rozaki", url: siteUrl }],
  creator: "Azizu Ahmad Rozaki",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Azizu Ahmad Rozaki — Data Analyst & AI Practitioner",
    title: "Azizu Ahmad Rozaki — Data Analyst & AI Practitioner",
    description:
      "BI dashboards, automated reporting, and published deep learning research — built for measurable operational impact.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Azizu Ahmad Rozaki — Data Analyst & AI Practitioner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Azizu Ahmad Rozaki — Data Analyst & AI Practitioner",
    description:
      "BI dashboards, automated reporting, and published deep learning research — built for measurable operational impact.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-zinc-950 font-sans text-zinc-200 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
