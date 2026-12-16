import "../globals.css";
import {
  RootDocument,
  rootMetadata,
  rootViewport,
} from "../../components/RootDocument";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function AfrikaansRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument lang="af">{children}</RootDocument>;
}
