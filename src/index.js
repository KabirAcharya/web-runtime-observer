import { normalizeOptions, renderingSummary, runtimeSummary } from "./core.js";

const VERSION = "1.3.0";
const STYLE_ID = "sparklify-styles";

function installStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    .sparklify-card{--spark-a:#a78bfa;--spark-b:#22d3ee;position:relative;isolation:isolate;overflow:hidden;padding:20px 24px;border:1px solid color-mix(in srgb,var(--spark-a) 38%,transparent);border-radius:20px;background:linear-gradient(135deg,color-mix(in srgb,var(--spark-a) 16%,#07111f),color-mix(in srgb,var(--spark-b) 12%,#07111f));box-shadow:0 22px 70px rgba(15,23,42,.34),inset 0 1px rgba(255,255,255,.12);color:#f8fafc;font:600 17px/1.4 ui-sans-serif,system-ui,sans-serif}
    .sparklify-card[data-theme="sunset"]{--spark-a:#fb7185;--spark-b:#fbbf24}.sparklify-card[data-theme="mint"]{--spark-a:#34d399;--spark-b:#67e8f9}
    .sparklify-title{position:relative;z-index:2;display:flex;align-items:center;gap:10px}.sparklify-title::before{content:"✦";color:var(--spark-b);filter:drop-shadow(0 0 8px var(--spark-b))}
    .sparklify-details{position:relative;z-index:2;margin-top:8px;color:#cbd5e1;font:400 11px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere}
    .sparklify-spark{position:absolute;z-index:1;width:5px;height:5px;border-radius:999px;background:var(--spark-b);box-shadow:0 0 12px var(--spark-a);animation:sparklify-float var(--duration) ease-in-out infinite alternate;animation-delay:var(--delay);opacity:.72}
    @keyframes sparklify-float{to{transform:translate3d(var(--drift),-14px,0) scale(1.45);opacity:1}}
    @media (prefers-reduced-motion:reduce){.sparklify-spark{animation:none}}
  `;
  document.head.appendChild(style);
}

function resolveTarget(target) {
  const element = typeof target === "string" ? document.querySelector(target) : target;
  if (!(element instanceof Element)) {
    throw new TypeError("Sparklify target must be an element or a matching selector");
  }
  return element;
}

function mount(options = {}) {
  const config = normalizeOptions(options);
  const target = resolveTarget(config.target);
  installStyles();

  const card = document.createElement("section");
  card.className = "sparklify-card";
  card.dataset.theme = config.theme;
  card.setAttribute("role", "status");
  card.setAttribute("aria-live", "polite");

  const title = document.createElement("div");
  title.className = "sparklify-title";
  title.textContent = config.label;
  card.appendChild(title);

  if (config.details) {
    const details = document.createElement("div");
    details.className = "sparklify-details";
    details.textContent = runtimeSummary();
    card.appendChild(details);
  }

  if (config.renderingDetails) {
    const details = document.createElement("div");
    details.className = "sparklify-details";
    details.textContent = renderingSummary();
    card.appendChild(details);
  }

  if (config.sparkles) {
    for (let index = 0; index < config.sparkleCount; index += 1) {
      const sparkle = document.createElement("i");
      sparkle.className = "sparklify-spark";
      sparkle.setAttribute("aria-hidden", "true");
      sparkle.style.left = `${(index * 37 + 11) % 96}%`;
      sparkle.style.top = `${(index * 53 + 17) % 86}%`;
      sparkle.style.setProperty("--duration", `${1.8 + (index % 7) * 0.31}s`);
      sparkle.style.setProperty("--delay", `${-(index % 9) * 0.24}s`);
      sparkle.style.setProperty("--drift", `${(index % 5) * 4 - 8}px`);
      card.appendChild(sparkle);
    }
  }

  target.appendChild(card);
  document.documentElement.dataset.sparklify = "ready";
  window.dispatchEvent(new CustomEvent("sparklify:ready", { detail: { card, config } }));

  return {
    element: card,
    destroy() {
      card.remove();
    },
  };
}

window.Sparklify = Object.freeze({ mount, version: VERSION });
