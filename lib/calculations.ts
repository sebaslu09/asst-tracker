import { FUNDAMENTALS, MONTHS } from "./constants";

export interface Fundamentals {
  totalBTC: number;
  debtAndPreferredUSD: number;
  basicShares: number;
  cebeMultiple: number;
  monthlyRaiseUSD: number;
}

export interface CEBEResult {
  cebeSats: number;
  cebeUSD: number;
  impliedASST: number;
  netBTCForCommon: number;
  seniorClaimsInBTC: number;
}

export function calculateCEBE(
  btcPrice: number,
  fundamentals: Fundamentals = FUNDAMENTALS
): CEBEResult {
  const { totalBTC, debtAndPreferredUSD, basicShares, cebeMultiple } = fundamentals;

  if (btcPrice <= 0) {
    return { cebeSats: 0, cebeUSD: 0, impliedASST: 0, netBTCForCommon: 0, seniorClaimsInBTC: 0 };
  }

  const seniorClaimsInBTC = debtAndPreferredUSD / btcPrice;
  const netBTCForCommon = totalBTC - seniorClaimsInBTC;
  const cebeSats = (netBTCForCommon / basicShares) * 1e8;
  const cebeUSD = (cebeSats / 1e8) * btcPrice;
  const impliedASST = cebeUSD * cebeMultiple;

  return { cebeSats, cebeUSD, impliedASST, netBTCForCommon, seniorClaimsInBTC };
}

export function calculatePremiumDiscount(marketPrice: number, impliedPrice: number): number {
  if (!impliedPrice || impliedPrice === 0) return 0;
  return ((marketPrice / impliedPrice) - 1) * 100;
}

export interface ProjectionPoint {
  month: string;
  btcPrice: number;
  impliedASST: number;
  totalBTC: number;
  monthIndex: number;
}

export function generateProjection(
  startBTCPrice: number,
  targetBTCYE: number | null,
  fundamentals: Fundamentals = FUNDAMENTALS
): ProjectionPoint[] {
  const effectiveTarget = targetBTCYE ?? startBTCPrice;
  const results: ProjectionPoint[] = [];
  let totalBTC = fundamentals.totalBTC;

  for (let i = 0; i < MONTHS.length; i++) {
    const t = i / (MONTHS.length - 1);
    const btcPrice = startBTCPrice + (effectiveTarget - startBTCPrice) * t;

    if (i > 0) {
      const monthlyBTCBought = fundamentals.monthlyRaiseUSD / btcPrice;
      totalBTC += monthlyBTCBought;
    }

    const { impliedASST } = calculateCEBE(btcPrice, { ...fundamentals, totalBTC });
    results.push({ month: MONTHS[i], btcPrice, impliedASST, totalBTC, monthIndex: i });
  }

  return results;
}
