import "./globals.css";
import type { Metadata } from "next";
import { RootDocument } from "../components/RootDocument";
import { SiteChrome } from "../components/SiteChrome";
import { NotFoundPage } from "../views/NotFoundPage";

export const metadata: Metadata = {
  title: "Page Not Found — Oryx Institute",
  description:
    "No public page is published at this address on the Oryx Polytechnic Institute website.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <SiteChrome>
        <NotFoundPage />
      </SiteChrome>
    </RootDocument>
  );
}
