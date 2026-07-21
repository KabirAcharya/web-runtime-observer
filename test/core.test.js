import { describe, expect, test } from "bun:test";
import { buildEventUrl, readConfig } from "../src/core.js";

describe("readConfig", () => {
  test("reads query-string configuration", () => {
    expect(
      readConfig(
        "https://cdn.example/observer.js?marker=preview-ready&endpoint=https%3A%2F%2Ftelemetry.example%2Fevent&badge=1&details=1",
      ),
    ).toEqual({
      marker: "preview-ready",
      endpoint: "https://telemetry.example/event",
      badge: true,
      details: true,
    });
  });

  test("prefers data attributes", () => {
    expect(
      readConfig("https://cdn.example/observer.js?marker=query", {
        marker: "dataset",
        badge: "0",
      }),
    ).toEqual({
      marker: "dataset",
      endpoint: "",
      badge: false,
      details: false,
    });
  });
});
describe("buildEventUrl", () => {
  test("preserves existing parameters and encodes payloads", () => {
    const url = new URL(
      buildEventUrl("https://telemetry.example/event?source=demo", {
        marker: "runtime ready",
        platform: "test/os",
      }),
    );
    expect(url.searchParams.get("source")).toBe("demo");
    expect(url.searchParams.get("marker")).toBe("runtime ready");
    expect(url.searchParams.get("platform")).toBe("test/os");
  });
});
