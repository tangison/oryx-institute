import { buildRouteMetadata } from "../../lib/titles";
import { CornerSpaFullscreenPage } from "../../views/CornerSpaFullscreenPage";

export const metadata = buildRouteMetadata("/corner-spa", "en");

export default function Page() {
  return <CornerSpaFullscreenPage />;
}
