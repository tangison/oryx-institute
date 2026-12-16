import { buildRouteMetadata } from "../../../../../lib/titles";
import { BlogCornerSpaPage } from "../../../../../views/BlogCornerSpaPage";

export const metadata = buildRouteMetadata("/blog/corner-spa", "en");

export default function Page() {
  return <BlogCornerSpaPage />;
}
