import { useState, useCallback } from "react";
import RiskWeightChart from "../../../components/RiskWeightChart.jsx";
import { InlineMath, BlockMath } from "../../../components/TeX.jsx";
import { riskWeight } from "../../../lib/irb.js";

const pct = (v) => `${v}%`;

function IRBRiskWeight() {
  const [pdForPdChart, setPdForPdChart] = useState(1);
  const [lgdFixed, setLgdFixed] = useState(45);

  const [lgdForLgdChart, setLgdForLgdChart] = useState(45);
  const [pdFixed, setPdFixed] = useState(1);

  const computeFromPD = useCallback(
    (pdPercent, lgdPercent) => riskWeight(pdPercent / 100, lgdPercent / 100),
    [],
  );
  const computeFromLGD = useCallback(
    (lgdPercent, pdPercent) => riskWeight(pdPercent / 100, lgdPercent / 100),
    [],
  );

  return (
    <article className="post">
      <div className="post-body measure">
        <p>
          Under the Basel IRB (Internal Ratings-Based) approach, a bank does not
          use a single fixed risk weight for a corporate loan. Instead, the risk
          weight is a function of two inputs the bank estimates itself: the
          borrower&rsquo;s <strong>probability of default (PD)</strong> and the{" "}
          <strong>loss given default (LGD)</strong>. Everything else in the
          formula &mdash; the asset correlation, the maturity adjustment, the
          conditional loss quantile &mdash; is just machinery that converts
          those two numbers into a capital charge.
        </p>
        <p>
          The full formula (corporate/sovereign/bank exposures, no size
          adjustment) is:
        </p>
      </div>

      <div className="post-formulas">
        <BlockMath
          tex={String.raw`R(PD) = 0.12\,w + 0.24\,(1-w), \qquad w = \dfrac{1-e^{-50\,PD}}{1-e^{-50}}`}
        />
        <BlockMath
          tex={String.raw`b(PD) = \left(0.11852 - 0.05478\,\ln PD\right)^2`}
        />
        <BlockMath
          tex={String.raw`K = \left[\,LGD \cdot N\!\left(\sqrt{\dfrac{1}{1-R}}\,G(PD) + \sqrt{\dfrac{R}{1-R}}\,G(0.999)\right) - PD \cdot LGD\,\right] \cdot \dfrac{1+(M-2.5)b}{1-1.5b}`}
        />
        <BlockMath tex={String.raw`RW = K \cdot 12.5 \cdot 100\%`} />
      </div>

      <div className="post-body measure">
        <p>
          <InlineMath tex="N(\cdot)" /> is the standard normal CDF and{" "}
          <InlineMath tex="G(\cdot)" /> is its inverse. It looks dense, but the
          shape of the thing is intuitive once you can move the inputs yourself:
          RW rises steeply with PD at low default probabilities, flattens out at
          high PD, and scales roughly linearly with LGD. Try it below &mdash;
          each chart holds one variable fixed while you drag the other along the
          curve.
        </p>
      </div>

      <div className="post-charts">
        <RiskWeightChart
          title="Risk weight as a function of PD (LGD held constant)"
          independentLabel="PD"
          independentValue={pdForPdChart}
          independentDomain={[0.1, 20]}
          independentStep={0.1}
          independentFormat={pct}
          onIndependentChange={setPdForPdChart}
          fixedLabel="LGD"
          fixedValue={lgdFixed}
          fixedDomain={[5, 100]}
          fixedStep={1}
          fixedFormat={pct}
          onFixedChange={setLgdFixed}
          computeRW={computeFromPD}
        />

        <RiskWeightChart
          title="Risk weight as a function of LGD (PD held constant)"
          independentLabel="LGD"
          independentValue={lgdForLgdChart}
          independentDomain={[5, 100]}
          independentStep={1}
          independentFormat={pct}
          onIndependentChange={setLgdForLgdChart}
          fixedLabel="PD"
          fixedValue={pdFixed}
          fixedDomain={[0.1, 20]}
          fixedStep={0.1}
          fixedFormat={pct}
          onFixedChange={setPdFixed}
          computeRW={computeFromLGD}
        />
      </div>

      <div className="post-body measure">
        <p>
          A few things worth noticing as you drag the sliders: the PD curve is
          concave then convex &mdash; risk weight climbs fast between 0.1% and
          roughly 5% PD, then bends over as the maturity adjustment and
          correlation term both shrink at high PD. The LGD curve, by contrast,
          is a straight line through the origin for any fixed PD &mdash; LGD
          enters the formula only as a multiplier, never inside the
          normal-distribution terms. That asymmetry is the whole reason banks
          spend so much more modelling effort on PD than on LGD: PD is where the
          nonlinearity, and the capital sensitivity, actually lives.
        </p>
      </div>
    </article>
  );
}

export default IRBRiskWeight;
