// Basel IRB (Internal Ratings-Based) risk-weight formula for corporate/sovereign/bank
// exposures under the Foundation IRB approach, per BCBS239 / CRR Article 153.

// Abramowitz & Stegun 7.1.26 approximation of the error function.
function erf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y =
    1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

// Standard normal CDF, N(x).
export function normCDF(x) {
  return 0.5 * (1 + erf(x / Math.SQRT2));
}

// Standard normal inverse CDF (probit), G(p). Peter Acklam's rational approximation.
export function normInv(p) {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;

  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ];

  const plow = 0.02425;
  const phigh = 1 - plow;

  if (p < plow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p <= phigh) {
    const q = p - 0.5;
    const r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) *
        q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return (
    -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

// Asset correlation R(PD), corporate/sovereign/bank formula.
export function correlation(pd) {
  const w = (1 - Math.exp(-50 * pd)) / (1 - Math.exp(-50));
  return 0.12 * w + 0.24 * (1 - w);
}

// Maturity adjustment b(PD).
export function maturityAdjustment(pd) {
  return Math.pow(0.11852 - 0.05478 * Math.log(pd), 2);
}

// Capital requirement K, as a fraction of exposure (PD and LGD are decimals in (0, 1)).
export function capitalRequirement(pd, lgd, maturity = 2.5) {
  const r = correlation(pd);
  const b = maturityAdjustment(pd);
  const conditionalPD = normCDF(
    Math.sqrt(1 / (1 - r)) * normInv(pd) +
      Math.sqrt(r / (1 - r)) * normInv(0.999),
  );
  const unexpectedLoss = lgd * conditionalPD - pd * lgd;
  const maturityFactor = (1 + (maturity - 2.5) * b) / (1 - 1.5 * b);
  return unexpectedLoss * maturityFactor;
}

// Risk weight, in percent of exposure at default. The 1.06 scaling factor from the
// original Basel II text was dropped under the finalised Basel III framework, so it's
// omitted here.
export function riskWeight(pd, lgd, maturity = 2.5) {
  return capitalRequirement(pd, lgd, maturity) * 12.5 * 100;
}
