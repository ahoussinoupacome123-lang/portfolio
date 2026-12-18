import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { site } from "@/config/site";
import { cvAvailability } from "@/lib/cv";
import { withBase } from "@/lib/base-path";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import { CvProvider } from "@/components/providers/CvProvider";

const ogImage = `${site.url}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s · ${site.name}`,
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  applicationName: `${site.name} — Portfolio`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: `${site.name} — Portfolio`,
    title: site.seo.title,
    description: site.seo.description,
    images: [{ url: ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // basePath is not applied to metadata URLs automatically — prefix them so the
  // icons and manifest resolve when the site is served from /<repo> on Pages.
  icons: {
    icon: [
      { url: withBase("/favicon.svg"), type: "image/svg+xml" },
      { url: withBase("/favicon.ico"), sizes: "any" },
    ],
    apple: withBase("/apple-touch-icon.png"),
  },
  manifest: withBase("/site.webmanifest"),
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
};

/** Structured data so a recruiter's search engine understands who this is. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.seo.description,
  url: site.url,
  email: `mailto:ahoussinoupacome123@gmail.com`,
  address: { "@type": "PostalAddress", addressLocality: "Cotonou", addressCountry: "BJ" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "EPITECH Benin" },
  knowsLanguage: ["French", "English", "Spanish", "Fon", "Twi"],
  knowsAbout: ["Software Engineering", "Web Development", "Artificial Intelligence", "Cybersecurity"],
  sameAs: ["https://github.com/ahoussinoupacome123-lang"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cvAvailable = cvAvailability();

  return (
    <html lang={site.locale} suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        {/* Applies the stored theme before first paint — no flash of the wrong palette. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <CvProvider available={cvAvailable}>{children}</CvProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
