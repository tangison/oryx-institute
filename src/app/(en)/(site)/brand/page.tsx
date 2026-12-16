import { buildRouteMetadata } from "../../../../lib/titles";
import { BrandPage } from "../../../../views/BrandPage";

export const metadata = buildRouteMetadata("/brand", "en");

export default function Page() {
  return <BrandPage />;
}
