import type { Metadata, Viewport } from "next";
import { Manrope, Archivo } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

const body = Manrope({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const display = Archivo({ subsets: ["latin"], variable: "--f-display", display: "swap", axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s | ${site.fullName}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.fullName,
  category: "marketing",
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.fullName,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.fullName,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#190306",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
