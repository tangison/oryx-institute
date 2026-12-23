import { buildRouteMetadata } from "../../../../lib/titles";
import { PortalPage } from "../../../../views/PortalPage";

export const metadata = buildRouteMetadata("/portal", "en", { noIndex: true });

export default function Page() {
  return <PortalPage />;
}
