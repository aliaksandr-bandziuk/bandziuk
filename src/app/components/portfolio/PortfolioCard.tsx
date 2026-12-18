import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { urlFor } from "@/sanity/imageUrl";
import type { PortfolioCard as Card } from "@/types/portfolio";
import { casePath, caseSlug } from "./labels";
import styles from "./portfolio.module.scss";

type Props = {
  item: Card;
  lang: string;
  openLabel: string;
  /** Badge for cases that belong to a series of projects for one client. */
  seriesBadge?: string;
  feature?: boolean;
  hidden?: boolean;
};

/**
 * One case card: screenshot, the first card tag as the headline figure, title,
 * industry, the other two tags. The first tag is the strongest fact of the case.
 */
export default function PortfolioCard({ item, lang, openLabel, seriesBadge, feature, hidden }: Props) {
  const slug = caseSlug(item.slug, lang, item.language);
  const tags = (item.cardTags ?? []).filter(Boolean).slice(0, 3);
  const img = item.previewImage?.asset ? urlFor(item.previewImage).width(feature ? 1100 : 760).url() : null;

  return (
    <Link
      href={casePath(lang, slug)}
      className={[styles.card, feature ? styles.cardFeature : "", hidden ? styles.cardHidden : ""].join(" ")}
      data-cats={(item.categories ?? []).join(" ")}
    >
      <div className={styles.shot}>
        {img && (
          <Image
            src={img}
            alt={item.title}
            width={feature ? 1100 : 760}
            height={feature ? 620 : 428}
            sizes={feature ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          />
        )}
      </div>
      <div className={styles.cardBody}>
        {tags[0] && <p className={styles.metric}>{tags[0]}</p>}
        {seriesBadge && (
          <p className={styles.series}>
            <Layers className={styles.ico} aria-hidden="true" />
            {seriesBadge}
          </p>
        )}
        <h3 className={styles.cardTitle}>{item.title}</h3>
        {item.keyFeatures?.industry && <p className={styles.meta}>{item.keyFeatures.industry}</p>}
        {tags.length > 1 && (
          <ul className={styles.tags}>
            {tags.slice(1).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <span className={styles.more}>
          {openLabel}
          <ArrowRight className={styles.ico} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
