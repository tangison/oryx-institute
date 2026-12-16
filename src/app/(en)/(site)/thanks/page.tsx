import { buildRouteMetadata } from "../../../../lib/titles";
import { ThanksPage } from "../../../../views/ThanksPage";

export const metadata = buildRouteMetadata("/thanks", "en");

export default function Page() {
  return <ThanksPage />;
}
