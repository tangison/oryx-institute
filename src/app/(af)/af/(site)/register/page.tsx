import { buildRouteMetadata } from "../../../../../lib/titles";
import { RegisterPage } from "../../../../../views/RegisterPage";

export const metadata = buildRouteMetadata("/register", "af");

export default function Page() {
  return <RegisterPage />;
}
