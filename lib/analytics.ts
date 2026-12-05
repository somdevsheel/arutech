// Conversion tracking helpers. gtag and fbq are loaded globally in app/layout.tsx.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Record a successful lead (form submission that reached our API).
 * In GA4, mark `generate_lead` as a key event to see it in conversion reports.
 */
export function trackLead(formName: "contact_form" | "free_analysis_form") {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "generate_lead", { form_name: formName, page_path: window.location.pathname });
    window.fbq?.("track", "Lead", { content_name: formName });
  } catch {
    // Tracking must never break the form.
  }
}

/**
 * Record a click on a product link (store badge, website, demo, product page, privacy policy).
 * Links opt in with data attributes, so this works from server components too:
 *   data-track-product="gps-camera" data-track-link="google_play" data-track-location="navbar"
 * GA4 event: product_link_click { product, link_type, link_location, link_url }
 */
export function trackProductClick(product: string, linkType: string, location: string, url: string) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "product_link_click", {
      product,
      link_type: linkType,
      link_location: location,
      link_url: url,
      page_path: window.location.pathname,
    });
  } catch {
    // Tracking must never break navigation.
  }
}
