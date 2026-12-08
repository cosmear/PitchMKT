import { PERSONA as P, META } from "../content.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink } from "./shared.js";

// Ryan: el hilo baja a ser el piso. Recorrido: el hilo es su camino de compra. Promesa: subraya la promesa.
const base = chain(cubic([0, 580], [90, 580], [30, 960], [110, 960]), [1920, 960]);
const JX = [240, 600, 960, 1320, 1680], JY = 560;
const journey = chain([0, 580], [120, JY], [1800, JY], cubic([1800, JY], [1880, JY], [1860, 960], [1920, 960]));
const promise = chain(cubic([0, 580], [60, 580], [60, 610], [120, 610]), [1700, 610], cubic([1700, 610], [1830, 610], [1840, 960], [1920, 960]));

export default {
  shapes: { base, journey, promise },
  html: `
    ${header({ n: "07", title: P.title, hook: P.hook })}
    <div class="blk abs c4-mateo c7p-ryan">
      <p class="mono">Buyer persona</p>
      <h3>${P.name}</h3>
      <p class="c4-age">${P.meta}</p>
      <p class="lead c7p-tagline">${P.tagline}.</p>
      ${P.facts.map((f) => `<p class="lead">${f}</p>`).join("")}
    </div>
    <div class="blk abs c7p-barriers">
      <p class="mono mono--rec">${P.barriers.label}</p>
      <ul>${P.barriers.items.map((b) => `<li>${b}</li>`).join("")}</ul>
      <p class="quote">${P.barriers.answer}</p>
    </div>

    <p class="blk abs mono c7p-scene">Cómo descubre y compra Ryan</p>
    <svg class="blk art c7p-stops" viewBox="0 0 1920 1080" aria-hidden="true">
      ${JX.map((x) => `<circle class="c6-dot" cx="${x}" cy="${JY}" r="12"/>`).join("")}
    </svg>
    ${P.journey.map((j, i) => `
      <p class="blk abs mono c7p-tag" style="left:${JX[i]}px">${String(i + 1).padStart(2, "0")} · ${j.a}</p>
      <p class="blk abs c7p-step" style="left:${JX[i]}px">${j.text}</p>`).join("")}

    <p class="blk abs mono c7p-scene c7p-scene--promise">${P.promise.label}</p>
    <p class="blk abs c7p-promise">${P.promise.text}</p>
    <div class="blk abs c7p-brand">
      <div><p class="mono">Lema</p><p class="c7p-lema">“${META.tagline}”</p></div>
      <div><p class="mono">Narrativa</p><p class="lead">${P.promise.narrative}</p></div>
      <div><p class="mono">Mensaje que debe recordar</p><p class="lead c7p-msg">${P.promise.message}</p></div>
    </div>`,
  steps: [
    { name: "ENTER", thread: { p: fracAtX(base, 200), duration: 1.1 }, build: (tl) => enterHeader(tl) },
    {
      name: "RYAN",
      thread: { p: fracAtX(base, 1800) },
      build(tl) {
        tl.from(".c7p-ryan .mono", { ...OUT, y: 14, duration: 0.5 }, 0)
          .from(".c7p-ryan h3", { ...OUT, yPercent: 30, duration: 1, ease: "expo.out" }, 0.05);
        rise(tl, [".c7p-ryan .c4-age", ".c7p-ryan .lead"], 0.3, { stagger: 0.12 });
        rise(tl, ".c7p-barriers > *", 0.6, { stagger: 0.15 });
      },
    },
    {
      name: "RECORRIDO",
      // El hilo deja de ser piso y se vuelve el recorrido de Ryan, parada por parada.
      thread: { shape: "journey", p: fracAtX(journey, JX.at(-1)), duration: 2.6, ease: "power1.inOut" },
      build(tl) {
        sink(tl, [".c7p-ryan", ".c7p-barriers"], 0);
        tl.set([".c7p-scene:not(.c7p-scene--promise)", ".c7p-stops"], { autoAlpha: 1 }, 0.4);
        rise(tl, ".c7p-scene:not(.c7p-scene--promise)", 0.4);
        JX.forEach((x, i) => {
          const at = 0.7 + (i / (JX.length - 1)) * 2.0;
          tl.from(`.c7p-stops circle:nth-of-type(${i + 1})`, { scale: 0, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2)" }, at);
        });
        tl.from(".c7p-tag", { ...OUT, y: 12, duration: 0.5, stagger: 0.5 }, 0.7)
          .from(".c7p-step", { ...OUT, y: 18, duration: 0.6, stagger: 0.5, ease: "power3.out" }, 0.8);
      },
    },
    {
      name: "PROMESA",
      thread: { shape: "promise", p: fracAtX(promise, 1700), duration: 1.4 },
      build(tl) {
        sink(tl, [".c7p-scene:not(.c7p-scene--promise)", ".c7p-stops", ".c7p-tag", ".c7p-step"], 0);
        tl.set([".c7p-scene--promise", ".c7p-promise", ".c7p-brand"], { autoAlpha: 1 }, 0.5);
        rise(tl, ".c7p-scene--promise", 0.5);
        tl.from(".c7p-promise", { ...OUT, y: 40, duration: 1.1, ease: "expo.out" }, 0.6);
        rise(tl, ".c7p-brand > div", 1.1, { stagger: 0.15 });
      },
    },
  ],
};
