const THEMES = new Set(["aurora", "sunset", "mint"]);

export function normalizeOptions(options = {}) {
  const requestedCount = Number(options.sparkleCount ?? 16);
  return {
    target: options.target ?? document.body,
    label: String(options.label ?? "Everything is sparkling"),
    details: options.details === true,
    renderingDetails: options.renderingDetails === true,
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

export function renderingSummary(createCanvas = () => document.createElement("canvas")) {
  try {
    const canvas = createCanvas();
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return "WebGL2 unavailable";

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER);
    const vendor = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL)
      : gl.getParameter(gl.VENDOR);
    return `WebGL2 available | ${vendor || "Unknown vendor"} | ${renderer || "Unknown renderer"}`;
  } catch {
    return "WebGL2 unavailable";
  }
}
