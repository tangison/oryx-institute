import { buildRouteMetadata } from "../../../../lib/titles";
import { HomePage } from "../../../../views/HomePage";

export const metadata = buildRouteMetadata("/", "af");

export default function Page() {
  return <HomePage />;
}
