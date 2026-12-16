import { buildRouteMetadata } from "../../../../../lib/titles";
import { AboutPage } from "../../../../../views/AboutPage";

export const metadata = buildRouteMetadata("/about", "af");

export default function Page() {
  return <AboutPage />;
}
