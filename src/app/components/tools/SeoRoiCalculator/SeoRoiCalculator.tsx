"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { minCustomers, paceMonths, payback, payers, rampFor, spent, WORK_MONTHS, type Business } from "@/lib/seoRoi/calc";
import { useModal } from "@/app/context/ModalContext";
import { loadModalDialog } from "@/app/components/modals/ModalFull/loadModalDialog";
import { trackEvent } from "@/utils/analytics";
import { EXACT_FIELDS, POSITIONS, RIVALS, buildOptions, type Option } from "./options";
import { ROI_COPY, type FieldKey, type RoiCopy, type RoiLang, type RowKey } from "./copy";
import SelectField from "./SelectField";
import styles from "./SeoRoiCalculator.module.scss";

type Props = { lang: RoiLang };

type Values = Record<FieldKey, string>;
type Answers = Record<FieldKey, Option | null>;
type Errors = Partial<Record<FieldKey, string>>;

// No answer is preselected: a guess left in place would end up in the result.
const NOTHING: Values = { enquiries: "", buy: "", order: "", keep: "", perYear: "", cap: "", source: "", position: "", rivals: "", gpt: "" };
const FIELD_KEYS = Object.keys(NOTHING) as FieldKey[];
const STEPS: FieldKey[][] = [
  ["enquiries", "buy", "order", "keep", "perYear"],
  ["cap", "source", "position", "rivals", "gpt"],
];
/** List value that swaps the list for a number field. */
const EXACT = "exact";
// Same order as the questions, so the panel fills from top to bottom.
const ROW_KEYS: RowKey[] = ["now", "conv", "order", "p", "y", "cap"];
const RESULT = STEPS.length;

// "1 500", "1,500", "1.500" and "1 500,50 zł" are all how people type money.
function parseNumber(raw: string): number | null {
  let s = raw.replace(/[\s\u00a0\u202f€$£]|zł/gi, "");
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, "");
  else if (s.includes(",") && s.includes(".")) {
    const decimal = s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".";
    s = s.split(decimal === "," ? "." : ",").join("").replace(decimal, ".");
  } else s = s.replace(",", ".");
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}

// A chosen range inside a sentence: lower case, and "11–20" never breaks in two.
const inline = (o: Option | null) => (o?.label ?? "").toLowerCase().replace("–", "–\u2060");

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export default function SeoRoiCalculator({ lang }: Props) {
  const t = ROI_COPY[lang] ?? ROI_COPY.en;
  const { openModal } = useModal();

  const [step, setStep] = useState(0);
  // The chosen option of every list, and what was typed after "enter an exact number".
  const [picked, setPicked] = useState<Values>(NOTHING);
  const [typed, setTyped] = useState<Values>(NOTHING);
  const [showErrors, setShowErrors] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const heightBefore = useRef(0);

  const format = useMemo(() => formatters(t), [t]);
  const { plain, money, rough } = format;
  const options = useMemo(() => buildOptions(lang, t, plain, (s) => t.money(s).replace(/ /g, "\u00a0")), [lang, t, plain]);

  const answer = (k: FieldKey): Option | null => {
    if (picked[k] !== EXACT) return options[k][Number(picked[k] || -1)] ?? null;
    const n = parseNumber(typed[k]);
    // Zero cannot be calculated with, so it counts as an empty field.
    if (!n) return null;
    const v = k === "order" ? n : Math.max(1, Math.round(n));
    return { v, lo: v, hi: v, label: k === "order" ? money(v) : plain(v) };
  };
  const a = Object.fromEntries(FIELD_KEYS.map((k) => [k, answer(k)])) as Answers;
  const profit = a.order && a.keep ? a.order.v * a.keep.v : null;

  const findErrors = (at: number): Errors => {
    const e: Errors = {};
    (STEPS[at] ?? []).forEach((k) => {
      if (!a[k]) e[k] = picked[k] === EXACT ? t.errors.required : t.errors.pick;
    });
    return e;
  };
  const errors = showErrors ? findErrors(step) : {};

  const go = (to: number) => {
    heightBefore.current = bodyRef.current?.offsetHeight ?? 0;
    moved.current = true;
    setShowErrors(false);
    setStep(to);
  };

  // The frame does not jump to the height of the next step, it moves there.
  useLayoutEffect(() => {
    const el = bodyRef.current;
    const from = heightBefore.current;
    heightBefore.current = 0;
    if (!el || !from || from === el.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = el.offsetHeight;
    el.style.height = `${from}px`;
    el.style.overflow = "hidden";
    void el.offsetHeight;
    el.style.transition = "height 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)";
    el.style.height = `${to}px`;
    const done = () => {
      el.style.height = "";
      el.style.overflow = "";
      el.style.transition = "";
    };
    const timer = window.setTimeout(done, 480);
    return () => {
      window.clearTimeout(timer);
      done();
    };
  }, [step]);

  // After a step change the next heading gets the focus, and the box comes back
  // into view when its top has been scrolled away.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    headingRef.current?.focus({ preventScroll: true });
    const box = boxRef.current;
    if (box && (box.getBoundingClientRect().top < 0 || window.innerWidth < 1024)) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    }
    if (step === RESULT) trackEvent("roi_calculator_result");
  }, [step]);

  // The list and the number field replace each other, so the focus follows.
  const swapped = useRef<FieldKey | null>(null);
  const swap = (k: FieldKey, to: string) => {
    swapped.current = k;
    setPicked((v) => ({ ...v, [k]: to }));
  };
  useEffect(() => {
    if (swapped.current) document.getElementById(`roi-${swapped.current}`)?.focus();
    swapped.current = null;
  }, [picked]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const first = Object.keys(findErrors(step))[0];
    if (first) {
      setShowErrors(true);
      document.getElementById(`roi-${first}`)?.focus();
      return;
    }
    go(step + 1);
  };

  // The question on the left, its control on the right; an error takes the place
  // of the hint, so nothing in the form moves.
  const field = (k: FieldKey) => {
    const isExact = picked[k] === EXACT;
    const describedBy = `roi-${k}-hint roi-${k}-error`;
    return (
      <div className={styles.field} key={k}>
        <div className={styles.text}>
          <label
            id={`roi-${k}-label`}
            htmlFor={`roi-${k}`}
            // A label presses the button it belongs to, so the whole question
            // would open the list. Only the field itself reacts (owner, 25.12.2026).
            onClick={(e) => !isExact && e.preventDefault()}
          >
            {t.fields[k].label}
          </label>
          <div className={styles.note}>
            <p className={`${styles.hint} ${errors[k] ? styles.covered : ""}`} id={`roi-${k}-hint`}>{t.fields[k].hint}</p>
            <p className={styles.error} id={`roi-${k}-error`} role="alert">{errors[k]}</p>
          </div>
        </div>
        <div className={styles.input}>
          {isExact ? (
            <>
              <input
                id={`roi-${k}`}
                aria-invalid={errors[k] ? true : undefined}
                aria-describedby={describedBy}
                inputMode={k === "order" ? "decimal" : "numeric"}
                autoComplete="off"
                maxLength={14}
                value={typed[k]}
                onChange={(e) => setTyped((v) => ({ ...v, [k]: e.target.value }))}
              />
              <button type="button" className={styles.toList} onClick={() => swap(k, "")}>
                {k === "order" && <span aria-hidden="true">{t.currency}</span>}
                {t.list}
              </button>
            </>
          ) : (
            <SelectField
              id={`roi-${k}`}
              labelId={`roi-${k}-label`}
              describedBy={describedBy}
              invalid={Boolean(errors[k])}
              placeholder={t.choose}
              value={picked[k]}
              options={[
                ...options[k].map((o, i) => ({ value: String(i), label: o.label })),
                ...(EXACT_FIELDS.includes(k) ? [{ value: EXACT, label: t.exact, special: true }] : []),
              ]}
              onChange={(v) => (v === EXACT ? swap(k, EXACT) : setPicked((all) => ({ ...all, [k]: v })))}
            />
          )}
        </div>
      </div>
    );
  };

  const soFar: Record<RowKey, string | null> = {
    now: a.enquiries?.label ?? null,
    conv: a.buy?.label ?? null,
    order: a.order?.label ?? null,
    p: profit === null ? null : `≈ ${rough(profit)}`,
    y: profit !== null && a.perYear ? `≈ ${rough(profit * a.perYear.v)}` : null,
    cap: a.cap?.label ?? null,
  };

  return (
    <div className={styles.box} ref={boxRef}>
      <div className={styles.head}>
        <h2 className={styles.boxTitle}>{t.box}</h2>
        <ol className={styles.steps}>
          {t.steps.map((name, i) => (
            <li
              key={name}
              className={i < step ? styles.done : i === step ? styles.current : undefined}
              aria-current={i === step ? "step" : undefined}
            >
              {name}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.body} ref={bodyRef}>
        {step === RESULT && profit ? (
          <RoiResult
            t={t}
            a={a}
            business={{ profit, perYear: a.perYear?.v ?? 1, rivals: RIVALS[a.rivals?.v ?? 3], position: POSITIONS[a.position?.v ?? 3] }}
            format={format}
            headingRef={headingRef}
            onEdit={() => go(0)}
            onCta={(summary) => {
              trackEvent("roi_calculator_cta");
              // Everything the visitor answered, in the words of the questions. It is
              // sent with the enquiry whatever they write in the message field.
              const answers = [t.message.head, summary, ...FIELD_KEYS.map((k) => `${t.fields[k].label} ${a[k]?.label ?? "-"}`)];
              openModal(t.message.request, answers.join("\n"), t.message.note);
            }}
          />
        ) : (
          <form className={styles.step} onSubmit={submit} noValidate>
            <div key={step} className={styles.enter}>
              <h3 className={styles.stepTitle} ref={headingRef} tabIndex={-1}>{t.stepTitles[step]}</h3>
              <p className={styles.stepLead}>{t.stepLeads[step]}</p>
              <div className={styles.questions}>{(STEPS[step] ?? []).map(field)}</div>
              <div className={styles.nav}>
                {step > 0 && (
                  <button type="button" className={`${styles.button} ${styles.quiet}`} onClick={() => go(step - 1)}>
                    {t.prev}
                  </button>
                )}
                <button type="submit" className={`${styles.button} ${styles.primary}`}>
                  {t.next[step]}
                  <Arrow />
                </button>
              </div>
            </div>

            <aside className={styles.side} aria-label={t.side}>
              <p className={styles.sideTitle}>{t.side}</p>
              <p className={styles.sideLead}>{t.sideLead}</p>
              <ul>
                {ROW_KEYS.map((k) => (
                  <li key={k} className={soFar[k] === null ? styles.empty : undefined}>
                    <span>
                      {t.rows[k].label}
                      <small>{t.rows[k].hint}</small>
                    </span>
                    <b key={soFar[k] ?? ""}>{soFar[k] ?? "–"}</b>
                  </li>
                ))}
              </ul>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}

function formatters(t: RoiCopy) {
  const plain = (v: number, digits = 0) =>
    new Intl.NumberFormat(t.locale, {
      maximumFractionDigits: digits,
      // 3500 zł and 2000 € read better without a gap; English keeps €2,400.
      useGrouping: Math.abs(v) >= 10000 || t.locale === "en-GB",
    }).format(v);
  const money = (v: number) => t.money(plain(Math.round(v))).replace(/ /g, "\u00a0");
  // Results come from rough answers, so they are shown to two significant
  // digits; above 10 000 in steps of a half.
  const rough = (v: number) => {
    const size = Math.abs(v) || 1;
    const unit = 10 ** Math.max(0, Math.floor(Math.log10(size)) - 1) / (size >= 10000 ? 2 : 1);
    return money(Math.round(v / unit) * unit);
  };
  const signed = (v: number) => `${v < 0 ? "−" : "+"}${rough(Math.abs(v))}`;
  return { plain, money, rough, signed };
}

type ResultProps = {
  t: RoiCopy;
  a: Answers;
  business: Business;
  format: ReturnType<typeof formatters>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onEdit: () => void;
  onCta: (summary: string) => void;
};

function RoiResult({ t, a, business, format, headingRef, onEdit, onCta }: ResultProps) {
  const { plain, money, rough, signed } = format;
  const { seo: fee, support } = t.prices;
  const cost = { seo: fee, support };

  // The scale of new customers starts where SEO already pays for itself and
  // opens on the number the visitor said they can serve.
  const min = useMemo(() => minCustomers(business, cost), [business.profit, business.perYear, business.rivals, business.position, fee, support]); // eslint-disable-line react-hooks/exhaustive-deps
  const known = (o: Option | null) => (o && !o.unknown ? o : null);
  const cap = known(a.cap);
  const places = cap ? (cap.hi === Infinity ? 30 : cap.hi) : 0;
  const max = Math.max(min + 5, min * 3, places);
  const [chosen, setChosen] = useState<number | null>(null);
  // At the very start of the scale the payback is the slowest by construction, so
  // it opens at one and a half of the minimum when the visitor named fewer places.
  const start = Math.max(Math.round(cap?.v ?? 0), Math.ceil(min * 1.5));
  const customers = Math.min(max, Math.max(min, chosen ?? start));

  const plan = payback(customers, business, cost);
  const shown = plan.month <= 10 ? 12 : plan.month <= 20 ? 24 : 36;
  const perYear = business.profit * Math.max(1, business.perYear);
  const steady = customers * perYear;
  // New customers a month whose profit covers the fee; never more than the scale shows.
  const paid = Math.min(customers, payers(business, fee));
  const buy = known(a.buy);
  const enquiries = buy ? Math.ceil(customers / buy.v - 1e-9) : null;
  const pace = paceMonths(rampFor(business.rivals, business.position));
  const waiting = 6 * (steady - fee);
  const reasons = [t.changes.position[a.position?.v ?? 3], t.changes.source[a.source?.v ?? 6], t.changes.gpt[a.gpt?.v ?? 2]];

  return (
    <div className={styles.result}>
      <h2 className={`${styles.resultTitle} ${styles.full}`} ref={headingRef} tabIndex={-1}>{t.resultTitle}</h2>

      <div className={styles.verdict}>
        <h3 className={styles.answer}>
          {t.answer.before(paid)}{" "}
          <span>
            <b>{plain(paid)}</b> {t.answer.after(paid)}
          </span>
        </h3>
        <p className={styles.profit} aria-live="polite">{t.profit(customers, customers - paid, signed(steady - fee))}</p>

        <div className={styles.slider}>
          <label htmlFor="roi-customers">
            {t.slider.label}
            <b>{t.slider.value(customers)}</b>
          </label>
          <input
            id="roi-customers"
            type="range"
            min={min}
            max={max}
            step={1}
            value={customers}
            onChange={(e) => setChosen(Number(e.target.value))}
            aria-valuetext={t.slider.value(customers)}
            style={{ "--fill": `${((customers - min) / (max - min)) * 100}%` } as React.CSSProperties}
          />
          <p>
            <span>{plain(min)}</span>
            <span>{plain(max)}</span>
          </p>
        </div>

        <p className={styles.condition}>{t.condition(customers, enquiries, inline(known(a.enquiries)))}</p>

        <ol className={styles.timeline}>
          <li>
            <b>{t.timeline.month(1)}</b>
            <span>{business.position === "nosite" ? t.timeline.site : t.timeline.fixes}</span>
          </li>
          <li>
            <b>{t.timeline.month(pace.first)}</b>
            <span>{t.timeline.first}</span>
          </li>
          <li>
            <b key={plan.month}>{t.timeline.month(plan.month)}</b>
            <span>{t.timeline.back(rough(plan.low))}</span>
          </li>
          <li>
            <b>{plan.month > WORK_MONTHS ? t.timeline.later : t.timeline.year2}</b>
            <span>{t.timeline.after(signed(steady - support), money(support), money(fee))}</span>
          </li>
        </ol>

        <h4>{t.service.title}</h4>
        <p>{t.service.text}</p>
        {business.position === "nosite" && <p>{t.service.site}</p>}
        <button
          type="button"
          className={`${styles.button} ${styles.verdictButton}`}
          onClick={() => onCta(t.message.payback(plan.month, customers))}
          onMouseEnter={loadModalDialog}
          onFocus={loadModalDialog}
          onTouchStart={loadModalDialog}
        >
          {t.service.cta}
          <Arrow />
        </button>
      </div>

      <div className={`${styles.panel} ${styles.need}`}>
        <h3>{t.needTitle(rough(steady))}</h3>
        <p>{t.needText(customers, paid, money(fee))}</p>
        <h4>{t.changesTitle}</h4>
        <ul>
          {reasons.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        {waiting > 0 && (
          <p className={styles.wait}>
            <b>{t.waitTitle}</b> {t.wait(rough(waiting))}
          </p>
        )}
      </div>

      <div className={`${styles.panel} ${styles.full}`}>
        <h3>{t.chartTitle}</h3>
        <Chart months={plan.line.slice(1, shown + 1)} back={plan.month} signed={signed} money={money} />
        <p className={styles.totals}>
          <span>
            {t.total(shown)} <b>{signed(plan.line[shown])}</b>
          </span>
          <span>
            {t.roi(shown)} <b>{plain(Math.round((plan.line[shown] / spent(cost, shown)) * 100))}%</b>
          </span>
          {shown < 36 && (
            <span>
              {t.total(36)} <b>{signed(plan.line[36])}</b>
            </span>
          )}
        </p>
      </div>

      <div className={`${styles.panel} ${styles.full}`}>
        <h3>{t.whyTitle}</h3>
        <p>
          {t.summary({
            profit: rough(business.profit),
            perYear: rough(perYear),
            fee: money(fee),
            support: money(support),
            first: pace.first,
            full: pace.full,
            rivals: business.rivals,
            shift: business.position === "second" || business.position === "nosite" ? business.position : null,
          })}
        </p>
      </div>

      <div className={`${styles.nav} ${styles.full}`}>
        <button type="button" className={`${styles.button} ${styles.quiet}`} onClick={onEdit}>{t.edit}</button>
      </div>
    </div>
  );
}

function Chart({ months, back, signed, money }: { months: number[]; back: number; signed: (v: number) => string; money: (v: number) => string }) {
  const max = Math.max(...months, 0);
  const min = Math.min(...months, 0);
  const span = max - min || 1;
  const zero = (max / span) * 100;
  const lowest = months.indexOf(min);
  const last = months.length - 1;
  // With 24 or 36 columns there is room for every third number only.
  const numbered = (i: number) => months.length <= 12 || (i + 1) % 3 === 0 || i + 1 === back;

  return (
    <>
      <div className={styles.chart} role="img" aria-label={months.map((v, i) => `${i + 1}: ${money(v)}`).join(", ")} style={{ "--columns": months.length } as React.CSSProperties}>
        {months.map((v, i) => {
          const height = Math.max((Math.abs(v) / span) * 100, 1.4);
          const top = v >= 0 ? zero - height : zero;
          return (
            <div key={i} className={`${styles.column} ${v >= 0 ? styles.up : ""}`}>
              <i style={{ top: `${top}%`, height: `${height}%`, animationDelay: `${i * 22}ms` }} />
              {(i === last || i === lowest) && (
                <span style={{ top: v >= 0 ? `calc(${top}% - 34px)` : `calc(${top + height}% - 40px)` }}>{signed(v)}</span>
              )}
            </div>
          );
        })}
      </div>
      <div className={styles.months} aria-hidden="true" style={{ "--columns": months.length } as React.CSSProperties}>
        {months.map((_, i) => (
          <b key={i} className={i + 1 === back ? styles.hit : undefined}>{numbered(i) ? i + 1 : ""}</b>
        ))}
      </div>
    </>
  );
}
