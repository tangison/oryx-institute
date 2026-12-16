import { buildRouteMetadata } from "../../../../../lib/titles";
import { BrandPage } from "../../../../../views/BrandPage";

export const metadata = buildRouteMetadata("/brand", "af");

export default function Page() {
  return <BrandPage />;
}
