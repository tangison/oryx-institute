import { buildRouteMetadata } from "../../../../lib/titles";
import { StatusPage } from "../../../../views/StatusPage";

export const metadata = buildRouteMetadata("/status", "en");

export default function Page() {
  return <StatusPage />;
}
