import { GAMIFICATION as G } from "../content.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink } from "./shared.js";

// Bartle: el hilo corre por encima del cuadrante. Octalysis: el hilo dibuja el octógono completo.
const base = chain([0, 420], [1920, 420]);
const O = { x: 600, y: 670, r: 240 };
// Vértices en el orden de Octalysis: CD1 arriba, White Hat arriba, Black Hat abajo.
const ANG = { 1: -90, 3: -45, 5: 0, 7: 45, 8: 90, 6: 135, 4: 180, 2: -135 };
const V = Object.fromEntries(Object.entries(ANG).map(([n, a]) => [n, [O.x + O.r * Math.cos((a * Math.PI) / 180), O.y + O.r * Math.sin((a * Math.PI) / 180)]]));
const loop = [1, 3, 5, 7, 8, 6, 4, 2, 1].map((n) => V[n]);
const octagon = chain(cubic([0, 420], [200, 420], [400, V[1][1]], V[1]), loop, cubic(V[1], [700, V[1][1]], [860, 420], [1000, 420]), [1920, 420]);

// Posición de cada etiqueta respecto de su vértice.
const LAB = {
  1: ([x, y]) => `left:${x - 160}px; top:${y - 62}px; width:320px; text-align:center`,
  2: ([x, y]) => `right:${1920 - x + 24}px; top:${y - 34}px; text-align:right`,
  3: ([x, y]) => `left:${x + 24}px; top:${y - 34}px`,
  4: ([x, y]) => `right:${1920 - x + 24}px; top:${y - 24}px; text-align:right`,
  5: ([x, y]) => `left:${x + 24}px; top:${y - 24}px`,
  6: ([x, y]) => `right:${1920 - x + 24}px; top:${y - 10}px; text-align:right`,
  7: ([x, y]) => `left:${x + 24}px; top:${y - 10}px`,
  8: ([x, y]) => `left:${x - 160}px; top:${y + 18}px; width:320px; text-align:center`,
};
const B = { x0: 350, x1: 750, y0: 490, y1: 890 }; // cuadrante de Bartle
const bx = (B.x0 + B.x1) / 2, by = (B.y0 + B.y1) / 2;

export default {
  shapes: { base, octagon },
  html: `
    ${header({ n: "04", title: G.title, hook: G.hook })}

    <svg class="blk art c4g-bartle" viewBox="0 0 1920 1080" aria-hidden="true">
      <rect class="c4g-q is-off" x="${B.x0}" y="${B.y0}" width="200" height="200"/>
      <rect class="c4g-q is-off" x="${bx}" y="${B.y0}" width="200" height="200"/>
      <rect class="c4g-q is-second" x="${B.x0}" y="${by}" width="200" height="200"/>
      <rect class="c4g-q is-main" x="${bx}" y="${by}" width="200" height="200"/>
      <line class="c4g-axis" x1="${B.x0 - 20}" x2="${B.x1 + 20}" y1="${by}" y2="${by}"/>
      <line class="c4g-axis" x1="${bx}" x2="${bx}" y1="${B.y0 - 20}" y2="${B.y1 + 20}"/>
      <text class="c4g-ax" x="${bx}" y="${B.y0 - 30}" text-anchor="middle">ACTUAR</text>
      <text class="c4g-ax" x="${bx}" y="${B.y1 + 44}" text-anchor="middle">INTERACTUAR</text>
      <text class="c4g-ax" x="${B.x0 - 30}" y="${by + 6}" text-anchor="end">JUGADORES</text>
      <text class="c4g-ax" x="${B.x1 + 30}" y="${by + 6}">MUNDO</text>
      <text class="c4g-qn is-off" x="${B.x0 + 100}" y="${B.y0 + 108}" text-anchor="middle">Killers</text>
      <text class="c4g-qn is-off" x="${bx + 100}" y="${B.y0 + 108}" text-anchor="middle">Achievers</text>
      <text class="c4g-qn" x="${B.x0 + 100}" y="${by + 108}" text-anchor="middle">Socializador</text>
      <text class="c4g-qn is-main" x="${bx + 100}" y="${by + 108}" text-anchor="middle">Explorador</text>
    </svg>
    ${G.bartle.map((p, i) => `
      <div class="blk abs c4g-profile ${i ? "" : "is-main"}" style="top:${[440, 640][i]}px">
        <p class="mono">${p.tag}</p><h3>${p.name}</h3>
        <p class="small"><b>En el juego:</b> ${p.game}</p><p class="small"><b>En marketing:</b> ${p.mkt}</p>
      </div>`).join("")}
    <p class="blk abs c4g-out">${G.bartleOut}</p>

    <svg class="blk art c4g-oct" viewBox="0 0 1920 1080" aria-hidden="true">
      <line class="c4g-split" x1="${O.x - O.r}" x2="${O.x + O.r}" y1="${O.y}" y2="${O.y}"/>
      <text class="c4g-hat" x="${O.x}" y="${O.y - 70}" text-anchor="middle">WHITE HAT</text>
      <text class="c4g-hatsub" x="${O.x}" y="${O.y - 40}" text-anchor="middle">comunidad · TOFU y MOFU</text>
      <text class="c4g-hat is-black" x="${O.x}" y="${O.y + 62}" text-anchor="middle">BLACK HAT</text>
      <text class="c4g-hatsub" x="${O.x}" y="${O.y + 92}" text-anchor="middle">moderado · conversión BOFU</text>
    </svg>
    ${G.drives.map((d) => `
      <button type="button" class="blk abs c4g-node is-${d.hat} ${d.low ? "is-low" : ""}" data-cd="${d.n}" style="left:${V[d.n][0]}px; top:${V[d.n][1]}px" aria-label="CD${d.n} ${d.name}: ${d.hatText}"></button>
      <button type="button" class="blk abs c4g-lab is-${d.hat}" data-cd="${d.n}" style="${LAB[d.n](V[d.n])}" tabindex="-1"><span class="mono">CD${d.n}</span><b>${d.name}</b></button>`).join("")}
    <article class="blk abs c4g-panel" aria-live="polite"></article>`,
  steps: [
    { name: "ENTER", thread: { p: fracAtX(base, 300), duration: 1 }, build: (tl) => enterHeader(tl) },
    {
      name: "BARTLE",
      thread: { p: fracAtX(base, 1800) },
      build(tl) {
        tl.from(".c4g-axis", { scaleX: 0, scaleY: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "power3.out" }, 0)
          .from(".c4g-q", { ...OUT, duration: 0.5, stagger: 0.12 }, 0.4)
          .from([".c4g-ax", ".c4g-qn"], { ...OUT, duration: 0.4, stagger: 0.05 }, 0.6);
        rise(tl, [".c4g-profile", ".c4g-out"], 0.9, { stagger: 0.2 });
      },
    },
    {
      name: "OCTALYSIS",
      // El hilo recorre los ocho vértices: el octógono se dibuja con la misma línea.
      thread: { shape: "octagon", p: fracAtX(octagon, 1000), duration: 2.6, ease: "power1.inOut" },
      build(tl) {
        sink(tl, [".c4g-bartle", ".c4g-profile", ".c4g-out"], 0);
        tl.set([".c4g-oct", ".c4g-node", ".c4g-lab", ".c4g-panel"], { autoAlpha: 1 }, 0.5);
        tl.from(".c4g-oct", { opacity: 0, duration: 0.6 }, 1.6)
          .from(".c4g-node", { scale: 0, duration: 0.45, ease: "back.out(2.2)", stagger: 0.18 }, 0.8);
        rise(tl, ".c4g-lab", 0.9, { stagger: 0.18, y: 12 });
        rise(tl, ".c4g-panel", 2.2);
      },
    },
  ],
  // Octalysis interactivo: cada core drive muestra su uso en el juego, en la campaña y en el planner.
  mount(el) {
    const panel = el.querySelector(".c4g-panel");
    const show = (n) => {
      const d = G.drives.find((x) => x.n === n);
      el.querySelectorAll("[data-cd]").forEach((b) => b.classList.toggle("is-on", Number(b.dataset.cd) === n));
      panel.className = `blk abs c4g-panel is-${d.hat}`;
      panel.innerHTML = `
        <p class="mono">CD${d.n} · ${d.hatText}</p><h3>${d.name}</h3>
        <dl>
          <div><dt>En el juego</dt><dd>${d.game}</dd></div>
          <div><dt>En la campaña</dt><dd>${d.campaign}</dd></div>
          <div><dt>Acción del planner</dt><dd>${d.plan}</dd></div>
          <div><dt>Objetivo comercial</dt><dd>${d.kpi}</dd></div>
        </dl>`;
    };
    show(7);
    const onClick = (e) => { const b = e.target.closest("[data-cd]"); if (b) { show(Number(b.dataset.cd)); b.blur(); } };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  },
};
