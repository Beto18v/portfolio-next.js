import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { LenisProvider } from "@/components/shared/lenis-provider";
import { Navbar } from "@/components/shared/navbar";
import { MobileBottomNav } from "@/components/shared/mobile-bottom-nav";
import { Footer } from "@/components/shared/footer";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleProvider } from "@/components/shared/locale-provider";

const inter = Inter({ subsets: ["latin"] });
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nival.is-a.dev"),
  title: siteConfig.seo.title[siteConfig.defaultLocale],
  description: siteConfig.seo.description[siteConfig.defaultLocale],
  openGraph: {
    title: siteConfig.seo.title[siteConfig.defaultLocale],
    description: siteConfig.seo.description[siteConfig.defaultLocale],
    url: "https://nival.is-a.dev",
    siteName: "Nicolas Valenzuela",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1901,
        height: 911,
        alt: siteConfig.seo.title[siteConfig.defaultLocale],
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title[siteConfig.defaultLocale],
    description: siteConfig.seo.description[siteConfig.defaultLocale],
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

  return (
    <html lang={siteConfig.defaultLocale} suppressHydrationWarning>
      <body
        className={cn(
          inter.className,
          fraunces.variable,
          "min-h-screen bg-background antialiased",
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LocaleProvider>
            <LenisProvider>
              <div className="relative flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
                <MobileBottomNav />
                <WhatsAppButton />
              </div>
            </LenisProvider>
          </LocaleProvider>
        </ThemeProvider>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
