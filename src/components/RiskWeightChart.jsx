import { useMemo } from "react";
import "./RiskWeightChart.css";

const SAMPLE_COUNT = 120;
const WIDTH = 560;
const HEIGHT = 280;
const PADDING = { top: 20, right: 20, bottom: 36, left: 48 };

function niceCeiling(value) {
  if (value <= 0) return 10;
  const step = value <= 100 ? 20 : 50;
  return Math.ceil(value / step) * step;
}

// Plots RW as a function of one variable (PD or LGD) while the other is held at
// `fixedValue`, with sliders to move both the point on the curve and the fixed value.
function RiskWeightChart({
  title,
  independentLabel,
  independentValue,
  independentDomain,
  independentStep,
  independentFormat = (v) => `${v}%`,
  onIndependentChange,
  fixedLabel,
  fixedValue,
  fixedDomain,
  fixedStep,
  fixedFormat = (v) => `${v}%`,
  onFixedChange,
  computeRW,
}) {
  const [xMin, xMax] = independentDomain;

  const { points, currentRW, yMax } = useMemo(() => {
    const pts = [];
    let maxRW = 0;
    for (let i = 0; i <= SAMPLE_COUNT; i++) {
      const x = xMin + ((xMax - xMin) * i) / SAMPLE_COUNT;
      const rw = computeRW(x, fixedValue);
      pts.push([x, rw]);
      if (rw > maxRW) maxRW = rw;
    }
    const rwHere = computeRW(independentValue, fixedValue);
    return {
      points: pts,
      currentRW: rwHere,
      yMax: niceCeiling(Math.max(maxRW, rwHere) * 1.1),
    };
  }, [xMin, xMax, fixedValue, independentValue, computeRW]);

  const plotWidth = WIDTH - PADDING.left - PADDING.right;
  const plotHeight = HEIGHT - PADDING.top - PADDING.bottom;

  const scaleX = (x) => PADDING.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
  const scaleY = (y) => PADDING.top + plotHeight - (y / yMax) * plotHeight;

  const pathD = points
    .map(
      ([x, y], i) =>
        `${i === 0 ? "M" : "L"} ${scaleX(x).toFixed(2)} ${scaleY(y).toFixed(2)}`,
    )
    .join(" ");

  const markerX = scaleX(independentValue);
  const markerY = scaleY(currentRW);

  const yTicks = [0, yMax * 0.25, yMax * 0.5, yMax * 0.75, yMax];
  const xTicks = [xMin, (xMin + xMax) / 2, xMax];

  return (
    <div className="rw-chart">
      {title && <h4 className="rw-chart-title">{title}</h4>}

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="rw-chart-svg"
        role="img"
        aria-label={title}
      >
        {yTicks.map((t) => (
          <g key={t}>
            <line
              x1={PADDING.left}
              x2={WIDTH - PADDING.right}
              y1={scaleY(t)}
              y2={scaleY(t)}
              className="rw-chart-gridline"
            />
            <text
              x={PADDING.left - 8}
              y={scaleY(t) + 4}
              className="rw-chart-tick rw-chart-tick-y"
            >
              {Math.round(t)}
            </text>
          </g>
        ))}

        {xTicks.map((t) => (
          <text
            key={t}
            x={scaleX(t)}
            y={HEIGHT - PADDING.bottom + 20}
            className="rw-chart-tick rw-chart-tick-x"
          >
            {independentFormat(Math.round(t * 100) / 100)}
          </text>
        ))}

        <line
          x1={PADDING.left}
          x2={PADDING.left}
          y1={PADDING.top}
          y2={PADDING.top + plotHeight}
          className="rw-chart-axis"
        />
        <line
          x1={PADDING.left}
          x2={WIDTH - PADDING.right}
          y1={PADDING.top + plotHeight}
          y2={PADDING.top + plotHeight}
          className="rw-chart-axis"
        />

        <path d={pathD} className="rw-chart-curve" fill="none" />

        <line
          x1={markerX}
          x2={markerX}
          y1={PADDING.top}
          y2={PADDING.top + plotHeight}
          className="rw-chart-crosshair"
        />
        <circle cx={markerX} cy={markerY} r={5} className="rw-chart-marker" />
      </svg>

      <div className="rw-chart-readout">
        <span>
          RW at {independentLabel} = {independentFormat(independentValue)},{" "}
          {fixedLabel} = {fixedFormat(fixedValue)}
        </span>
        <strong>{currentRW.toFixed(1)}%</strong>
      </div>

      <div className="rw-chart-controls">
        <label className="rw-chart-slider">
          <span>
            {independentLabel} <em>{independentFormat(independentValue)}</em>
          </span>
          <input
            type="range"
            min={xMin}
            max={xMax}
            step={independentStep}
            value={independentValue}
            onChange={(e) => onIndependentChange(Number(e.target.value))}
            onWheel={(e) => e.currentTarget.blur()}
          />
        </label>

        <label className="rw-chart-slider">
          <span>
            {fixedLabel} (held constant) <em>{fixedFormat(fixedValue)}</em>
          </span>
          <input
            type="range"
            min={fixedDomain[0]}
            max={fixedDomain[1]}
            step={fixedStep}
            value={fixedValue}
            onChange={(e) => onFixedChange(Number(e.target.value))}
            onWheel={(e) => e.currentTarget.blur()}
          />
        </label>
      </div>
    </div>
  );
}

export default RiskWeightChart;
