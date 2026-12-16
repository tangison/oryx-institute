import { buildRouteMetadata } from "../../../../lib/titles";
import { VenturesPage } from "../../../../views/VenturesPage";

export const metadata = buildRouteMetadata("/ventures", "en");

export default function Page() {
  return <VenturesPage />;
}
