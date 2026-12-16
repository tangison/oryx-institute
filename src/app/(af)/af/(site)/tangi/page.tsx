import { buildRouteMetadata } from "../../../../../lib/titles";
import { TangiPage } from "../../../../../views/TangiPage";

export const metadata = buildRouteMetadata("/tangi", "af");

export default function Page() {
  return <TangiPage />;
}
