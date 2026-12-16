import { buildRouteMetadata } from "../../../../../../lib/titles";
import { CornerSpaVenturePage } from "../../../../../../views/CornerSpaVenturePage";

export const metadata = buildRouteMetadata("/ventures/corner-spa", "af");

export default function Page() {
  return <CornerSpaVenturePage />;
}
