import React, { FC } from "react";
import Image from "next/image";
import styles from "./Home.module.scss";
import { AboutSection } from "@/types/homepage";
import { urlFor } from "@/sanity/imageUrl";
import { ModalButton } from "../ui/Button/ModalButton";
import { Arrow, SectionHead } from "./parts";

type Props = {
  section?: AboutSection;
};

/** About: the story, the industries, a button; the portrait floats over a warm glow. */
const HomeAbout: FC<Props> = ({ section }) => {
  if (!section) return null;
  const { pretitle, title, description, paragraphs, industries, buttonLabel, image } = section;
  const body = paragraphs?.filter(Boolean) ?? (description ? [description] : []);

  return (
    <section className={styles.sec} id="about" aria-labelledby="home-about-title">
      <div className={`container ${styles.aboutGrid}`}>
        <div className={styles.aboutText}>
          <SectionHead pretitle={pretitle} title={title} id="home-about-title" />
          {body.map((p, i) => (
            <p key={i} className={i === 0 ? styles.aboutLead : undefined} data-reveal="">
              {p}
            </p>
          ))}
          {industries && industries.length > 0 && (
            <ul className={`${styles.chips} ${styles.chipsPlain}`} data-reveal="">
              {industries.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
          {buttonLabel && (
            <div data-reveal="">
              <ModalButton variant="primary" size="lg" className={styles.btnArrow}>
                {buttonLabel}
                <Arrow />
              </ModalButton>
            </div>
          )}
        </div>
        {image?.asset && (
          <div className={styles.aboutPhoto}>
            <span className={styles.glow} aria-hidden="true" />
            <Image
              src={urlFor(image).width(760).url()}
              alt={image.alt ?? ""}
              width={760}
              height={1330}
              sizes="(min-width: 1000px) 380px, 80vw"
              className={styles.float}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeAbout;
