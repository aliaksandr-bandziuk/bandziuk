import React from "react";
import frame from "./PageSnippet.module.scss";
import styles from "./LandingSnippet.module.scss";

// Fragments drawn from the page's own example business (2026-11-30): unlike
// the service-page snippets, the words live in the snippet itself in Sanity,
// one set per landing, because every trade has its own business, menu and form.
//   profileCard — the business's card on Google Maps: photos, category,
//                 status, buttons, and up to three sections from the chapter
//   bookingForm — the site's request form on a phone + the request it sends

type Section = {
  label?: string;
  type?: "list" | "chips" | "post" | "review";
  items?: string[];
  text?: string;
  note?: string;
  author?: string;
  reply?: string;
};

type Field = {
  label?: string;
  type?: "select" | "choice" | "photo" | "text";
  value?: string;
  options?: string[];
  optional?: boolean;
};

export type LandingSnippetData = {
  kind?: string;
  frameTitle?: string;
  tone?: string;
  brand?: string;
  domain?: string;
  photoLabels?: string[];
  categories?: string[];
  status?: string;
  actions?: string[];
  sections?: Section[];
  formTitle?: string;
  fields?: Field[];
  button?: string;
  messageTitle?: string;
};

const UI: Record<string, { example: string; reply: string; attached: string; optional: string; via: string; open: string[] }> = {
  en: { example: "example", reply: "Owner’s reply", attached: "Photo attached", optional: "optional", via: "form on the site", open: ["open"] },
  pl: { example: "przykład", reply: "Odpowiedź właściciela", attached: "Zdjęcie dodane", optional: "opcjonalnie", via: "formularz na stronie", open: ["otwarte", "czynne"] },
  ru: { example: "пример", reply: "Ответ владельца", attached: "Фото прикреплено", optional: "необязательно", via: "форма на сайте", open: ["открыто", "круглосуточно"] },
};

const TONES = ["warm", "rose", "navy", "teal", "steel", "green", "sand"];

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const Stars = () => <b className={styles.stars}>★★★★★</b>;

export default function LandingSnippet({ data, lang }: { data: LandingSnippetData; lang: string }) {
  const ui = UI[lang] || UI.en;
  const tone = TONES.includes(data.tone || "") ? data.tone : "warm";
  if (!data.brand) return null;

  const body =
    data.kind === "bookingForm" ? <Booking data={data} ui={ui} /> : data.kind === "profileCard" ? <Profile data={data} ui={ui} /> : null;
  if (!body) return null;

  return (
    <figure className={frame.snip} data-ui>
      <div className={frame.head}>
        <span className={frame.title}>{data.frameTitle}</span>
        <span className={frame.tag}>{ui.example}</span>
      </div>
      <div className={styles.body} data-tone={tone} aria-hidden="true">
        {body}
      </div>
    </figure>
  );
}

function Profile({ data, ui }: { data: LandingSnippetData; ui: (typeof UI)["en"] }) {
  const labels = data.photoLabels || [];
  const [first, ...rest] = (data.status || "").split(" · ");
  const lower = first.trim().toLowerCase();
  // "Open", "Open 24 hours", "Открыто круглосуточно" are green; "Opens 8 a.m." is not.
  const isOpen = ui.open.some((w) => lower === w || lower.startsWith(`${w} `));
  const sections = (data.sections || []).slice(0, 3);

  return (
    <div className={styles.gp}>
      <div className={styles.gpMain}>
        <div className={styles.gpPhotos}>
          {[0, 1, 2].map((i) => (
            <i key={i}>{labels[i] && <small>{labels[i]}</small>}</i>
          ))}
        </div>
        <div className={styles.gpName}>{data.brand}</div>
        <div className={styles.gpStars}>
          <Stars />
        </div>
        {!!data.categories?.length && (
          <div className={styles.gpCats}>
            {data.categories.slice(0, 3).map((c, i) => (
              <span key={c} className={i === 0 ? styles.gpCatMain : undefined}>
                {c}
              </span>
            ))}
          </div>
        )}
        {data.status && (
          <div className={styles.gpStatus}>
            <span className={isOpen ? styles.gpOpen : undefined}>{first}</span>
            {rest.length > 0 && ` · ${rest.join(" · ")}`}
          </div>
        )}
        {!!data.actions?.length && (
          <div className={styles.gpActs}>
            {data.actions.slice(0, 3).map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        )}
      </div>

      {sections.length > 0 && (
        <div className={styles.gpSide}>
          {sections.map((s, i) => (
            <div key={i}>
              {s.label && <div className={styles.gpLabel}>{s.label}</div>}
              {s.type === "chips" ? (
                <div className={styles.gpChips}>
                  {(s.items || []).slice(0, 6).map((it) => (
                    <span key={it}>
                      <Check />
                      {it}
                    </span>
                  ))}
                </div>
              ) : s.type === "post" ? (
                <div className={styles.gpPost}>
                  <i />
                  <div>
                    <b>{s.text}</b>
                    {s.note && <small>{s.note}</small>}
                  </div>
                </div>
              ) : s.type === "review" ? (
                <div className={styles.gpReview}>
                  <div className={styles.gpWho}>
                    <i />
                    {s.author}
                    <Stars />
                  </div>
                  {s.text}
                  {s.reply && (
                    <div className={styles.gpReply}>
                      <strong>{ui.reply}</strong>
                      {s.reply}
                    </div>
                  )}
                </div>
              ) : (
                <div className={styles.gpList}>
                  {(s.items || []).slice(0, 4).map((it) => (
                    <div key={it}>
                      <i />
                      {it}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Booking({ data, ui }: { data: LandingSnippetData; ui: (typeof UI)["en"] }) {
  const fields = (data.fields || []).slice(0, 6);
  const rows = fields.filter((f) => f.label && (f.type === "photo" || f.value));

  return (
    <div className={styles.bk}>
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.bar}>
            <span>9:41</span>
            <span>5G</span>
          </div>
          <div className={styles.top}>
            <i />
            {data.brand}
          </div>
          <div className={styles.form}>
            {data.formTitle && <h5>{data.formTitle}</h5>}
            {fields.map((f, i) => (
              <div key={i}>
                <div className={styles.label}>
                  {f.label}
                  {f.optional && <em>{ui.optional}</em>}
                </div>
                {f.type === "choice" ? (
                  <div className={styles.chips}>
                    {(f.options || []).slice(0, 6).map((o) => (
                      <span key={o} className={o === f.value ? styles.on : undefined}>
                        {o}
                      </span>
                    ))}
                  </div>
                ) : f.type === "photo" ? (
                  <div className={styles.upload}>
                    <i />
                    <div>
                      <b>{f.value || f.label}</b>
                      <small>{ui.attached}</small>
                    </div>
                    <span>✓</span>
                  </div>
                ) : (
                  <div className={f.value ? styles.input : `${styles.input} ${styles.empty}`}>
                    {f.value || " "}
                    {f.type === "select" && <span>▾</span>}
                  </div>
                )}
              </div>
            ))}
            {data.button && <div className={styles.send}>{data.button}</div>}
          </div>
        </div>
      </div>

      {data.messageTitle && rows.length > 0 && (
        <div className={styles.msg}>
          <div className={styles.msgHead}>
            <i />
            <div>
              <b>{data.messageTitle}</b>
              <small>
                {data.domain ? `${data.domain} · ` : ""}
                {ui.via}
              </small>
            </div>
          </div>
          <dl>
            {rows.map((f, i) => (
              <React.Fragment key={i}>
                <dt>{f.label}</dt>
                <dd className={f.type === "photo" ? styles.att : undefined}>
                  {f.type === "photo" && <i />}
                  {f.type === "photo" ? ui.attached : f.value}
                </dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
