# SVG Design Factory — Cricut, Silhouette & Laser SVG Cut-File Linter

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency TypeScript SVG pre-flight linter, vector anchor-node counter, and machine kerf/clearance tolerance dataset for **Cricut Design Space**, **Silhouette Studio (Basic `.DXF` & Designer `.SVG`)**, **Brother ScanNCut**, **Glowforge**, **xTool**, and **LightBurn**.

Companion open-source toolkit to **[SVG Design Factory](https://svgdesignfactory.com/)** — free commercial-use `.SVG` & AutoCAD R12 `.DXF` cut files, 3D icons, 300 DPI transparent PNGs, and 25+ interactive browser SVG utilities with zero sign-up.

## What Is Included

1. [`src/svg-cut-linter.ts`](src/svg-cut-linter.ts) — Inspects raw `.svg` markup before sending to a vinyl cutter or laser: verifies `viewBox` normalization (`1024x1024`), flags un-outlined `<text>` elements, catches unsupported `<filter>`, `<mask>`, `<clipPath>`, and embedded `<image>` rasters, counts path anchor nodes & sub-paths, and estimates minimum safe HTV/permanent-vinyl weeding size.
2. [`specs/cut-machine-tolerances.json`](specs/cut-machine-tolerances.json) — Machine-readable reference specifications for Cricut Maker/Explore/Joy, Silhouette Studio Basic R12 `.DXF` compatibility, HTV/Oracal 651 minimum cut widths, and diode vs. CO2 laser kerf ranges on birch plywood and cast acrylic.

## Quick Usage

```ts
import { lintSvgForCutting } from "./src/svg-cut-linter";

const report = lintSvgForCutting(rawSvgString);
console.log(report);
// -> { pass: true, pathCount: 14, estimatedNodes: 118, issues: [], minVinylWidthInches: 2.4 }
```

## Free Browser SVG Tools & Cut-File Library

Test SVGs visually in-browser or download free commercial-use `.SVG` + `.DXF` files (up to 500 finished physical units per design, zero subscription walls) at **[svgdesignfactory.com](https://svgdesignfactory.com/)**:

- [X-Ray SVG Cut-Line Inspector, Node Counter & Weeding Simulator](https://svgdesignfactory.com/tool-cricut-cut-simulator.html)
- [SVG Color Layer Splitter for Cricut](https://svgdesignfactory.com/tool-svg-color-layer-splitter-cricut.html)
- [SVG Score-Line to Dashed-Cut Converter](https://svgdesignfactory.com/tool-svg-score-line-to-dashed-cut-converter-cricut.html)
- [Sticker Offset Border Generator](https://svgdesignfactory.com/tool-sticker-offset-border-generator.html) & [SVG to 300 DPI PNG Converter](https://svgdesignfactory.com/tool-svg-to-300-dpi-png-converter.html)
- [Larger-Than-Mat SVG Tile Splitter](https://svgdesignfactory.com/tool-larger-than-mat-svg-tile-splitter-cricut.html) & [DTF / Sublimation Gang Sheet Builder](https://svgdesignfactory.com/tool-dtf-sublimation-gang-sheet-builder.html)
- [Free SVG Cut Files](https://svgdesignfactory.com/free-svgs.html) · [Icons](https://svgdesignfactory.com/icons.html) · [3D Icons](https://svgdesignfactory.com/3d-icons.html) · [Colored SVGs](https://svgdesignfactory.com/colored-svgs.html) · [300 DPI PNGs](https://svgdesignfactory.com/colored-pngs.html)

## Primary Craft & Laser Research

- [Diode vs. CO2 Laser Kerf, Speed & Power Benchmark (Plywood & Acrylic)](https://svgdesignfactory.com/blog-diode-co2-laser-kerf-speed-power-plywood-acrylic-study.html)
- [Adhesive vs. HTV Vinyl Shelf-Life & Outdoor Durability Study](https://svgdesignfactory.com/blog-adhesive-htv-vinyl-shelf-life-outdoor-durability-study.html)
- [DTF Transfers vs. Sublimation vs. HTV Comparison Guide](https://svgdesignfactory.com/blog-dtf-transfers-vs-sublimation-vs-htv-comparison-guide.html)

## License

MIT
