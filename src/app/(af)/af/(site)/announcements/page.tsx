import { buildRouteMetadata } from "../../../../../lib/titles";
import { AnnouncementsPage } from "../../../../../views/AnnouncementsPage";

export const metadata = buildRouteMetadata("/announcements", "af");

export default function Page() {
  return <AnnouncementsPage />;
}
