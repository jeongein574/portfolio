import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/content";
import "./globals.css";

// Bricolage Grotesque (SIL Open Font License), self-hosted. Variable axes: weight, width, optical size.
const bricolage = localFont({
  src: "../fonts/bricolage.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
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
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Ein Jeong", description: site.description, images: ["/og.jpg"] },
  verification: { google: "_YJlO90eSoye2AQOhbkRAzNbejzCGiTgAD4RNR3NtHc" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
