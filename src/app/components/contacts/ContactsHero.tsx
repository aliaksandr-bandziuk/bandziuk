import React, { FC } from "react";
import Image from "next/image";
import styles from "./Contacts.module.scss";
import Breadcrumbs from "../layout/Breadcrumbs/Breadcrumbs";
import TrackedLink from "../ui/TrackedLink/TrackedLink";
import QuoteFormSwitch from "../blocks/QuoteFormBlock/QuoteFormSwitch";
import LiveHours from "./LiveHours";
import CopyButton from "./CopyButton";
import { I } from "./icons";
import { PERSON_IMAGE_URL, PERSON_NAME } from "@/lib/schema/identity";
import type { Singlepage } from "@/types/singlepage";
import type { QuoteFormBlock, WorkHoursBlock } from "@/types/blog";

type Contact = NonNullable<NonNullable<Singlepage["heroContacts"]>["items"]>[number];

type Props = {
  title: string;
  heading?: string;
  excerpt?: string;
  lang: string;
  segments?: string[];
  crumbTitles?: Record<string, string>;
  contacts?: Singlepage["heroContacts"];
  hours?: WorkHoursBlock;
  form?: QuoteFormBlock;
};

const NAME: Record<string, string> = { ru: "Александр Бандюк" };

export function contactHref(c: Contact): string {
  const v = (c.value || "").trim();
  const digits = v.replace(/[^\d+]/g, "");
  switch (c.kind) {
    case "whatsapp":
      return `https://wa.me/${digits.replace("+", "")}`;
    case "phone":
      return `tel:${digits}`;
    case "email":
      return `mailto:${v}`;
    case "telegram":
      return /^https?:/.test(v) ? v : `https://t.me/${v.replace(/^@/, "").replace(/^t\.me\//, "")}`;
    default:
      return /^https?:/.test(v) ? v : `https://${v.startsWith("www.") ? v : `www.${v}`}`;
  }
}

const TRACK: Partial<Record<Contact["kind"], string>> = { whatsapp: "whatsapp_click", phone: "phone_click" };
const ACTION_ICON: Record<Contact["kind"], React.ReactNode> = {
  whatsapp: I.whatsapp,
  phone: I.phone,
  email: I.copy,
  linkedin: I.external,
  telegram: I.telegram,
};
const KIND_ICON: Record<Contact["kind"], React.ReactNode> = {
  whatsapp: I.whatsapp,
  phone: I.phone,
  email: I.mail,
  linkedin: I.linkedin,
  telegram: I.telegram,
};

// Hero of the contacts page (heroLayout "contacts", 2026-12-01): who, the
// heading and intro, then every contact as text with its own button; the
// page's quote form on the right. Rendered on the server; LiveHours only
// writes the current time into the pill, CopyButton copies the email.
const ContactsHero: FC<Props> = ({ title, heading, excerpt, lang, segments, crumbTitles, contacts, hours, form }) => {
  const items = (contacts?.items ?? []).filter((c) => c?.value);
  const formTexts = (form?.form as any)?.form;
  const variant = form?.formVariant && form.formVariant !== "auto" ? form.formVariant : "inline";

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          {segments && segments.length > 0 && (
            <Breadcrumbs lang={lang} segments={segments} currentTitle={title} titles={crumbTitles} />
          )}
          <div className={styles.who}>
            <Image className={styles.whoImg} src={PERSON_IMAGE_URL} alt="" width={112} height={140} sizes="56px" />
            <div className={styles.whoText}>
              <b>{NAME[lang] ?? PERSON_NAME}</b>
              {contacts?.place && <span>{contacts.place}</span>}
            </div>
            {hours?.timezone && (
              <LiveHours
                className={styles.status}
                timezone={hours.timezone}
                days={hours.days ?? [1, 2, 3, 4, 5, 6]}
                from={hours.from ?? 9}
                to={hours.to ?? 17}
              >
                <i aria-hidden="true" />
                <span>
                  {hours.cityLabel} <b data-now />
                </span>
              </LiveHours>
            )}
          </div>
          <h1 className={styles.heroTitle}>{heading || title}</h1>
          {excerpt && <p className={styles.heroLead}>{excerpt}</p>}

          {items.length > 0 && (
            <ul className={styles.channels}>
              {items.map((c, i) => {
                const href = contactHref(c);
                const external = c.kind === "whatsapp" || c.kind === "linkedin" || c.kind === "telegram";
                const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
                const track = TRACK[c.kind];
                return (
                  <li key={c._key ?? i} className={styles.channel} data-kind={c.kind}>
                    <span className={styles.channelIcon} aria-hidden="true">
                      {KIND_ICON[c.kind]}
                    </span>
                    <span className={styles.channelText}>
                      {c.label && <span className={styles.channelLabel}>{c.label}</span>}
                      <TrackedLink
                        href={href}
                        className={styles.channelValue}
                        trackAs={track}
                        trackParams={{ placement: "contacts_hero" }}
                        {...linkProps}
                      >
                        {c.value}
                      </TrackedLink>
                    </span>
                    {c.kind === "email" ? (
                      <CopyButton
                        className={styles.channelAction}
                        labelClassName={styles.actionLabel}
                        icon={<span className={styles.actionIcon}>{ACTION_ICON.email}</span>}
                        text={c.value.trim()}
                        label={c.action || "Copy"}
                        copiedLabel={contacts?.copiedLabel}
                      />
                    ) : (
                      c.action && (
                        <TrackedLink
                          href={href}
                          className={styles.channelAction}
                          data-kind={c.kind}
                          trackAs={track}
                          trackParams={{ placement: "contacts_hero" }}
                          {...linkProps}
                        >
                          <span className={styles.actionIcon}>{ACTION_ICON[c.kind]}</span>
                          <span className={styles.actionLabel}>{c.action}</span>
                        </TrackedLink>
                      )
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {contacts?.note && <p className={styles.channelsNote}>{contacts.note}</p>}
        </div>

        {form && formTexts && (
          <div className={styles.formCard} id="quote">
            <h2 className={styles.formTitle}>{form.title}</h2>
            {form.subtitle && <p className={styles.formSub}>{form.subtitle}</p>}
            <QuoteFormSwitch
              variant={variant}
              questions={form.quizQuestions}
              lang={lang}
              texts={formTexts}
              contextLabel={form.contextLabel}
              contextPlaceholder={form.contextPlaceholder}
              buttonText={form.buttonText}
              note={form.note}
              placement="contacts_hero"
              formName="Contacts page form"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactsHero;
