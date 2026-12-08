# FOOTAGE — Presentación del examen final

Presentación web en 8 diapositivas (HTML + CSS + JS vanilla + GSAP/ScrollTrigger + SVG). Es un sitio estático, sin build.

Fuentes del contenido: `Footage_Brief_Final_USD100k.docx` y `Footage_Escenarios_USD100k.xlsx`. La versión del parcial 2 quedó en el tag `v1-parcial2`.

## Ejecutar

```bash
python serve.py
```

Abrir http://localhost:5521. Los módulos ES no funcionan si se abre el HTML con doble clic.

## Desplegar

Subir la carpeta tal cual a GitHub Pages o Cloudflare Pages. No hay comando de build; el directorio de salida es la raíz.

## Controles

| Acción | Teclas |
| --- | --- |
| Avanzar paso | → · ↓ · Espacio · PageDown · rueda/trackpad |
| Retroceder | ← · ↑ · Shift+Espacio · PageUp |
| Ir a una diapositiva | 1–8 · Home · End · botones inferiores |
| Respaldo (fórmulas, fuentes, preguntas) | R (Esc para cerrar) |
| Pantalla completa | F (Esc para salir) |

La URL guarda diapositiva y paso (`#3.5`), así que recargar no pierde el lugar.

## Estructura

- `js/content.js`: todo el texto visible, tomado del brief final.
- `js/model.js`: modelo financiero, réplica de las fórmulas del Excel (hojas Supuestos, Presupuesto y Escenarios).
- `js/model.test.mjs`: compara el modelo con los valores del Excel. Se corre con `node js/model.test.mjs`.
- `js/backup.js`: información de respaldo por diapositiva (tecla R).
- `js/chapters/0X-*.js`: composición, pasos y forma del hilo de cada diapositiva.
- `js/thread.js`: la línea continua (tramos encadenados, morphing por puntos, desplazamiento entre diapositivas).
- `js/main.js`: motor de estados, transiciones, navegación y respaldo.
- `js/loopsmith/`: módulos de LibreriaDeAnimaciones (`animaciones/lusion/effects/type.js`, `loader.js`, `cursor.js`) sin modificar.
- `GUION-DEFENSA.md`: guion oral por integrante, preguntas difíciles y auditoría Word ↔ Excel.
