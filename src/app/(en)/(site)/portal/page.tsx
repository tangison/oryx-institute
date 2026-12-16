import { buildRouteMetadata } from "../../../../lib/titles";
import { PortalPage } from "../../../../views/PortalPage";

export const metadata = buildRouteMetadata("/portal", "en");

export default function Page() {
  return <PortalPage />;
}
