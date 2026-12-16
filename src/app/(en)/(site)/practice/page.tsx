import { buildRouteMetadata } from "../../../../lib/titles";
import { PracticePage } from "../../../../views/PracticePage";

export const metadata = buildRouteMetadata("/practice", "en");

export default function Page() {
  return <PracticePage />;
}
