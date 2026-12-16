import { buildRouteMetadata } from "../../../lib/titles";
import { HomePage } from "../../../views/HomePage";

export const metadata = buildRouteMetadata("/", "en");

export default function Page() {
  return <HomePage />;
}
