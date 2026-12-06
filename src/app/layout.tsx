import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { JsonLd } from "../components/JsonLd";
import { RouterProvider } from "../context/RouterContext";
import { ThemeProvider } from "../context/ThemeContext";
import { buildOrganizationSchema } from "../lib/schema";
import { SITE_ORIGIN } from "../lib/titles";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F3EB" },
    { media: "(prefers-color-scheme: dark)", color: "#12110F" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: "Oryx Institute",
  authors: [{ name: "Oryx Polytechnic Institute", url: SITE_ORIGIN }],
  creator: "Oryx Polytechnic Institute",
  publisher: "Oryx Polytechnic Institute",
  title: "Oryx Institute | Research, Practice and Ventures in Namibia",
  description:
    "Namibian business counselling, primary market research and live Windhoek ventures from Oryx Institute. Scope an engagement or read our public register today.",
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
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/brand/oryx-emblem.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Oryx Institute | Research, Practice and Ventures in Namibia",
    description:
      "Namibian business counselling, primary market research and live Windhoek ventures from Oryx Institute.",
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
      "Namibian business counselling, primary market research and live Windhoek ventures from Oryx Institute.",
    images: ["/brand/og-default.png"],
  },
};

const THEME_INIT_SCRIPT = `try {
  if (localStorage.getItem("oryx-theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
} catch (e) {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <JsonLd data={buildOrganizationSchema()} />
      </head>
      <body>
        <ThemeProvider>
          <Suspense fallback={null}>
            <RouterProvider>{children}</RouterProvider>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
