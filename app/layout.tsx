import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SNP International School Siem Reap", template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  keywords: [
    "SNP International School", "SNP International School Siem Reap",
    "international school Siem Reap", "kindergarten Siem Reap",
    "primary school Siem Reap", "secondary school Cambodia",
    "Grades 1 to 12 Cambodia", "school Prasat Bakong",
    "English school Cambodia", "Khmer school", "computer skills school",
    "children school Siem Reap", "book a school tour",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: ["/favicon.png"],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: site.url,
    images: [{ url: "/images/home/cover-walk-school.webp", alt: "SNP International School Siem Reap students in uniform walking to school" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/images/home/cover-walk-school.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#2fbf0a" };

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-noto",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={notoSans.variable}>
      <body>
        <JsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
