import { buildRouteMetadata } from "../../../../../../lib/titles";
import { LegalPage } from "../../../../../../views/LegalPage";

export const metadata = buildRouteMetadata("/legal/terms", "af");

export default function Page() {
  return <LegalPage kind="terms" />;
}
