import { buildRouteMetadata } from "../../../../lib/titles";
import { CareersPage } from "../../../../views/CareersPage";

export const metadata = buildRouteMetadata("/careers", "en");

export default function Page() {
  return <CareersPage />;
}
