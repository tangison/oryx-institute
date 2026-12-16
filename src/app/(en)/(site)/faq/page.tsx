import { buildRouteMetadata } from "../../../../lib/titles";
import { FaqPage } from "../../../../views/FaqPage";

export const metadata = buildRouteMetadata("/faq", "en");

export default function Page() {
  return <FaqPage />;
}
