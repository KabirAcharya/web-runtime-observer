const THEMES = new Set(["aurora", "sunset", "mint"]);

export function normalizeOptions(options = {}) {
  const requestedCount = Number(options.sparkleCount ?? 16);
  return {
    target: options.target ?? document.body,
    label: String(options.label ?? "Everything is sparkling"),
    details: options.details === true,
    sparkles: options.sparkles !== false,
    sparkleCount: Number.isFinite(requestedCount)
      ? Math.min(32, Math.max(6, Math.round(requestedCount)))
      : 16,
    theme: THEMES.has(options.theme) ? options.theme : "aurora",
  };
}

export function runtimeSummary(navigatorLike = navigator) {
  const agent = navigatorLike.userAgent || "Unknown browser";
  const platform = navigatorLike.platform || "Unknown platform";
  return `${agent} · ${platform}`;
}
