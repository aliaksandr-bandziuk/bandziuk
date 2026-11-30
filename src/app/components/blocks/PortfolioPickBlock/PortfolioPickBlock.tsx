import React, { FC } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./PortfolioPickBlock.module.scss";
import PortfolioSlider from "./PortfolioSlider";
import { urlFor } from "@/sanity/sanity.client";
import { PortfolioPickBlock as PortfolioPickBlockType } from "@/types/blog";
import { Portfolio } from "@/types/portfolio";

type Props = {
  block: PortfolioPickBlockType;
  lang: string;
};

type Project = Portfolio & { cardTags?: string[] };

// Same slug fallback as PortfolioItem: current language → the document's own
// language → any slug it has.
function slugOf(project: Project, lang: string): string {
  const slug = project.slug as Record<string, { current?: string } | undefined> | undefined;
  return (
    slug?.[lang]?.current ??
    slug?.[project.language as string]?.current ??
    Object.values(slug ?? {})[0]?.current ??
    ""
  );
}

// Projects picked by hand for one landing page (variant A, 2026-10), as a
// slider. Card tags come from the project itself: its `cardTags` (first one
// highlighted, meant for a number), else the titles of its services — so the
// same project reads the same on every landing page it appears on.
const PortfolioPickBlock: FC<Props> = ({ block, lang }) => {
  const projects = (block.items ?? []).filter(Boolean) as Project[];
  if (!projects.length) return null;

  const base = lang === "en" ? "/portfolio" : `/${lang}/portfolio`;
  const tagsOf = (p: Project) => {
    const own = (p.cardTags ?? []).filter(Boolean).slice(0, 3);
    return { own, tags: own.length ? own : (p.keyFeatures?.services ?? []).map((s) => s.title).filter(Boolean).slice(0, 2) };
  };

  // Grid (About page, 2026-11-30): two columns, every card visible, the
  // project's industry over its title and a link to the whole portfolio.
  if (block.layout === "grid") {
    return (
      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.gridHead}>
            <div>
              {block.eyebrow && <div className={styles.eyebrow}>{block.eyebrow}</div>}
              <h2 className={styles.gridTitle}>{block.title}</h2>
              {block.subtitle && <p className={styles.subtitle}>{block.subtitle}</p>}
            </div>
            {block.allLabel && (
              <Link href={base} className={styles.all}>
                {block.allLabel}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
            )}
          </div>
          <ul className={styles.gridList}>
            {projects.map((p) => {
              const { own, tags } = tagsOf(p);
              return (
                <li key={p._id}>
                  <Link href={`${base}/${slugOf(p, lang)}`} className={styles.gridCard}>
                    <span className={styles.gridFrame}>
                      {p.previewImage && (
                        <Image
                          src={urlFor(p.previewImage).width(1200).height(675).fit("crop").auto("format").url()}
                          alt={p.title}
                          width={1200}
                          height={675}
                          sizes="(min-width: 768px) 45vw, 100vw"
                          loading="lazy"
                        />
                      )}
                    </span>
                    {p.keyFeatures?.industry && <span className={styles.industry}>{p.keyFeatures.industry}</span>}
                    <h3 className={styles.gridCardTitle}>{p.title}</h3>
                    {tags.length > 0 && (
                      <span className={styles.chips}>
                        {tags.map((tag, i) => (
                          <span key={tag} className={own.length && i === 0 ? styles.chipAccent : styles.chip}>
                            {tag}
                          </span>
                        ))}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.portfolioPick}>
      <div className="container">
        <PortfolioSlider
          lang={lang}
          count={projects.length}
          header={
            <div className={styles.head}>
              {block.eyebrow && <div className={styles.eyebrow}>{block.eyebrow}</div>}
              <h2 className={styles.title}>{block.title}</h2>
              {block.subtitle && <p className={styles.subtitle}>{block.subtitle}</p>}
            </div>
          }
        >
          {projects.map((p) => {
            const { own, tags } = tagsOf(p);
            return (
              <li key={p._id} className={styles.cell}>
                <Link href={`${base}/${slugOf(p, lang)}`} className={styles.card}>
                  <div className={styles.frame}>
                    {p.previewImage && (
                      <Image
                        src={urlFor(p.previewImage).width(720).url()}
                        alt={p.title}
                        width={720}
                        height={450}
                        className={styles.screenshot}
                        sizes="(max-width: 768px) 80vw, 400px"
                      />
                    )}
                  </div>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  {tags.length > 0 && (
                    <div className={styles.chips}>
                      {tags.map((tag, i) => (
                        <span key={tag} className={own.length && i === 0 ? styles.chipAccent : styles.chip}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </PortfolioSlider>
      </div>
    </section>
  );
};

export default PortfolioPickBlock;
