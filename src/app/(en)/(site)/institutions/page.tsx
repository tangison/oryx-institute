import { buildRouteMetadata } from "../../../../lib/titles";
import { InstitutionsPage } from "../../../../views/InstitutionsPage";

export const metadata = buildRouteMetadata("/institutions", "en");

export default function Page() {
  return <InstitutionsPage />;
}
