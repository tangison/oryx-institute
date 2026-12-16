import { buildRouteMetadata } from "../../../../../lib/titles";
import { InstitutionsPage } from "../../../../../views/InstitutionsPage";

export const metadata = buildRouteMetadata("/institutions", "af");

export default function Page() {
  return <InstitutionsPage />;
}
