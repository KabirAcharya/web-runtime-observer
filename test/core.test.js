import { describe, expect, test } from "bun:test";
import { normalizeOptions, runtimeSummary } from "../src/core.js";

describe("normalizeOptions", () => {
  test("provides launch-ready defaults", () => {
    const target = {};
    const config = normalizeOptions({ target });
    expect(config).toEqual({
      target,
      label: "Everything is sparkling",
      details: false,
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
      sparkles: false,
      sparkleCount: 100,
      theme: "sunset",
    });
    expect(config.label).toBe("42");
    expect(config.details).toBe(true);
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

describe("runtimeSummary", () => {
  test("formats public browser details", () => {
    expect(runtimeSummary({ userAgent: "Example/1", platform: "TestOS" })).toBe(
      "Example/1 · TestOS",
    );
  });
});
