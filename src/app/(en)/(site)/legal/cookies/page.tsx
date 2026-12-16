import { buildRouteMetadata } from "../../../../../lib/titles";
import { LegalPage } from "../../../../../views/LegalPage";

export const metadata = buildRouteMetadata("/legal/cookies", "en");

export default function Page() {
  return <LegalPage kind="cookies" />;
}
