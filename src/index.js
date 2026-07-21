import { buildEventUrl, readConfig } from "./core.js";

const script = document.currentScript;
if (script?.src) {
  const config = readConfig(script.src, script.dataset);
  const payload = {
    marker: config.marker,
    href: location.href,
    origin: location.origin,
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    timestamp: new Date().toISOString(),
  };

  document.documentElement.dataset.runtimeObserver = config.marker;
  window.dispatchEvent(
    new CustomEvent("web-runtime-observer:ready", { detail: payload }),
  );

  if (config.badge) {
    const badge = document.createElement("output");
    badge.id = "web-runtime-observer-badge";
    badge.textContent = config.details
      ? `${config.marker} | ${navigator.userAgent} | ${navigator.platform}`
      : config.marker;
    badge.setAttribute("aria-live", "polite");
    badge.style.cssText = [
      "position:fixed",
      "left:16px",
      "bottom:16px",
      "z-index:2147483647",
      "padding:10px 14px",
      "border:2px solid #2563eb",
      "border-radius:8px",
      "background:#eff6ff",
      "color:#1e3a8a",
      "font:600 16px/1.3 ui-monospace,monospace",
      "max-width:90vw",
      "overflow-wrap:anywhere",
    ].join(";");
    document.documentElement.appendChild(badge);
  }

  if (config.endpoint) {
    const eventUrl = buildEventUrl(config.endpoint, payload);
    if (!navigator.sendBeacon?.(eventUrl, "")) {
      fetch(eventUrl, {
        method: "GET",
        mode: "no-cors",
        cache: "no-store",
        keepalive: true,
      }).catch(() => {});
    }
  }
}
