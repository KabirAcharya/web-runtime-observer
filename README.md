# Sparklify ✦

Sparklify is a tiny, zero-dependency visual micro-library that turns an ordinary status message into a polished, animated moment. It is made for launch pages, live demos, dashboards, and those little “it worked!” states that deserve more personality.

- One script tag
- About 3 kB minified
- No dependencies, network requests, cookies, or storage
- Three built-in color themes
- Accessible status semantics and reduced-motion support
- Optional browser and WebGL2 rendering details for demos and rendering environments

## Launch in 30 seconds

Load the pinned release from jsDelivr:

```html
<div id="spark-demo"></div>
<script src="https://cdn.jsdelivr.net/gh/KabirAcharya/sparklify@v1.3.0/dist/sparklify.min.js"></script>
<script>
  Sparklify.mount({
    target: "#spark-demo",
    label: "Everything is sparkling",
    theme: "aurora",
    sparkles: true,
  });
</script>
```

## API

`Sparklify.mount(options)` appends an accessible status card and returns `{ element, destroy }`.

| Option | Type | Default | Purpose |
| --- | --- | --- | --- |
| `target` | selector or Element | `document.body` | Where the card is mounted |
| `label` | string | `Everything is sparkling` | Main status text |
| `theme` | `aurora`, `sunset`, or `mint` | `aurora` | Color palette |
| `sparkles` | boolean | `true` | Toggle the animated decoration |
| `sparkleCount` | number | `16` | Sparkle density, clamped from 6 to 32 |
| `details` | boolean | `false` | Show the current browser and platform |
| `renderingDetails` | boolean | `false` | Show WebGL2 availability and the public renderer identity |

The library sets `document.documentElement.dataset.sparklify` to `ready` and dispatches a `sparklify:ready` event after each successful mount.

## Development

```sh
bun install
bun run check
```

The distributable is written to `dist/sparklify.min.js`.

## Privacy and security

Sparklify is presentation-only. It makes no network requests and does not read cookies, storage, page content, form values, or authentication data. Optional runtime and rendering details are rendered only into the local card.

## License

MIT
