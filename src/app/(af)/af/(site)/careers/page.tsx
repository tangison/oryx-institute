import { buildRouteMetadata } from "../../../../../lib/titles";
import { CareersPage } from "../../../../../views/CareersPage";

export const metadata = buildRouteMetadata("/careers", "af");

export default function Page() {
  return <CareersPage />;
}
