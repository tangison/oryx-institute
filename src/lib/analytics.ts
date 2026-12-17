import { track } from "@vercel/analytics";

export type AnalyticsEventName =
  | "generate_email_draft"
  | "apply_enquiry_submit"
  | "copy_draft"
  | "whatsapp_click"
  | "mailto_click"
  | "spa_counter_load"
  | "footer_dispatch_signup"
  | "register_view"
  | "search_zero_results";

export function trackEvent(
  name: AnalyticsEventName,
  properties?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  try {
    track(name, properties);
  } catch {
    // Analytics is non-blocking
  }
}
