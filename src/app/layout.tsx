import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/content";
import { Nav, Footer } from "@/components/Chrome";
import "./globals.css";

// Inter Tight (SIL Open Font License), self-hosted variable font.
const sans = localFont({
  src: "../fonts/inter-tight.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Ein Jeong",
  description: site.description,
  openGraph: {
    title: "Ein Jeong",
    description: site.description,
    url: site.url,
    siteName: "Ein Jeong",
    images: [{ url: "/og-ej.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Ein Jeong", description: site.description, images: ["/og-ej.jpg"] },
  verification: { google: "_YJlO90eSoye2AQOhbkRAzNbejzCGiTgAD4RNR3NtHc" },
};

export const viewport: Viewport = { themeColor: "#f7f7f7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <Nav />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
