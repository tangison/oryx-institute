import { buildRouteMetadata } from "../../../lib/titles";
import { CornerSpaFullscreenPage } from "../../../views/CornerSpaFullscreenPage";

export const metadata = buildRouteMetadata("/corner-spa", "en", { noIndex: true });

export default function Page() {
  return <CornerSpaFullscreenPage />;
}
