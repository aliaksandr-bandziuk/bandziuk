// Fixed words of the industry-landing design (2026-11-29, prototype
// cro-proto/text7.html), per language. Only facts that hold on every landing:
// where the site is found and how fast the reply comes. Everything else on
// these sections comes from the page itself.

export type LandingTexts = {
  glanceHeading: (title: string) => string;
  priceLabel: string;
  foundLabel: string;
  foundValue: string;
  replyLabel: string;
  replyValue: string;
  /** Used when the author document has no role. */
  bylineRole: string;
  railNote: string;
  faqNoteBefore: string;
  faqNoteLink: string;
  faqNoteAfter: string;
  relatedHeading: (title: string) => string;
};

const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

export const LANDING_TEXTS: Record<string, LandingTexts> = {
  en: {
    glanceHeading: (t) => `${cap(t)}: price and what is included`,
    priceLabel: "Price",
    foundLabel: "Found in",
    foundValue: "Google, ChatGPT, Perplexity, Gemini and Google AI Overviews",
    replyLabel: "Reply",
    replyValue: "Within one business day",
    bylineRole: "Web developer and SEO specialist, Warsaw",
    railNote: "Send what you have and get a reply within one business day.",
    faqNoteBefore: "Your question is not here? Ask on ",
    faqNoteLink: "WhatsApp",
    faqNoteAfter: ", the reply comes within one business day.",
    relatedHeading: (t) => `${cap(t)}: related services`,
  },
  pl: {
    glanceHeading: (t) => `${cap(t)}: cena i zakres`,
    priceLabel: "Cena",
    foundLabel: "Widoczność",
    foundValue: "Google, ChatGPT, Perplexity, Gemini i Google AI Overviews",
    replyLabel: "Odpowiedź",
    replyValue: "W ciągu jednego dnia roboczego",
    bylineRole: "Programista stron i specjalista SEO, Warszawa",
    railNote: "Wyślij, co masz, a odpowiem w ciągu jednego dnia roboczego.",
    faqNoteBefore: "Nie ma tu Twojego pytania? Napisz na ",
    faqNoteLink: "WhatsApp",
    faqNoteAfter: ", odpowiem w ciągu jednego dnia roboczego.",
    relatedHeading: (t) => `${cap(t)}: powiązane usługi`,
  },
  ru: {
    glanceHeading: (t) => `${cap(t)}: цена и что входит`,
    priceLabel: "Цена",
    foundLabel: "Где находят",
    foundValue: "Google, ChatGPT, Perplexity, Gemini и Google AI Overviews",
    replyLabel: "Ответ",
    replyValue: "В течение одного рабочего дня",
    bylineRole: "Разработчик сайтов и SEO-специалист, Варшава",
    railNote: "Пришлите, что есть, и получите ответ в течение рабочего дня.",
    faqNoteBefore: "Нет вашего вопроса? Напишите в ",
    faqNoteLink: "WhatsApp",
    faqNoteAfter: ", отвечу в течение рабочего дня.",
    relatedHeading: (t) => `${cap(t)}: связанные услуги`,
  },
};
