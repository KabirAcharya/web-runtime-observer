import { describe, expect, test } from "bun:test";
import { normalizeOptions, renderingSummary, runtimeSummary } from "../src/core.js";

describe("normalizeOptions", () => {
  test("provides launch-ready defaults", () => {
    const target = {};
    const config = normalizeOptions({ target });
    expect(config).toEqual({
      target,
      label: "Everything is sparkling",
      details: false,
      renderingDetails: false,
      sparkles: true,
      sparkleCount: 16,
      theme: "aurora",
    });
  });

  test("normalizes bounds and theme", () => {
    const config = normalizeOptions({
      target: {},
      label: 42,
      details: true,
      renderingDetails: true,
      sparkles: false,
      sparkleCount: 100,
      theme: "sunset",
    });
    expect(config.label).toBe("42");
    expect(config.details).toBe(true);
    expect(config.renderingDetails).toBe(true);
    expect(config.sparkles).toBe(false);
    expect(config.sparkleCount).toBe(32);
    expect(config.theme).toBe("sunset");
  });

  test("falls back from unknown themes and invalid counts", () => {
    const config = normalizeOptions({ target: {}, theme: "laser", sparkleCount: NaN });
    expect(config.theme).toBe("aurora");
    expect(config.sparkleCount).toBe(16);
  });
});

describe("renderingSummary", () => {
  test("reports unavailable WebGL2 without throwing", () => {
    expect(renderingSummary(() => ({ getContext: () => null }))).toBe(
      "WebGL2 unavailable",
    );
  });

  test("formats the public renderer identity", () => {
    const gl = {
      RENDERER: 1,
      VENDOR: 2,
      getExtension: () => null,
      getParameter: (parameter) => parameter === 1 ? "Example Renderer" : "Example Vendor",
    };
    expect(renderingSummary(() => ({ getContext: () => gl }))).toBe(
      "WebGL2 available | Example Vendor | Example Renderer",
    );
  });
});

describe("runtimeSummary", () => {
  test("formats public browser details", () => {
    expect(runtimeSummary({ userAgent: "Example/1", platform: "TestOS" })).toBe(
      "Example/1 · TestOS",
    );
  });
});
