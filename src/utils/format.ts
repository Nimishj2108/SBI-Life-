// Deterministic Indian currency and financial calculation helpers.

export function formatINRFromLakhs(lakhs: number, compact = true): string {
  const safe = Number.isFinite(lakhs) ? Math.max(0, lakhs) : 0;
  if (safe === 0) return '₹0';
  if (compact) {
    if (safe >= 100) {
      const cr = safe / 100;
      const formatted = cr % 1 === 0 ? cr.toFixed(2) : cr.toFixed(2);
      return `₹${formatted} Cr`;
    }
    const l = Math.round(safe * 10) / 10;
    return `₹${Number.isInteger(l) ? l.toFixed(0) : l.toFixed(1)} L`;
  }
  const rupees = Math.round(safe * 100000);
  return '₹' + rupees.toLocaleString('en-IN');
}

export function formatINRFromCrores(crores: number): string {
  if (!Number.isFinite(crores) || crores <= 0) return '₹0';
  if (crores < 1) {
    const lakhs = Math.round(crores * 100);
    return `₹${lakhs} L`;
  }
  const formatted = Number.isInteger(crores) ? crores.toFixed(0) : crores.toFixed(2);
  return `₹${formatted} Cr`;
}

export function formatINRRupees(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export function computeDynamicPVLakhs(
  monthlyExpenses: number,
  replacementYears: number,
  discountRatePct: number,
  inflationRatePct: number
): number {
  if (monthlyExpenses <= 0 || replacementYears <= 0) return 0;
  const r = discountRatePct / 100;
  const g = inflationRatePct / 100;
  const annualNeed = monthlyExpenses * 12;
  let totalRupees = 0;
  for (let t = 1; t <= replacementYears; t++) {
    const cashflow = annualNeed * Math.pow(1 + g, t - 1);
    totalRupees += cashflow / Math.pow(1 + r, t);
  }
  return Math.round((totalRupees / 100000) * 10) / 10;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function easeOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function progressBetween(elapsed: number, start: number, end: number): number {
  if (end <= start) return elapsed >= end ? 1 : 0;
  return clamp((elapsed - start) / (end - start), 0, 1);
}
