import { buildRouteMetadata } from "../../../../lib/titles";
import { BlogPage } from "../../../../views/BlogPage";

export const metadata = buildRouteMetadata("/blog", "en");

export default function Page() {
  return <BlogPage />;
}
