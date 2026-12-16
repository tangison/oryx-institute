import { buildRouteMetadata } from "../../../../../lib/titles";
import { LinksPage } from "../../../../../views/LinksPage";

export const metadata = buildRouteMetadata("/links", "af");

export default function Page() {
  return <LinksPage />;
}
