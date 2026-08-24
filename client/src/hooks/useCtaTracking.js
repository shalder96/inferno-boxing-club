export function trackCta(label) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "cta_click", { cta_label: label });
  }
}
