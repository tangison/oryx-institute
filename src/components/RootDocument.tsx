import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ConsentAnalytics } from "./ConsentAnalytics";
import { JsonLd } from "./JsonLd";
import { RouterProvider } from "../context/RouterContext";
import { ThemeProvider } from "../context/ThemeContext";
import type { Locale } from "../lib/router";
import { buildOrganizationSchema } from "../lib/schema";
import { SITE_ORIGIN } from "../lib/titles";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F3EB" },
    { media: "(prefers-color-scheme: dark)", color: "#12110F" },
  ],
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: "Oryx Institute",
  authors: [{ name: "Oryx Polytechnic Institute", url: SITE_ORIGIN }],
  creator: "Oryx Polytechnic Institute",
  publisher: "Oryx Polytechnic Institute",
  title: "Oryx Institute | Research, Practice and Ventures in Namibia",
  description:
    "Business counselling, primary market research and independent ventures from Oryx Institute across Namibia. Scope an engagement at oryxinstitute.org.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/brand/oryx-emblem.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Oryx Institute | Research, Practice and Ventures in Namibia",
    description:
      "Business counselling, primary market research and independent ventures from Oryx Institute. oryxinstitute.org",
    url: SITE_ORIGIN,
    siteName: "Oryx Institute",
    locale: "en_NA",
    type: "website",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "Oryx Institute: Research, Practice and Ventures in Namibia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oryx Institute | Research, Practice and Ventures in Namibia",
    description:
      "Business counselling, primary market research and independent ventures from Oryx Institute. oryxinstitute.org",
    images: ["/brand/og-default.png"],
  },
};

const THEME_INIT_SCRIPT = `try {
  if (localStorage.getItem("oryx-theme") === "dark") {
    document.documentElement.classList.add("dark");
    document.documentElement.dataset.theme = "dark";
  }
} catch (e) {}`;

export function RootDocument({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={plusJakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <JsonLd data={buildOrganizationSchema()} />
      </head>
      <body>
        <ThemeProvider>
          <RouterProvider>{children}</RouterProvider>
        </ThemeProvider>
        <ConsentAnalytics />
      </body>
    </html>
  );
}
