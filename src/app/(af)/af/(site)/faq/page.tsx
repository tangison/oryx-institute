import { buildRouteMetadata } from "../../../../../lib/titles";
import { FaqPage } from "../../../../../views/FaqPage";

export const metadata = buildRouteMetadata("/faq", "af");

export default function Page() {
  return <FaqPage />;
}
