import { SEO } from "../content.js";
import { chain, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink, stroke } from "./shared.js";

// El hilo es el camino de la búsqueda a la compra: Google → landing → Steam.
const Y = 580;
const base = chain([0, Y], [1920, Y]);
const N = {
  google: [260, Y], landing: [760, Y], steam: [1300, Y],
  press: [700, 430], ads: [1000, 430], social: [1300, 430], creators: [1600, 430], discord: [1640, 770],
};
const MAIN = ["google", "landing", "steam"];
const SAT = ["press", "ads", "social", "creators", "discord"];
// Conexiones de los satélites (prensa alimenta el press kit de la landing; el resto va a Steam con UTM).
const LINKS = { press: ["press", "landing"], ads: ["ads", "steam"], social: ["social", "steam"], creators: ["creators", "steam"], discord: ["steam", "discord"] };
const path = ([a, b]) => {
  const [x1, y1] = N[a], [x2, y2] = N[b];
  return a === "steam" ? `M${x1} ${y1}C${x1 + 120} ${y1 + 40} ${x2 - 60} ${y2 - 120} ${x2} ${y2}` : `M${x1} ${y1}L${x2} ${y2}`;
};

const panelHTML = (key) => {
  const n = SEO.nodes[key];
  // Google: solo la tabla de keywords (el detalle completo está en el respaldo, tecla R).
  let body = n.table ? `<p class="small">${n.lead}</p>` : `<p class="small">${n.detail}</p>`;
  if (n.table) body += `<ul class="c6s-kw">${n.table.map((r) => `<li>${r[0]}<span>${r[1]} · ${r[2]}</span></li>`).join("")}</ul><p class="c6s-note">${n.tableNote}</p>`;
  if (n.list) body += `<ul>${n.list.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  return `<p class="mono mono--rec">${n.name} · ${n.sub}</p>${body}`;
};

export default {
  shapes: { base },
  html: `
    ${header({ n: "06", title: SEO.title, hook: SEO.hook })}
    <svg class="blk art c6s-links" viewBox="0 0 1920 1080" aria-hidden="true">
      ${SAT.map((k) => `<path class="c6s-link c6s-link--${k}" pathLength="1" d="${path(LINKS[k])}"/>`).join("")}
    </svg>
    ${[...MAIN, ...SAT].map((k) => {
      const [x, y] = N[k], n = SEO.nodes[k], above = SAT.includes(k) && k !== "discord";
      return `
      <button type="button" class="blk abs c6s-node c6s-node--${k} ${k === "steam" ? "is-steam" : ""}" data-node="${k}" style="left:${x}px; top:${y}px" aria-label="${n.name}: ${n.sub}"></button>
      <button type="button" class="blk abs c6s-label c6s-label--${k} ${above ? "is-above" : ""}" data-node="${k}" tabindex="-1" style="left:${x}px; top:${above ? y - 104 : y + 26}px"><b>${n.name}</b><span class="mono">${n.sub}</span></button>`;
    }).join("")}
    <article class="blk abs c6s-panel" aria-live="polite"></article>

    <ol class="blk abs c6s-plaza">${SEO.plaza.map((p) => `<li class="${p.gate ? "is-gate" : ""}"><span class="mono">${p.when}</span><b>${p.what}</b></li>`).join("")}</ol>
    <p class="blk abs small c6s-plazanote">${SEO.plazaNote}</p>`,
  steps: [
    {
      name: "DIAGRAMA",
      thread: { p: fracAtX(base, 1800), duration: 2.6, ease: "power1.inOut" },
      build(tl) {
        enterHeader(tl);
        ["google", "landing", "steam"].forEach((k, i) => {
          tl.from(`.c6s-node--${k}`, { scale: 0, duration: 0.5, ease: "back.out(2)" }, 0.5 + i * 0.5);
          rise(tl, `.c6s-label--${k}`, 0.6 + i * 0.5, { y: 12 });
        });
        SAT.forEach((k, i) => {
          const at = 1.6 + i * 0.2;
          stroke(tl, `.c6s-link--${k}`, at, { duration: 0.6 });
          tl.from(`.c6s-node--${k}`, { scale: 0, duration: 0.45, ease: "back.out(2)" }, at + 0.35);
          rise(tl, `.c6s-label--${k}`, at + 0.4, { y: 10 });
        });
        rise(tl, ".c6s-panel", 1.2);
      },
    },
    {
      name: "PLAZA",
      build(tl) {
        sink(tl, ".c6s-panel", 0);
        tl.set([".c6s-plaza", ".c6s-plazanote"], { autoAlpha: 1 }, 0.3);
        tl.from(".c6s-plaza li", { ...OUT, x: -20, duration: 0.6, ease: "power3.out", stagger: 0.15 }, 0.3);
        rise(tl, ".c6s-plazanote", 1.1);
      },
    },
  ],
  // Cada nodo del diagrama abre su detalle: keywords, elementos de la landing y de la página de Steam.
  mount(el) {
    const panel = el.querySelector(".c6s-panel");
    const show = (k) => {
      el.querySelectorAll("[data-node]").forEach((b) => b.classList.toggle("is-on", b.dataset.node === k));
      panel.innerHTML = panelHTML(k);
    };
    show("google");
    const onClick = (e) => { const b = e.target.closest("[data-node]"); if (b) { show(b.dataset.node); b.blur(); } };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  },
};
