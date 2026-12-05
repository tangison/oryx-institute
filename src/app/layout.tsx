import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { RouterProvider } from "../context/RouterContext";
import { ThemeProvider } from "../context/ThemeContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.oryxinstitute.org"),
  title: "Oryx Institute | Research, Practice and Ventures in Namibia",
  description:
    "Oryx Polytechnic Institute offers Owner's Desk business counsel, Namibian market research and operating ventures in Windhoek while working toward NTA registration.",
  icons: {
    icon: "/brand/oryx-emblem.svg",
  },
  openGraph: {
    title: "Oryx Institute | Research, Practice and Ventures in Namibia",
    description:
      "Oryx Polytechnic Institute offers Owner's Desk business counsel, Namibian market research and operating ventures in Windhoek while working toward NTA registration.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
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
