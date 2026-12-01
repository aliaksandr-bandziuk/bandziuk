import {
  AccordionBlock,
  Seo,
  TextContent,
  TeamBlock,
  LocationBlock,
  ImageFullBlock,
  DoubleTextBlock,
  ButtonBlock,
  ImageBulletsBlock,
  ReviewsFullBlock,
  PortfolioBlock,
  FaqBlock,
  FormMinimalBlock,
  BulletsBlock,
  TableBlock,
  ServiceFeaturesBlock,
  GridBlock,
  FormFullBlock,
  ContactMethodsBlock,
  WorkProcessBlock,
  AnimationBulletsBlock,
  LandingCtaBlock,
  OfferListBlock,
  PortfolioPickBlock,
  QuoteFormBlock,
} from "./blog";
import { BenefitsBlock, Image } from "./homepage";
import { ImageAlt } from "./common";

export type PageType = "page" | "service" | "servicesIndex";

/** Минимальный «референс» на страницу, без дочерних блоков */
export type SinglepageRef = {
  _id: string;
  title: string;
  slug: {
    [lang: string]: { current: string };
  };
  excerpt?: string;
  previewImage?: ImageAlt;
  _translations?: Array<{
    slug: {
      [lang: string]: { current: string };
    };
  }>;
};

export type Singlepage = {
  _id: string;
  _type: string;
  title: string;
  /** Optional H1 override; `title` stays the short navigational label. */
  heading?: string;
  /** Prices printed on the page, restated for JSON-LD. */
  offers?: Array<{
    _key?: string;
    name: string;
    price: number;
    maxPrice?: number;
    currency?: string;
    unit?: "one-off" | "month";
    /** Shown in the homepage pricing section (read on the pricing page only). */
    featured?: boolean;
  }>;
  seo: Seo;
  excerpt: string;
  previewImage: ImageAlt;
  allowIntroBlock: boolean;
  /** Phones: fixed "Get a quote" + WhatsApp bar instead of the round WhatsApp button. */
  stickyCta?: boolean;
  /** "landing": LandingHero instead of the photo hero (PropertyIntro). */
  heroLayout?: "image" | "landing" | "about" | "pricing" | "contacts";
  heroContacts?: {
    items?: Array<{ _key?: string; kind: "whatsapp" | "phone" | "email" | "linkedin" | "telegram"; label?: string; value: string; action?: string }>;
    place?: string;
    note?: string;
    copiedLabel?: string;
  };
  heroPrices?: Array<{ _key?: string; label?: string; before?: string; amount: string; after?: string; term?: string }>;
  heroChips?: string[];
  heroPhonePoints?: string[];
  /** Landing hero, right side on desktop: phone sketch (default) or a photo. */
  heroVisual?: "phone" | "photo" | "answer" | "screen" | "site" | "serp";
  heroAnswer?: HeroAnswer | null;
  heroScreen?: HeroScreen | null;
  heroSite?: HeroSite | null;
  heroSerp?: HeroSerp | null;
  _updatedAt?: string;
  noIndex?: boolean;
  heroPhoto?: ImageAlt;
  contentBlocks: Array<
    | TextContent
    | AccordionBlock
    | TeamBlock
    | LocationBlock
    | ImageFullBlock
    | DoubleTextBlock
    | ButtonBlock
    | ImageBulletsBlock
    | BenefitsBlock
    | ReviewsFullBlock
    | PortfolioBlock
    | FaqBlock
    | FormMinimalBlock
    | FormFullBlock
    | BulletsBlock
    | TableBlock
    | ServiceFeaturesBlock
    | GridBlock
    | ContactMethodsBlock
    | WorkProcessBlock
    | AnimationBulletsBlock
    | LandingCtaBlock
    | OfferListBlock
    | PortfolioPickBlock
    | QuoteFormBlock
  >;
  parentPage?: SinglepageRef;
  language: string;
  slug: {
    [lang: string]: { current: string };
  };
  _translations: Array<{
    slug: {
      [lang: string]: { current: string };
    };
  }>;
  pageType?: PageType;
  childrenServices?: SinglepageRef[];
  areaServed?: string[];
};

/** The landing hero's phone when heroVisual = "screen": an example first screen. */
export type HeroScreen = {
  brand?: string;
  title?: string;
  subline?: string;
  call?: string;
  message?: string;
  chips?: string[];
  fields?: string[];
  toast?: string;
};

/** Industry landing hero (2026-11-29), heroVisual = "site": the example
 * business's own site in a browser and on a phone. Fictional, on .example. */
export type HeroSite = {
  /** Colours of the example business: warm (food), rose (beauty, flowers),
   * navy (law, finance, property), teal (health), steel (trades, auto),
   * green (garden, outdoors), sand (stays, travel). */
  tone?: "warm" | "rose" | "navy" | "teal" | "steel" | "green" | "sand";
  brand?: string;
  domain?: string;
  nav?: string[];
  navCta?: string;
  title?: string;
  subline?: string;
  phoneLine?: string;
  primary?: string;
  secondary?: string;
  banner?: string;
  bannerNote?: string;
  /** "Name | detail", up to 2, under the buttons on the phone. */
  rows?: string[];
};

/** Industry SEO landing hero (2026-11-29), heroVisual = "serp": the search
 * results on a phone with the example business first, and an assistant's
 * answer quoting its site. Fictional, on .example. */
export type HeroSerp = {
  query?: string;
  brand?: string;
  category?: string;
  status?: string;
  actions?: string[];
  other?: string;
  otherCategory?: string;
  question?: string;
  intro?: string;
  quote?: string;
  source?: string;
};

/** The landing hero's right side when heroVisual = "answer". */
export type HeroAnswer = {
  label?: string;
  question?: string;
  answer?: string;
  sources?: Array<{ _key: string; name?: string; ours?: boolean }>;
  note?: string;
};
