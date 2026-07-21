# Web Runtime Observer

Web Runtime Observer is a small, zero-dependency browser utility for checking that JavaScript has initialized inside previews, embedded integrations, screenshots, and automated rendering environments.

It exposes a readiness marker in three optional ways:

- `document.documentElement.dataset.runtimeObserver`
- a `web-runtime-observer:ready` browser event
- a best-effort request to a configured diagnostics endpoint

The observer never reads cookies, storage, form values, page content, or authentication data. The optional endpoint receives only the configured marker and public browser runtime metadata.

## CDN usage

Pin a release when loading from jsDelivr:

```html
<script
  src="https://cdn.jsdelivr.net/gh/KabirAcharya/web-runtime-observer@v1.1.0/dist/web-runtime-observer.min.js"
  data-marker="preview-ready"
  data-badge="1"
></script>
```

Query-string configuration is useful when an integration accepts only a single URL:

```html
<script src="https://cdn.jsdelivr.net/gh/KabirAcharya/web-runtime-observer@v1.1.0/dist/web-runtime-observer.min.js?marker=preview-ready&badge=1"></script>
```

## Optional diagnostics endpoint

Set `data-endpoint` to receive a single best-effort readiness event:

```html
<script
  src="https://cdn.jsdelivr.net/gh/KabirAcharya/web-runtime-observer@v1.1.0/dist/web-runtime-observer.min.js"
  data-marker="render-complete"
  data-endpoint="https://telemetry.example.test/runtime-ready"
></script>
```

The endpoint URL can also be passed as an encoded `endpoint` query parameter. The observer adds the marker, page URL and origin, user agent, platform, and an ISO timestamp as query parameters. Delivery uses `navigator.sendBeacon` when available and a `fetch` fallback otherwise.

For screenshot or renderer diagnostics, set `data-details="1"` (or `details=1` in the query string) together with the badge option. The badge then includes the browser user agent and platform next to the marker.

## Browser event

Register the listener before loading the observer:

```html
<script>
  addEventListener("web-runtime-observer:ready", ({ detail }) => {
    console.log(detail.marker, detail.userAgent);
  });
</script>
```

## Development

```sh
bun install
bun run check
```

The distributable is written to `dist/web-runtime-observer.min.js`.

## Privacy and security

The diagnostics endpoint is disabled unless explicitly configured. Use an endpoint you control, avoid secrets in markers or URLs, and apply normal retention and access controls to any collected runtime metadata.

## License

MIT
