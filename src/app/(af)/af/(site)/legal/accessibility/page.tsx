import { buildRouteMetadata } from "../../../../../../lib/titles";
import { LegalPage } from "../../../../../../views/LegalPage";

export const metadata = buildRouteMetadata("/legal/accessibility", "af");

export default function Page() {
  return <LegalPage kind="accessibility" />;
}
