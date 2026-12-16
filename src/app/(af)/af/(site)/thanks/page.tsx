import { buildRouteMetadata } from "../../../../../lib/titles";
import { ThanksPage } from "../../../../../views/ThanksPage";

export const metadata = buildRouteMetadata("/thanks", "af");

export default function Page() {
  return <ThanksPage />;
}
