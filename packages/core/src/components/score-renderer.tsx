import { useMemo } from "react";

interface ScoreRendererProperties {
  containerRef: React.RefObject<HTMLDivElement | null>;
  /**
   * `"page"` fits a whole page in frame; `"width"` fits page width and scrolls vertically.
  */
  fit?: "page" | "width";
  svg: string;
}

/**
 * Renders one SVG page. Layout is inline so consumers do not need Tailwind:
 * the score frame is the size of its parent, and overflow is handled here.
 */
export function ScoreRenderer({ containerRef, fit = "page", svg }: ScoreRendererProperties) {
  const responsiveSvg = useMemo(() => makeSvgResponsive(svg, fit), [fit, svg]);

  if (fit === "width") {
    return (
      <div
        ref={containerRef}
        style={{
          background: "#fff",
          height: "100%",
          overflowX: "hidden",
          overflowY: "auto",
          width: "100%",
        }}
      >
        <div style={{ padding: 16, position: "relative", width: "100%" }}>
          <div
            // eslint-disable-next-line react/dom-no-dangerously-set-innerhtml
            dangerouslySetInnerHTML={{ __html: responsiveSvg }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        alignItems: "center",
        background: "#fff",
        display: "flex",
        flex: 1,
        height: "100%",
        justifyContent: "center",
        minHeight: 0,
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div style={{
        height: "100%",
        padding: 16,
        position: "relative",
        width: "100%",
      }}
      >
        <div
          // eslint-disable-next-line react/dom-no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{ __html: responsiveSvg }}
          style={{
            alignItems: "center",
            display: "flex",
            height: "100%",
            justifyContent: "center",
            width: "100%",
          }}
        />
      </div>
    </div>
  );
}

function makeSvgResponsive(svgString: string, fit: "page" | "width"): string {
  const widthMatch = svgString.match(/width="(\d+(?:\.\d+)?)px?"/);
  const heightMatch = svgString.match(/height="(\d+(?:\.\d+)?)px?"/);
  if (!widthMatch || !heightMatch) {
    return svgString;
  }
  const w = Number(widthMatch[1]);
  const h = Number(heightMatch[1]);
  if (w <= 0 || h <= 0) {
    return svgString;
  }

  let result = svgString;
  result = result.replace(/width="\d+(?:\.\d+)?px?"/, "width=\"100%\"");
  // A callback keeps the replacement non-static without tripping unsafe-replacement linting.
  const heightReplacement = fit === "width"
    ? ""
    : "height=\"100%\"";
  result = result.replace(/height="\d+(?:\.\d+)?px?"/, () => heightReplacement);
  result = result.replace(/(<svg\b)/, (_, tag) => {
    const ratio = fit === "width"
      ? "xMidYMin meet"
      : "xMidYMid meet";
    return `${tag} viewBox="0 0 ${String(w)} ${String(h)}" preserveAspectRatio="${ratio}"`;
  });
  return result;
}
