import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { Preloader } from "@/components/preloader";
import { CustomCursor } from "@/components/custom-cursor";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const description =
  "Erick Koine builds with Python and Django, designs graphics, and handles ICT support. WordPress websites and technical work from Nairobi.";

export const metadata: Metadata = {
  title: "Erick Koine — Developer, Designer, ICT",
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Erick Koine — Developer, Designer, ICT",
    description,
    url: siteUrl,
    siteName: "Erick Koine",
    type: "website",
    images: [{ url: "/erick.png", alt: "Erick Koine" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Erick Koine — Developer, Designer, ICT",
    description,
    images: ["/erick.png"],
  },
  icons: { icon: "/emk-logo-color.svg" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} antialiased min-h-dvh font-sans`}
      >
        <ThemeProvider>
          <Preloader />
          <SiteHeader />
          <PageTransition>
            {children}
            <Footer />
          </PageTransition>
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
