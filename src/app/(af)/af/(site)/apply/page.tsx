import { buildRouteMetadata } from "../../../../../lib/titles";
import { ApplyPage } from "../../../../../views/ApplyPage";

export const metadata = buildRouteMetadata("/apply", "af");

export default function Page() {
  return <ApplyPage />;
}
