import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig, images } from "@/constants/config";
import ScrollProgress from "@/components/ui/scroll-progress";
import CursorGlow from "@/components/ui/cursor-glow";
import BackToTop from "@/components/ui/back-to-top";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "G.R.I.D",
    "student society",
    "technology society",
    "software development",
    "university club",
    "research and development",
    "student innovation",
  ],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: images.favicon,
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: images.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [images.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};
// ADDING META DATA (RABEET)
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GRID PNEC NUST ",
  verification: {
    google: "-czSGb1nshRhe0uEWE9my8g0xBvc1c7fIc0gfHrp_Z4",
  
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0E0E17" },
    { media: "(prefers-color-scheme: light)", color: "#F4F2EC" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          value={{ dark: "dark", light: "light" }}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <CursorGlow />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
