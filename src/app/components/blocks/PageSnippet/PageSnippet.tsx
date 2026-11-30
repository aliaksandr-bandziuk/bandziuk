import React from "react";
import styles from "./PageSnippet.module.scss";
import GrowOnView from "./GrowOnView";
import LandingSnippet, { type LandingSnippetData } from "./LandingSnippet";
import { Brand } from "./brands";
import { SNIPPET_TEXTS, type SnippetKind, type DockIcon, type PayLogo } from "./texts";
import { SEO_TEXTS, TRAFFIC_PATH, type SeoKind } from "./texts-seo";
import { GEO_TEXTS, type GeoKind, type AssistantIcon } from "./texts-geo";
import { DEV_TEXTS, WF_BEFORE, WF_AFTER, SITE, type DevKind, type WfRow, type WfType } from "./texts-dev";

type Props = { kind: SnippetKind | SeoKind | GeoKind | DevKind | string; lang: string; data?: LandingSnippetData };

// A fragment of the work itself, placed inside a chapter of a long service
// text (contentBlock → pageSnippet, 2026-11). Mockups: cro-proto/text2.html
// and text3.html. Rules they follow: only facts the page text already states,
// no invented figures, real brand icons, motion only on the funnel bars.
// The words are per language in texts.ts; a language without them renders
// nothing rather than Polish on an English page.
const PageSnippet = ({ kind, lang, data }: Props) => {
  // Landing fragments carry their own words (one example business per page).
  if (kind === "profileCard" || kind === "bookingForm") return <LandingSnippet data={{ ...data, kind }} lang={lang} />;

  const t = SNIPPET_TEXTS[lang];
  const seo = SEO_TEXTS[lang];
  const geo = GEO_TEXTS[lang];
  const dev = DEV_TEXTS[lang];
  if (!t || !seo || !geo || !dev) return null;

  switch (kind) {
    case "funnel": {
      const f = t.funnel;
      return (
        <Frame title={f.title}>
          <div className={styles.body}>
            <GrowOnView className={styles.funnel} pendingClass={styles.growPending} shownClass={styles.growShown}>
              {f.rows.map((row, i) => (
                <React.Fragment key={row.label}>
                  {i === f.dropAfter + 1 && <p className={styles.drop}>{f.drop}</p>}
                  <div className={styles.frow} style={{ "--i": i } as React.CSSProperties}>
                    <span className={styles.frowLabel}>{row.label}</span>
                    <span className={styles.frowTrack}>
                      <span className={styles.frowBar} style={{ width: `${row.width}%` }} />
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </GrowOnView>
          </div>
        </Frame>
      );
    }

    case "auditReport": {
      const a = t.auditReport;
      return (
        <Frame title={a.title} tag={a.tag}>
          <div className={styles.audit}>
            <div className={`${styles.arow} ${styles.arowHead}`}>
              {a.head.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            {a.rows.map((row, i) => (
              <div key={row.problem} className={styles.arow}>
                <div>
                  <b>{row.problem}</b>
                  {row.first && <em className={styles.first}>{a.first}</em>}
                  {i === a.shotRow && (
                    <div className={styles.miniShot}>
                      <span className={styles.miniField}>{a.shot.field1}</span>
                      <span className={`${styles.miniField} ${styles.miniFieldErr}`}>{a.shot.field2}</span>
                      <span className={styles.miniMsg}>{a.shot.message}</span>
                      <span className={styles.miniBtn} />
                    </div>
                  )}
                </div>
                <span className={styles.why}>{row.why}</span>
                <span className={row.effort === a.efforts[1] ? `${styles.effort} ${styles.effortMid}` : styles.effort}>
                  {row.effort}
                </span>
              </div>
            ))}
          </div>
        </Frame>
      );
    }

    case "codeDiff": {
      const c = t.codeDiff;
      return (
        <Frame title={c.title} tag={c.file} tagCode>
          <div className={styles.diff} role="img" aria-label={c.title}>
            {c.lines.map(([kindOfLine, code], i) => (
              <div
                key={i}
                className={
                  kindOfLine === "-" ? `${styles.dline} ${styles.dlineDel}` : kindOfLine === "+" ? `${styles.dline} ${styles.dlineAdd}` : styles.dline
                }
              >
                <i aria-hidden="true">{kindOfLine === "-" ? "−" : kindOfLine === "+" ? "+" : " "}</i>
                {code}
              </div>
            ))}
          </div>
        </Frame>
      );
    }

    case "localPhone": {
      const l = t.localPhone;
      return (
        <Frame title={l.title}>
          <div className={styles.duo} aria-hidden="true">
            <div className={styles.ph}>
              <div className={styles.phBar}>
                <span>9:41</span>
                <span>5G</span>
              </div>
              <div className={styles.phBrand}>
                <i />
                {l.brand}
              </div>
              <div className={styles.phImg}>
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className={styles.phTitle}>{l.heading}</div>
              <div className={styles.phText}>{l.text}</div>
              <div className={styles.phRow}>
                <span>{l.hoursLabel}</span>
                <span>{l.hours}</span>
              </div>
              <div className={styles.phDock}>
                {l.dock.map((d, i) => (
                  <span key={d.label} className={i === 0 ? styles.phCall : undefined}>
                    <DockGlyph icon={d.icon} />
                    {d.label}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.duoRight}>
              <p className={styles.duoCap}>{l.caption}</p>
              <div className={styles.wa}>
                <div className={styles.waTop}>
                  <span className={styles.waAvatar}>{l.brand.charAt(0)}</span>
                  <div>
                    {l.brand}
                    <small>{l.account}</small>
                  </div>
                </div>
                <div className={styles.waChat}>
                  <span className={styles.waNote}>{l.ready}</span>
                </div>
                <div className={styles.waInput}>
                  <div className={styles.waField}>{l.message}</div>
                  <span className={styles.waSend}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                      <path d="M2 21 23 12 2 3v7l15 2-15 2z" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Frame>
      );
    }

    case "checkout": {
      const k = t.checkout;
      return (
        <Frame title={k.title}>
          <div className={styles.co} aria-hidden="true">
            <div className={styles.coCol}>
              <p className={styles.coHead}>{k.delivery}</p>
              {k.deliveries.map((d, i) => (
                <div key={d.label} className={i === 0 ? `${styles.opt} ${styles.optOn}` : styles.opt}>
                  <i />
                  <div>
                    {d.label}
                    {d.note && <small>{d.note}</small>}
                  </div>
                  {d.map ? <span className={styles.optMap}>{d.map}</span> : <span />}
                </div>
              ))}
              <div className={styles.invoice}>
                <div className={styles.invoiceRow}>
                  {k.invoice}
                  <span className={styles.switch} />
                </div>
                <span className={styles.invoiceField}>{k.invoiceField}</span>
              </div>
            </div>
            <div className={styles.coCol}>
              <p className={styles.coHead}>{k.payment}</p>
              {k.payments.map((p, i) => (
                <div key={p.label} className={i === 0 ? `${styles.opt} ${styles.optOn}` : styles.opt}>
                  <i />
                  <div>
                    {p.label}
                    {p.note && <small>{p.note}</small>}
                  </div>
                  <span className={styles.logos}>
                    {(p.logos ?? []).map((logo) => (
                      <PayMark key={logo} logo={logo} />
                    ))}
                  </span>
                </div>
              ))}
              <span className={styles.coButton}>{k.button}</span>
              <span className={styles.coNote}>{k.noAccount}</span>
            </div>
          </div>
        </Frame>
      );
    }

    case "formBeforeAfter": {
      const b = t.formBeforeAfter;
      return (
        <Frame title={b.title} tag={b.tag}>
          <div className={styles.forms} aria-hidden="true">
            <div className={`${styles.fcol} ${styles.fcolBefore}`}>
              <p className={styles.fcolHead}>
                {b.before}
                <b>{b.beforeCount}</b>
              </p>
              {b.beforeFields.map((f, i) => (
                <span key={f} className={i === b.beforeFields.length - 1 ? `${styles.field} ${styles.fieldTall}` : styles.field}>
                  {f}
                </span>
              ))}
              {b.consents.map((c, i) => (
                <span key={c} className={i < 2 ? `${styles.consent} ${styles.consentReq}` : styles.consent}>
                  <i />
                  {c}
                </span>
              ))}
              <span className={styles.legal}>{b.longClause}</span>
              <span className={`${styles.send} ${styles.sendBefore}`}>{b.sendBefore}</span>
            </div>
            <div className={`${styles.fcol} ${styles.fcolAfter}`}>
              <p className={styles.fcolHead}>
                {b.after}
                <b>{b.afterCount}</b>
              </p>
              {b.afterFields.map((f, i) => (
                <span key={f} className={i === b.afterFields.length - 1 ? `${styles.field} ${styles.fieldTall}` : styles.field}>
                  {f}
                </span>
              ))}
              <span className={`${styles.legal} ${styles.legalShort}`}>
                {b.shortClause} <u>{b.privacy}</u>.
              </span>
              <span className={`${styles.send} ${styles.sendAfter}`}>{b.sendAfter}</span>
            </div>
          </div>
        </Frame>
      );
    }

    case "ga4Events": {
      const g = t.ga4Events;
      return (
        <Frame title={g.title} icon={<Brand name="googleAnalytics" color="#E37400" size={18} />}>
          <div className={styles.body}>
            <div className={styles.events}>
              {g.events.map(([name, what]) => (
                <div key={name} className={styles.ev}>
                  <span className={styles.evName}>{name}</span>
                  <span className={styles.evWhat}>{what}</span>
                  <span className={styles.toggle} aria-label={g.keyEvent} />
                </div>
              ))}
            </div>
            {g.consentMode && (
              <div className={styles.consentMode}>
                <span>{g.consentMode}</span>
                <b>{g.on}</b>
              </div>
            )}
          </div>
        </Frame>
      );
    }

    // ── SEO cluster (2026-11-28) ──
    case "queryMap": {
      const q = seo.queryMap;
      return (
        <Frame title={q.title} tag={q.tag}>
          <div className={styles.table}>
            <div className={`${styles.qrow} ${styles.thead}`}>
              {q.head.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            {q.rows.map((row) => (
              <div key={row.page} className={styles.qrow}>
                <div className={styles.queries}>
                  {row.queries.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <span className={`${styles.intent} ${row.tone === "buy" ? styles.intentBuy : row.tone === "local" ? styles.intentLocal : ""}`}>
                  {row.intent}
                </span>
                <span className={styles.qpage}>
                  {row.page}
                  {row.note && <small>{row.note}</small>}
                </span>
              </div>
            ))}
          </div>
        </Frame>
      );
    }

    case "serpPreview": {
      const sp = seo.serpPreview;
      const result = (title: string, desc: string, before: boolean) => (
        <div className={before ? `${styles.serp} ${styles.serpBefore}` : styles.serp}>
          <div className={styles.serpSite}>
            <span className={styles.serpFav}>{sp.site.charAt(0)}</span>
            <div>
              <div className={styles.serpName}>{sp.site}</div>
              <div className={styles.serpUrl}>{sp.url}</div>
            </div>
          </div>
          <div className={styles.serpTitle}>{title}</div>
          <div className={styles.serpDesc}>{desc}</div>
        </div>
      );
      return (
        <Frame title={sp.title}>
          <div className={styles.serps} aria-hidden="true">
            <div>
              <p className={styles.serpLabel}>{sp.before}</p>
              {result(sp.beforeTitle, sp.beforeDesc, true)}
            </div>
            <div>
              <p className={`${styles.serpLabel} ${styles.serpLabelAfter}`}>{sp.after}</p>
              {result(sp.afterTitle, sp.afterDesc, false)}
            </div>
          </div>
        </Frame>
      );
    }

    case "gscIndexing": {
      const g = seo.gscIndexing;
      return (
        <Frame title={g.title} tag={g.tag}>
          <div className={styles.gscLegend}>
            <span>
              <i />
              {g.legend[0]}
            </span>
            <span>
              <i className={styles.gscOk} />
              {g.legend[1]}
            </span>
          </div>
          <div className={styles.table}>
            <div className={`${styles.grow} ${styles.thead}`}>
              {g.head.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            {g.rows.map((row) => (
              <div key={row.reason} className={styles.grow}>
                <span>{row.reason}</span>
                <span className={styles.gsrc}>{row.source}</span>
                <span className={styles.gfix}>{row.rule}</span>
              </div>
            ))}
          </div>
        </Frame>
      );
    }

    case "trafficDrop": {
      const d = seo.trafficDrop;
      return (
        <Frame title={d.title} tag={d.tag}>
          <div className={styles.chart}>
            {/* Phones: the label as text above the chart, where it stays readable */}
            <p className={styles.markerHtml}>
              <b>{d.markerTitle}</b> {d.markerNote}
            </p>
            <svg viewBox="0 0 760 270" role="img" aria-label={`${d.title}. ${d.markerTitle}. ${d.markerNote}`}>
              <line x1="20" y1="240" x2="740" y2="240" className={styles.axis} />
              <line x1="20" y1="170" x2="740" y2="170" className={styles.grid} />
              <line x1="20" y1="100" x2="740" y2="100" className={styles.grid} />
              <path d={TRAFFIC_PATH} className={styles.line} />
              <line x1="520" y1="40" x2="520" y2="240" className={styles.marker} />
              <circle cx="520" cy="150" r="5" className={styles.markerDot} />
              <g className={styles.markerLabel}>
                <rect x="530" y="34" rx="7" width="210" height="46" className={styles.markerBox} />
                <text x="542" y="53" className={styles.markerTitle}>
                  {d.markerTitle}
                </text>
                <text x="542" y="70" className={styles.markerNote}>
                  {d.markerNote}
                </text>
              </g>
              {d.months.map((m, i) => (
                <text key={m} x={20 + i * 120} y="262" className={styles.month}>
                  {m}
                </text>
              ))}
            </svg>
            <div className={styles.chartLegend}>
              <span>
                <i />
                {d.legendLine}
              </span>
              <span>
                <i className={styles.chartLegendMark} />
                {d.legendMarker}
              </span>
            </div>
          </div>
        </Frame>
      );
    }

    case "mapsCard": {
      const m = seo.mapsCard;
      const pins = [
        { left: "22%", top: "26%" },
        { left: "55%", top: "44%" },
        { left: "34%", top: "70%" },
      ];
      return (
        <Frame title={m.title} tag={m.tag}>
          <div className={styles.maps} aria-hidden="true">
            <div className={styles.map}>
              {m.listings.map((l, i) => (
                <span key={l.name} className={l.you ? `${styles.pin} ${styles.pinYou}` : styles.pin} style={pins[i % pins.length]}>
                  <b>{String.fromCharCode(65 + i)}</b>
                </span>
              ))}
            </div>
            <div className={styles.listings}>
              {m.listings.map((l) => (
                <div key={l.name} className={l.you ? `${styles.biz} ${styles.bizYou}` : styles.biz}>
                  <h4>{l.name}</h4>
                  <span className={styles.bizMeta}>
                    <span className={styles.stars}>{"★".repeat(l.stars) + "☆".repeat(5 - l.stars)}</span> · {l.meta}
                  </span>
                  <span className={styles.bizMeta}>
                    <span className={l.open ? styles.bizOpen : undefined}>{l.status.split(" · ")[0]}</span>
                    {l.status.includes(" · ") && ` · ${l.status.split(" · ").slice(1).join(" · ")}`}
                  </span>
                  <div className={styles.bizActs}>
                    {l.actions.map((a) => (
                      <span key={a}>{a}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      );
    }

    // ── GEO / AI cluster (2026-11-29) ──
    case "sourcesBars": {
      const b = geo.sourcesBars;
      const max = Math.max(...b.rows.map((r) => r.value));
      return (
        <Frame title={b.title} tag={b.tag}>
          <GrowOnView className={styles.sbars} pendingClass={styles.growPending} shownClass={styles.growShown}>
            {b.rows.map((row, i) => (
              <div key={row.label} className={styles.sbar} style={{ "--i": i } as React.CSSProperties}>
                <span className={styles.sbarLabel}>
                  <AssistantGlyph icon={row.icon} />
                  {row.label}
                </span>
                <span className={styles.frowTrack}>
                  <span
                    className={row.highlight ? styles.frowBar : `${styles.frowBar} ${styles.sbarDim}`}
                    style={{ width: `${Math.max(4, (row.value / max) * 100)}%` }}
                  />
                </span>
                <span className={styles.sbarValue}>{row.shown}</span>
              </div>
            ))}
          </GrowOnView>
          <p className={styles.sbarNote}>
            {b.note[0]}
            <a href={b.href}>{b.note[1]}</a>
            {b.note[2]}
          </p>
        </Frame>
      );
    }

    case "aiAnswer": {
      const a = geo.aiAnswer;
      return (
        <Frame title={a.title} tag={a.tag}>
          <div className={styles.answer} aria-hidden="true">
            <div className={styles.askRow}>
              <span>{a.question}</span>
            </div>
            <div className={styles.reply}>
              <span className={styles.replyAvatar}>
                <Brand name="openai" color="#ffffff" size={16} />
              </span>
              <div>
                <p>
                  {a.intro} <mark>{a.quote}</mark>
                </p>
                <div className={styles.cites}>
                  {a.sources.map((src) => (
                    <span key={src.label} className={src.kind === "own" ? `${styles.cite} ${styles.citeOwn}` : styles.cite}>
                      {src.kind === "maps" ? (
                        <Brand name="googleMaps" color="#ffffff" size={14} />
                      ) : (
                        <i className={src.kind === "reviews" ? styles.citeReviews : undefined}>{src.kind === "own" ? "S" : "R"}</i>
                      )}
                      {src.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Frame>
      );
    }

    case "robotsFile": {
      const f = geo.robotsFile;
      const cls: Record<string, string | undefined> = {
        comment: styles.rfComment,
        agent: styles.rfAgent,
        allow: styles.rfAllow,
        deny: styles.rfDeny,
        sitemap: styles.rfAgent,
      };
      return (
        <Frame title={f.title} tag={f.file} tagCode>
          <div className={styles.rfile}>
            {f.lines.map(([kindOfLine, line], i) => (
              <div key={i} className={styles.rline}>
                <i aria-hidden="true">{i + 1}</i>
                <span className={cls[kindOfLine]}>{line}</span>
              </div>
            ))}
          </div>
        </Frame>
      );
    }

    case "modelMatrix": {
      const m = geo.modelMatrix;
      const mark = (v: "named" | "cited" | "none", k: number) =>
        v === "named" ? (
          <span key={k} className={`${styles.mk} ${styles.mkYes}`}>{m.named}</span>
        ) : v === "cited" ? (
          <span key={k} className={`${styles.mk} ${styles.mkSrc}`}>{m.cited}</span>
        ) : (
          <span key={k} className={`${styles.mk} ${styles.mkNo}`}>—</span>
        );
      return (
        <Frame title={m.title} tag={m.tag}>
          <div className={styles.table}>
            <div className={`${styles.mrow} ${styles.thead}`}>
              <span>{m.question}</span>
              {m.models.map((md) => (
                <span key={md.label} className={styles.mmodel}>
                  <AssistantGlyph icon={md.icon} />
                  {md.label}
                </span>
              ))}
            </div>
            {m.rows.map((row) => (
              <div key={row.q} className={styles.mrow}>
                <span>{row.q}</span>
                {row.marks.map((v, k) => (
                  <span key={k} className={styles.mcell}>
                    <span className={styles.mcellModel}>{m.models[k].label}</span>
                    {mark(v, k)}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className={styles.mlegend}>
            <span>
              <span className={`${styles.mk} ${styles.mkYes}`}>{m.named}</span> {m.legendNamed}
            </span>
            <span>
              <span className={`${styles.mk} ${styles.mkSrc}`}>{m.cited}</span> {m.legendCited}
            </span>
          </div>
        </Frame>
      );
    }

    case "entityFacts": {
      const e = geo.entityFacts;
      return (
        <Frame title={e.title} tag={e.tag}>
          <div className={styles.table}>
            <div className={`${styles.erow} ${styles.thead}`}>
              {e.head.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            {e.rows.map((row) => (
              <div key={row.fact} className={styles.erow}>
                <b>{row.fact}</b>
                <span>{row.site}</span>
                <span>{row.profile}</span>
                <span className={styles.ebad}>{row.directory}</span>
              </div>
            ))}
          </div>
          <p className={styles.efoot}>
            {e.footBefore} <b>{e.footFixed}</b> {e.footAfter}
          </p>
        </Frame>
      );
    }

    // ── Web development cluster (2026-11-29) ──
    case "lighthouseScores": {
      const l = dev.lighthouseScores;
      return (
        <Frame title={l.title} tag={l.tag}>
          <div className={styles.lh}>
            {l.scores.map((sc) => (
              <div key={sc.label} className={styles.lhItem}>
                <ScoreRing value={sc.value} />
                <span>{sc.label}</span>
              </div>
            ))}
          </div>
          <p className={styles.lhNote}>
            {l.note[0]}
            <a href={l.href}>{l.note[1]}</a>
            {l.note[2]}
          </p>
        </Frame>
      );
    }

    case "jsWaterfall": {
      const w = dev.jsWaterfall;
      const group = (label: [string, string], data: { rows: WfRow[]; usableAt: number }) => (
        <div className={styles.wfGroup}>
          <p className={styles.wfHead}>
            <span>{label[0]}</span>
            <b>{label[1]}</b>
          </p>
          {data.rows.map((row) => (
            <div key={row.file} className={styles.wfRow}>
              <span className={styles.wfFile}>{row.file}</span>
              <span className={styles.wfTrack}>
                <i className={styles[`wf_${row.type}`]} style={{ left: `${row.start}%`, width: `${row.width}%` }} />
              </span>
            </div>
          ))}
          <div className={styles.wfMarkRow}>
            <span />
            <span className={styles.wfTrack}>
              <em className={data.usableAt > 80 ? styles.wfMarkEnd : undefined} style={{ left: `${data.usableAt}%` }}>
                {w.usable}
              </em>
            </span>
          </div>
        </div>
      );
      return (
        <Frame title={w.title} tag={w.tag}>
          <div className={styles.wf} aria-hidden="true">
            {group(w.before, WF_BEFORE)}
            {group(w.after, WF_AFTER)}
            <div className={styles.wfLegend}>
              {(Object.keys(w.legend) as WfType[]).map((k) => (
                <span key={k}>
                  <i className={styles[`wf_${k}`]} />
                  {w.legend[k]}
                </span>
              ))}
            </div>
          </div>
        </Frame>
      );
    }

    case "langSwitch": {
      const g = dev.langSwitch;
      const current = g.options.find((o) => o.current) ?? g.options[0];
      return (
        <Frame title={g.title} tag={g.tag}>
          <div className={styles.ls} aria-hidden="true">
            <div className={styles.lsBrowser}>
              <div className={styles.lsBar}>
                <span className={styles.lsDots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.lsUrl}>
                  {SITE}
                  {current.path}
                </span>
              </div>
              <div className={styles.lsBody}>
                <div className={styles.lsPage}>
                  <b>{g.heading}</b>
                  <span>{g.sub}</span>
                </div>
                <div className={styles.lsMenu}>
                  {g.options.map((o) => (
                    <div key={o.code} className={o.current ? styles.lsCurrent : undefined}>
                      {o.label}
                      <small>{o.path}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.lsCode}>
              {g.options.map((o) => (
                <div key={o.code}>
                  <span className={styles.lsTag}>&lt;link</span> <span className={styles.lsAttr}>rel</span>=
                  <span className={styles.lsVal}>&quot;alternate&quot;</span> <span className={styles.lsAttr}>hreflang</span>=
                  <span className={styles.lsVal}>&quot;{o.code}&quot;</span> <span className={styles.lsAttr}>href</span>=
                  <span className={styles.lsVal}>
                    &quot;https://{SITE}
                    {o.path}&quot;
                  </span>
                  <span className={styles.lsTag}>&gt;</span>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      );
    }

    case "cmsEditor": {
      const c = dev.cmsEditor;
      const f = c.fields;
      return (
        <Frame title={c.title} tag={c.tag}>
          <div className={styles.cms} aria-hidden="true">
            <div className={styles.cmsNav}>
              {c.nav.map((n, i) => (
                <span key={n} className={i === c.navActive ? styles.cmsNavOn : undefined}>
                  {n}
                </span>
              ))}
            </div>
            <div className={styles.cmsDoc}>
              <div className={styles.cmsHead}>
                <b>{c.doc}</b>
                <span className={styles.cmsPublish}>{c.publish}</span>
              </div>
              <div className={`${styles.cmsField} ${styles.cmsEditing}`}>
                <span>{f.heading[0]}</span>
                <div>{f.heading[1]}</div>
              </div>
              <div className={styles.cmsField}>
                <span>{f.price[0]}</span>
                <div>{f.price[1]}</div>
              </div>
              <div className={styles.cmsField}>
                <span>{f.steps[0]}</span>
                <div className={styles.cmsChips}>
                  {f.steps[1].map((s) => (
                    <i key={s}>{s}</i>
                  ))}
                </div>
              </div>
              <div className={styles.cmsField}>
                <span>{f.description[0]}</span>
                <div>{f.description[1]}</div>
              </div>
            </div>
          </div>
        </Frame>
      );
    }

    case "redirectMap": {
      const r = dev.redirectMap;
      return (
        <Frame title={r.title} tag={r.tag}>
          <div className={styles.table}>
            <div className={`${styles.rmRow} ${styles.thead}`}>
              <span>{r.head[0]}</span>
              <span />
              <span>{r.head[1]}</span>
              <span>{r.head[2]}</span>
            </div>
            {r.rows.map(([from, to]) => (
              <div key={from} className={styles.rmRow}>
                <span className={styles.rmFrom}>{from}</span>
                <span className={styles.rmArrow} aria-hidden="true">
                  →
                </span>
                <span className={styles.rmTo}>{to}</span>
                <span className={styles.rmCode}>301</span>
              </div>
            ))}
          </div>
          <p className={styles.efoot}>{r.foot}</p>
        </Frame>
      );
    }

    default:
      return null;
  }
};

function ScoreRing({ value }: { value: number }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  const good = value >= 90;
  return (
    <svg className={good ? styles.ringGood : styles.ringMid} viewBox="0 0 92 92" aria-label={String(value)}>
      <circle cx="46" cy="46" r={r} className={styles.ringBg} />
      <circle
        cx="46"
        cy="46"
        r={r}
        className={styles.ringArc}
        strokeDasharray={`${((c * value) / 100).toFixed(1)} ${c.toFixed(1)}`}
        transform="rotate(-90 46 46)"
      />
      <text x="46" y="54" textAnchor="middle">
        {value}
      </text>
    </svg>
  );
}

function DockGlyph({ icon }: { icon: DockIcon }) {
  if (icon === "whatsapp") return <Brand name="whatsapp" color="#25D366" size={14} />;
  if (icon === "telegram") return <Brand name="telegram" color="#26A5E4" size={14} />;
  if (icon === "maps") return <Brand name="googleMaps" color="#ffffff" size={14} />;
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function AssistantGlyph({ icon }: { icon: AssistantIcon }) {
  if (icon === "perplexity") return <Brand name="perplexity" color="#20B8CD" size={16} />;
  if (icon === "gemini") return <Brand name="gemini" color="#8E75B2" size={16} />;
  if (icon === "google") return <Brand name="google" color="#ffffff" size={16} />;
  return <Brand name="openai" color="#ffffff" size={16} />;
}

function PayMark({ logo }: { logo: PayLogo }) {
  if (logo === "blik") return <span className={styles.blik}>blik</span>;
  if (logo === "p24") return <span className={styles.p24}>Przelewy24</span>;
  if (logo === "applePay") return <Brand name="applePay" color="#ffffff" size={30} />;
  if (logo === "googlePay") return <Brand name="googlePay" color="#ffffff" size={30} />;
  if (logo === "visa") return <Brand name="visa" color="#ffffff" size={22} />;
  return <Brand name="mastercard" color="#ffffff" size={18} />;
}

function Frame({
  title,
  tag,
  tagCode,
  icon,
  children,
}: {
  title: string;
  tag?: string;
  tagCode?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className={styles.snip} data-ui>
      <div className={styles.head}>
        <span className={styles.title}>
          {icon}
          {title}
        </span>
        {tag && <span className={tagCode ? styles.tagCode : styles.tag}>{tag}</span>}
      </div>
      {children}
    </figure>
  );
}

export default PageSnippet;
