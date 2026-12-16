import { buildRouteMetadata } from "../../../../../lib/titles";
import { PortalPage } from "../../../../../views/PortalPage";

export const metadata = buildRouteMetadata("/portal", "af");

export default function Page() {
  return <PortalPage />;
}
