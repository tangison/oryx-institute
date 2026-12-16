import { buildRouteMetadata } from "../../../../../lib/titles";
import { StatusPage } from "../../../../../views/StatusPage";

export const metadata = buildRouteMetadata("/status", "af");

export default function Page() {
  return <StatusPage />;
}
