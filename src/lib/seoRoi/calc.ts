// Payback model of the SEO ROI calculator (/tools/seo-roi-calculator).
// No network and no React here on purpose, so the figures can be checked apart
// from the page.
//
// The calculator always answers "SEO pays off in month N" (owner, 25.12.2026):
// there is no time limit after which it would say "does not pay off", and the
// only service is monthly SEO. The visitor moves the number of new customers a
// month; the scale starts where SEO already pays for itself. The pace of new
// customers is an assumption, and the page says so.

/** small: local firms; country: firms from the whole country (also "have not checked"); brands: big brands and marketplaces. */
export type Rivals = "small" | "country" | "brands";
export type Position = "first" | "second" | "none" | "unknown" | "nosite";

export type Business = {
  /** Profit of one order and orders one customer places in a year, the first one included. */
  profit: number;
  perYear: number;
  rivals: Rivals;
  position: Position;
};

export type Payback = {
  /** Cumulative result by month, line[0] = 0. */
  line: number[];
  /** First month from which the result stays at or above zero. */
  month: number;
  /** The deepest minus before that. */
  low: number;
};

/** How far the projection goes. Long enough for any number of customers on the scale. */
export const HORIZON = 60;
/** The scale starts at the number of customers that returns the money by this month. */
const SLOWEST = 24;
const EPS = 1e-9;

// Share of the full number of new customers, month by month. The pace depends on
// who holds the first places. Based on the figures the site already gives (first
// results in about 1.5 months, steady growth in 3-6 months, from 6 months in
// competitive niches) and on Ahrefs: most pages that reach the top 10 within a
// year do it in 61-182 days.
const PACE: Record<Rivals, number[]> = {
  small: [0, 0, 0.3, 0.55, 0.8],
  country: [0, 0, 0.15, 0.35, 0.55, 0.75, 0.9],
  brands: [0, 0, 0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9],
};

export function rampFor(rivals: Rivals, position: Position): number[] {
  // A new website needs a month more; a page from the second page of results
  // needs a month less than one that starts from nothing.
  const shift = position === "nosite" ? 1 : position === "second" ? -1 : 0;
  const pace = PACE[rivals];
  return Array.from({ length: HORIZON }, (_, i) => (i - shift < 0 ? 0 : (pace[i - shift] ?? 1)));
}

/** The month the first new customers come, and the month their number is full. */
export function paceMonths(ramp: number[]): { first: number; full: number } {
  return { first: ramp.findIndex((r) => r > 0) + 1, full: ramp.findIndex((r) => r >= 1) + 1 };
}

/**
 * Month by month for `customers` new customers a month at full pace. Every
 * customer brings the profit of the first order at once and the repeat orders
 * of one year spread over the next 12 months. Later years are not counted.
 */
export function payback(customers: number, b: Business, fee: number): Payback {
  const ramp = rampFor(b.rivals, b.position);
  const repeat = (b.profit * (Math.max(1, b.perYear) - 1)) / 12;
  const cohorts: number[] = [];
  const line = [0];
  let cash = 0;
  for (let m = 0; m < HORIZON; m++) {
    cohorts.push(customers * ramp[m]);
    let gain = cohorts[m] * b.profit;
    for (let i = Math.max(0, m - 12); i < m; i++) gain += cohorts[i] * repeat;
    cash += gain - fee;
    line.push(cash);
  }
  let month = HORIZON;
  for (let i = HORIZON; i >= 1 && line[i] >= -EPS * fee; i--) month = i;
  return { line, month, low: -Math.min(...line) };
}

/** The smallest number of new customers a month with which the money is back by month 24. */
export function minCustomers(b: Business, fee: number): number {
  let g = Math.max(1, Math.floor(fee / (b.profit * Math.max(1, b.perYear))));
  while (payback(g, b, fee).month > SLOWEST) g += Math.max(1, Math.round(g / 50));
  return g;
}

/** New customers a month whose profit covers the monthly fee. */
export function payers(b: Business, fee: number): number {
  return Math.max(1, Math.ceil(fee / (b.profit * Math.max(1, b.perYear)) - EPS));
}
