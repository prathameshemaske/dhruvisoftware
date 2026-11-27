export type ConversionEventName =
  | "cta_click"
  | "project_inquiry_start"
  | "project_inquiry_submit"
  | "project_inquiry_error"
  | "external_product_click";

interface TrackEventPayload {
  event: ConversionEventName;
  label?: string;
  location?: string;
  projectType?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Safely dispatches analytics events when GA4 (gtag) or GTM (dataLayer) is active.
 */
export function trackConversionEvent(payload: TrackEventPayload): void {
  if (typeof window === "undefined") return;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: payload.event,
        event_label: payload.label,
        event_location: payload.location,
        project_type: payload.projectType,
      });
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", payload.event, {
        event_category: "engagement",
        event_label: payload.label,
        location: payload.location,
        project_type: payload.projectType,
      });
    }
  } catch {
    // Analytics should never interrupt user interaction
  }
}
