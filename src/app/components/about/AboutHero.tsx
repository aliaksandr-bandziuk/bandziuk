import React, { FC } from "react";
import Image from "next/image";
import styles from "./AboutHero.module.scss";
import Breadcrumbs from "../layout/Breadcrumbs/Breadcrumbs";
import { ModalButton } from "../ui/Button/ModalButton";
import WhatsAppButton from "../ui/WhatsAppButton/WhatsAppButton";
import { urlFor } from "@/sanity/sanity.client";
import type { ImageAlt } from "@/types/common";

type Props = {
  title: string;
  heading?: string;
  excerpt?: string;
  lang: string;
  segments?: string[];
  crumbTitles?: Record<string, string>;
  chips?: string[] | null;
  photo?: ImageAlt | null;
};

const CTA: Record<string, string> = {
  en: "Discuss your project",
  pl: "Omówmy Twój projekt",
  ru: "Обсудить проект",
};

// Hero of the About page (heroLayout "about", 2026-11-30): the heading with
// the name first, one paragraph, buttons and facts on the left; the portrait
// standing on a card on the right (under the text on phones). The text and
// the photo rise in once on load, in CSS only.
const AboutHero: FC<Props> = ({ title, heading, excerpt, lang, segments, crumbTitles, chips, photo }) => {
  const facts = (chips ?? []).filter(Boolean).slice(0, 3);
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          {segments && segments.length > 0 && (
            <Breadcrumbs lang={lang} segments={segments} currentTitle={title} titles={crumbTitles} />
          )}
          <h1 className={styles.title}>{heading || title}</h1>
          {excerpt && <p className={styles.excerpt}>{excerpt}</p>}
          <div className={styles.buttons}>
            <ModalButton variant="primary">{CTA[lang] ?? CTA.en}</ModalButton>
            <WhatsAppButton lang={lang} placement="hero" variant="secondary" />
          </div>
          {facts.length > 0 && (
            <ul className={styles.chips}>
              {facts.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          )}
        </div>
        {photo?.asset && (
          <div className={styles.visual}>
            <div className={styles.panel} aria-hidden="true" />
            <Image
              src={urlFor(photo).width(900).fit("max").auto("format").url()}
              alt={photo.alt || heading || title}
              width={446}
              height={559}
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className={styles.portrait}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutHero;
