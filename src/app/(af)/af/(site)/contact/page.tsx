import { buildRouteMetadata } from "../../../../../lib/titles";
import { ContactPage } from "../../../../../views/ContactPage";

export const metadata = buildRouteMetadata("/contact", "af");

export default function Page() {
  return <ContactPage />;
}
