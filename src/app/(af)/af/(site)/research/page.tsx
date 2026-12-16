import { buildRouteMetadata } from "../../../../../lib/titles";
import { ResearchPage } from "../../../../../views/ResearchPage";

export const metadata = buildRouteMetadata("/research", "af");

export default function Page() {
  return <ResearchPage />;
}
