/**
 * Zero-dependency SVG Cut-File Pre-Flight Linter for Cricut Design Space,
 * Silhouette Studio, Brother ScanNCut, Glowforge, xTool & LightBurn.
 *
 * Companion library to https://svgdesignfactory.com/tool-cricut-cut-simulator.html
 */

export interface SvgLintIssue {
  severity: "error" | "warning";
  code: string;
  message: string;
}

export interface SvgCutReport {
  pass: boolean;
  hasViewBox: boolean;
  viewBox: string | null;
  pathCount: number;
  subPathCount: number;
  estimatedNodes: number;
  minVinylWidthInches: number;
  issues: SvgLintIssue[];
}

export function lintSvgForCutting(svgMarkup: string): SvgCutReport {
  const issues: SvgLintIssue[] = [];
  const vbMatch = svgMarkup.match(/viewBox\s*=\s*["']([^"']+)["']/i);
  const hasViewBox = !!vbMatch;
  const viewBox = vbMatch ? vbMatch[1].trim() : null;

  if (!hasViewBox) {
    issues.push({
      severity: "error",
      code: "MISSING_VIEWBOX",
      message: "Missing viewBox attribute: Cricut Design Space and Silhouette Studio may import at unpredictable scale.",
    });
  }
  if (/<text\b/i.test(svgMarkup)) {
    issues.push({
      severity: "error",
      code: "UNOUTLINED_TEXT",
      message: "Found live <text> element: convert fonts to vector outlines/paths before cutting so missing fonts do not substitute.",
    });
  }
  if (/<image\b/i.test(svgMarkup)) {
    issues.push({
      severity: "error",
      code: "EMBEDDED_RASTER",
      message: "Found embedded <image> raster tag: vinyl cutters require pure vector paths, not embedded PNG/JPEG bitmaps.",
    });
  }
  if (/<(filter|mask|clipPath)\b/i.test(svgMarkup)) {
    issues.push({
      severity: "warning",
      code: "UNSUPPORTED_SVG_EFFECT",
      message: "Found <filter>, <mask>, or <clipPath>: Cricut Design Space and LightBurn ignore or flatten SVG clipping/filter effects.",
    });
  }
  if (/<style\b/i.test(svgMarkup)) {
    issues.push({
      severity: "warning",
      code: "CSS_STYLE_BLOCK",
      message: "Found <style> block: inline fill/stroke attributes directly on vector paths for reliable multi-layer color splitting.",
    });
  }

  const dAttrs = [...svgMarkup.matchAll(/\bd\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
  const pathCount = dAttrs.length;
  let subPathCount = 0;
  let estimatedNodes = 0;

  for (const d of dAttrs) {
    const moves = d.match(/[Mm]/g);
    subPathCount += moves ? moves.length : 1;
    const cmds = d.match(/[MmLlHhVvCcSsQqTtAa]/g);
    estimatedNodes += cmds ? cmds.length : 0;
  }

  if (pathCount === 0 && !/<(circle|rect|polygon|polyline|ellipse)\b/i.test(svgMarkup)) {
    issues.push({
      severity: "error",
      code: "NO_VECTOR_GEOMETRY",
      message: "No vector path or shape primitives detected.",
    });
  }

  if (estimatedNodes > 2500) {
    issues.push({
      severity: "warning",
      code: "HIGH_NODE_COUNT",
      message: `High anchor-node count (${estimatedNodes}): simplify curves to prevent choppy cuts or vinyl tearing on fine details.`,
    });
  }

  // Empirical minimum recommended vinyl width heuristic based on sub-path & cavity density
  const minVinylWidthInches = Number(
    Math.max(1.5, Math.min(11.5, 1.5 + Math.sqrt(subPathCount) * 0.45)).toFixed(1)
  );

  return {
    pass: issues.every((i) => i.severity !== "error"),
    hasViewBox,
    viewBox,
    pathCount,
    subPathCount,
    estimatedNodes,
    minVinylWidthInches,
    issues,
  };
}
