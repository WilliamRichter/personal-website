import katex from "katex";
import "katex/dist/katex.min.css";

function render(tex, displayMode) {
  return katex.renderToString(tex, { throwOnError: false, displayMode });
}

// Inline equation, e.g. "risk weight rises as <InlineMath tex="PD \to 1" /> ..."
export function InlineMath({ tex }) {
  return <span dangerouslySetInnerHTML={{ __html: render(tex, false) }} />;
}

// Centered, standalone equation.
export function BlockMath({ tex }) {
  return (
    <div
      className="tex-block"
      dangerouslySetInnerHTML={{ __html: render(tex, true) }}
    />
  );
}
