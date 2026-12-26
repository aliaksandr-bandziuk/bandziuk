// Ready answers of the SEO ROI calculator. People rarely remember exact figures,
// so every question offers ranges, and three of them also take an exact number
// (owner, 25.12.2026). Checked on 40 000 invented businesses: with these
// questions ranges give the same result as exact figures in 88% of cases. Asking
// for total revenue and total costs in ranges gave 44%: a difference of two
// rough sums is useless, so do not go back to those questions.
//
// There is no "none" answer anywhere: with zero sales or zero profit nothing can
// be calculated, and the calculator has to name a payback month for everyone.
import type { Position, Rivals } from "@/lib/seoRoi/calc";
import type { FieldKey, RoiCopy, RoiLang } from "./copy";

/** v goes into the calculation; lo and hi are the ends of the range. */
export type Option = { v: number; lo: number; hi: number; label: string; /** "I do not know": v is what the calculation takes instead. */ unknown?: boolean };

const OPEN = Infinity;

type Range = [v: number, lo: number, hi: number];

const ENQUIRIES: Range[] = [[3, 0, 5], [7, 5, 10], [15, 11, 20], [33, 21, 50], [72, 51, 100], [140, 100, OPEN]];
const ORDER: Record<"EUR" | "PLN", Range[]> = {
  EUR: [[30, 0, 50], [70, 50, 100], [170, 100, 300], [460, 300, 700], [1000, 700, 1500], [2100, 1500, 3000], [4600, 3000, 7000], [9000, 7000, OPEN]],
  PLN: [[120, 0, 200], [320, 200, 500], [770, 500, 1200], [1900, 1200, 3000], [4200, 3000, 6000], [8500, 6000, 12000], [19000, 12000, 30000], [40000, 30000, OPEN]],
};
// v is where the scale of new customers starts in the result.
const CAPACITY: Range[] = [[2, 1, 2], [4, 3, 5], [8, 6, 10], [16, 11, 20], [20, 20, OPEN]];
const PER_YEAR = [1, 2, 3.5, 7, 12];
const KEEP = [0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 1];

/** What the answers about search mean for the calculation, in the order of the options. */
export const POSITIONS: Position[] = ["first", "second", "none", "unknown", "nosite"];
export const RIVALS: Rivals[] = ["small", "country", "brands", "country"];

/** Questions whose list ends with "I will enter the exact number". */
export const EXACT_FIELDS: FieldKey[] = ["enquiries", "order", "cap"];

const words = (labels: string[]) => labels.map((label, i) => ({ v: i, lo: i, hi: i, label }));
const exact = (v: number, label: string): Option => ({ v, lo: v, hi: v, label });

// Every question about a figure can be answered "I do not know" (owner,
// 26.12.2026). These four do not decide the money: without them the result only
// leaves out the sentence that needs the figure, and repeat orders count as one.
const UNKNOWN: Partial<Record<FieldKey, number>> = { enquiries: 0, buy: 0, perYear: 1, cap: 0 };

export function buildOptions(lang: RoiLang, t: RoiCopy, plain: (v: number) => string, money: (v: string) => string): Record<FieldKey, Option[]> {
  const ranges = (list: Range[], wrap: (s: string) => string = (s) => s) =>
    list.map(([v, lo, hi]) => ({
      v,
      lo,
      hi,
      label: hi === OPEN ? t.over(wrap(plain(lo))) : lo === 0 ? t.under(wrap(plain(hi))) : wrap(`${plain(lo)}–${plain(hi)}`),
    }));
  const all: Record<FieldKey, Option[]> = {
    enquiries: ranges(ENQUIRIES),
    buy: [exact(0.05, t.lessThanOne), ...Array.from({ length: 10 }, (_, i) => exact((i + 1) / 10, t.ofTen(i + 1)))],
    order: ranges(ORDER[lang === "pl" ? "PLN" : "EUR"], money),
    keep: KEEP.map((v) => exact(v, t.about(Math.round(v * 100)))),
    perYear: PER_YEAR.map((v, i) => exact(v, t.times[i])),
    cap: ranges(CAPACITY),
    source: words(t.choices.source),
    position: words(t.choices.position),
    rivals: words(t.choices.rivals),
    gpt: words(t.choices.gpt),
  };
  for (const [k, v] of Object.entries(UNKNOWN)) all[k as FieldKey].push({ ...exact(v, t.unknown), unknown: true });
  return all;
}
