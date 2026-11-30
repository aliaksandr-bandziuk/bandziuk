import React, { FC } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./AboutWork.module.scss";
import ShortText from "./ShortText";
import { urlFor } from "@/sanity/sanity.client";
import type { AboutWorkBlock } from "@/types/blog";

const ICONS: Record<string, React.ReactNode> = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m14 4-4 16" />
    </svg>
  ),
};

export const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const isInternal = (href: string) => href.startsWith("/");

// "The work I do today" on the About page (2026-11-30): cards with links to
// the service pages, and a photo of the work beside them (sticky on wide
// screens, under the cards on phones).
const AboutWork: FC<{ block: AboutWorkBlock }> = ({ block }) => {
  const items = block.items ?? [];
  return (
    <section className={styles.work}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.main}>
          <h2 className={styles.h2}>{block.title}</h2>
          <div className={styles.cards}>
            {items.map((w) => (
              <article key={w._key} className={styles.card}>
                <span className={styles.icon} aria-hidden="true">
                  {ICONS[w.icon ?? "search"] ?? ICONS.search}
                </span>
                <h3 className={styles.h3}>{w.title}</h3>
                {w.text && <p className={styles.p}>{w.text}</p>}
                {!!w.links?.length && (
                  <ul className={styles.links}>
                    {w.links.map((l) => (
                      <li key={l._key}>
                        {isInternal(l.href) ? (
                          <Link href={l.href}>
                            {l.label}
                            <Arrow />
                          </Link>
                        ) : (
                          <a href={l.href}>
                            {l.label}
                            <Arrow />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
          {!!block.note?.length && (
            <div className={styles.note}>
              <ShortText value={block.note} />
            </div>
          )}
        </div>
        {block.photo?.asset && (
          <div className={styles.photo}>
            <Image
              src={urlFor(block.photo).width(1000).height(1250).fit("crop").auto("format").url()}
              alt={block.photo.alt || ""}
              width={1000}
              height={1250}
              sizes="(min-width: 1024px) 40vw, 100vw"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutWork;
