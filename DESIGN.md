# Design

Teal, navy, the mark and Manrope come from the company deck. Tokens live in `src/index.css`.

- **Idea:** Silko is silk. Uzbek ikat silk is the picture, and its threads tie the same word together across scripts.
- **Colour:** dyed silk. Teal, saffron, madder, ink and paper each own whole sections.
- **Type:** Manrope at poster size for the interface. PT Serif for document text, because Manrope has no ғ, қ or ҳ.
- **Scenes:** one idea and one thing to operate in each: silk, logo tags on a thread, the loom, the system diagram, papers, circles, pilot cards, portraits.
- **Silk:** a WebGL shader (`src/lib/silk-shader.ts`). It stops off screen and falls back to a CSS pattern.
- **Motion:** every section moves by itself while it is on screen, and hands over when the visitor touches it (`useShow`). Cloth hems wave between sections.
- **Stop:** `<html data-motion>` is the one switch. The round button and the system setting both set it. Without it, or without JavaScript, the page is in its finished state.
- **Diagrams:** the loom and the system diagram flow all the time. They rest off screen and go faster under the pointer. Things that play by themselves wait while the visitor points at them.
- **Shape:** round before square. Pills, arches (from Samarkand portals) and waves. Only the paper sheets and the logo have square corners.
