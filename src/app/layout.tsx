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
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Ein Jeong", description: site.description, images: ["/og.jpg"] },
  verification: { google: "_YJlO90eSoye2AQOhbkRAzNbejzCGiTgAD4RNR3NtHc" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f7" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

// Sets light or dark before the page paints, so there is no flash.
const themeScript = `try{var t=localStorage.getItem("ej-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
