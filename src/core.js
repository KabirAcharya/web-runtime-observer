export function readConfig(scriptUrl, dataset = {}) {
  const url = new URL(scriptUrl);
  return {
    marker: dataset.marker || url.searchParams.get("marker") || "runtime-ready",
    endpoint: dataset.endpoint || url.searchParams.get("endpoint") || "",
    badge: (dataset.badge || url.searchParams.get("badge") || "") === "1",
    details:
      (dataset.details || url.searchParams.get("details") || "") === "1",
  };
}
export function buildEventUrl(endpoint, payload) {
  const url = new URL(endpoint);
  for (const [key, value] of Object.entries(payload)) {
    if (value != null) url.searchParams.set(key, String(value));
  }
  return url.href;
}
