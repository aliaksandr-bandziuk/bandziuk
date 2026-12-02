import React from "react";
import { getGoogleRating } from "@/sanity/sanity.utils";
import styles from "./GoogleRating.module.scss";

type Props = {
  lang: string;
  /** "footer": left-aligned, small; "center": under a centred heading. */
  variant?: "footer" | "center";
};

const LOCALE: Record<string, string> = { en: "en-GB", pl: "pl-PL", ru: "ru-RU" };

// "4 reviews on Google", "4 opinie w Google", "4 отзыва в Google".
const WORDS: Record<string, { forms: Partial<Record<Intl.LDMLPluralRule, string>>; on: string; label: string }> = {
  en: { forms: { one: "review", other: "reviews" }, on: "on Google", label: "Rated {r} out of 5 on Google, {c}" },
  pl: { forms: { one: "opinia", few: "opinie", many: "opinii", other: "opinii" }, on: "w Google", label: "Ocena {r} na 5 w Google, {c}" },
  ru: { forms: { one: "отзыв", few: "отзыва", many: "отзывов", other: "отзывов" }, on: "в Google", label: "Оценка {r} из 5 в Google, {c}" },
};

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";

/**
 * The Google Business Profile rating as a link to the reviews: the G mark,
 * five stars filled to the rating, the figure and the number of reviews.
 * The figures come from Site Defaults in Sanity (one place for all
 * languages). Visible text only: no AggregateRating markup, since Google
 * does not show stars for reviews a business publishes about itself.
 */
export default async function GoogleRating({ lang, variant = "footer" }: Props) {
  const data = await getGoogleRating().catch(() => null);
  if (!data?.rating || !data.count || !data.url) return null;

  const locale = LOCALE[lang] ?? LOCALE.en;
  const w = WORDS[lang] ?? WORDS.en;
  const plural = new Intl.PluralRules(locale).select(data.count);
  const word = w.forms[plural] ?? w.forms.other;
  const rating = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(data.rating);
  const reviews = `${data.count} ${word}`;
  const fill = Math.max(0, Math.min(100, (data.rating / 5) * 100));

  return (
    <a
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.rating} ${variant === "center" ? styles.center : ""}`}
      aria-label={w.label.replace("{r}", rating).replace("{c}", reviews)}
    >
      <svg className={styles.g} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
        <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
      </svg>
      <span className={styles.figure} aria-hidden="true">
        {rating}
      </span>
      <span className={styles.stars} aria-hidden="true">
        <span className={styles.starsBase}>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 24 24">
              <path d={STAR} />
            </svg>
          ))}
        </span>
        <span className={styles.starsFill} style={{ width: `${fill}%` }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 24 24">
              <path d={STAR} />
            </svg>
          ))}
        </span>
      </span>
      <span className={styles.count} aria-hidden="true">
        {reviews} {w.on}
      </span>
    </a>
  );
}
