/**
 * Google Tag Manager & GA4 Event Tracking Helper
 * Dispatches standard conversion events to window.dataLayer with window.gtag fallback.
 */

const lastDispatchedAt: Record<string, number> = {};

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const now = Date.now();
  if (lastDispatchedAt[eventName] && now - lastDispatchedAt[eventName] < 120) {
    return;
  }
  lastDispatchedAt[eventName] = now;

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params,
  };

  const win = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (command: string, event: string, config?: Record<string, unknown>) => void;
  };

  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push(payload);

  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, params ?? {});
  }
}

export function trackDemoStart(industry?: string) {
  trackEvent("demo_start", {
    category: "engagement",
    industry: industry || "general",
  });
}

export function trackStrategyCallClick(source?: string) {
  trackEvent("strategy_call_click", {
    category: "conversion",
    source: source || "unknown",
  });
}

export function trackWhatsAppClick(source?: string) {
  trackEvent("whatsapp_click", {
    category: "conversion",
    source: source || "unknown",
  });
}

export function trackClickToCall(sourceOrPhone?: string) {
  trackEvent("click_to_call", {
    category: "conversion",
    source: sourceOrPhone || "+61 451 413 786",
  });
}

export function trackPhoneTap(phoneNumber?: string) {
  trackClickToCall(phoneNumber || "+61 451 413 786");
}

export function trackPricingView(tierName?: string) {
  trackEvent("pricing_view", {
    category: "commercial",
    tier: tierName || "overview",
  });
}

export function trackFormSubmit(formName: string, success = true) {
  trackEvent("form_submit", {
    category: "conversion",
    form_name: formName,
    success,
  });
}
