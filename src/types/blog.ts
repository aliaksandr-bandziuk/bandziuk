import { FormStandardDocument } from "./formStandardDocument";
import { navLink } from "./header";
import { BenefitsBlock, ServiceItem } from "./homepage";
import { Portfolio, ImageWithMetadata, ContentBlock } from "./portfolio";
import { GeoPoint, ImageAlt } from "./common";

type ContactType = "Email" | "Phone" | "Link";

export type Image = {
  alt: string;
  _key: string;
  _ref: string;
  _type: string;
  url: string;
};

export type Seo = {
  metaTitle: string;
  metaDescription: string;
};

export type ServiceFeature = {
  title: string;
  image: ImageAlt;
  iconName?: string;
};

export type ServiceFeatureItem = {
  _key: string;
  title: string; // локальный заголовок элемента в блоке
  description?: string; // локальное описание
  feature: ServiceFeature; // дереференс из reference
};

export type ServiceFeaturesBlock = {
  _key: string;
  _type: "serviceFeaturesBlock";
  title: string;
  features: ServiceFeatureItem[]; // 👈 было ServiceFeature[] — ДОЛЖНО быть ServiceFeatureItem[]
  // если нужны отступы — добавь marginTop/marginBottom при желании
};

export type UnknownBlock = {
  _key: string;
  _type: string;
};

export type VideoBlock = {
  _key: string;
  videoId: string;
  posterImage: ImageAlt;
};

export type TextContent = {
  _key: string;
  _type: string;
  content: any;
  backgroundColor: string;
  paddingVertical: "none" | "small" | "medium" | "large";
  paddingHorizontal: "none" | "small" | "medium" | "large";
  marginTop: "none" | "small" | "medium" | "large";
  marginBottom: "none" | "small" | "medium" | "large";
  textAlign: "left" | "center" | "right";
  textColor: string;
  backgroundFull: string;
  /** "guide": contents beside the text on desktop, collapsible H2 sections on phones. */
  layout?: "default" | "guide" | "chapters";
  /** Small mono label above the first heading. */
  eyebrow?: string;
  /** Document-scale headings instead of the landing scale. */
  compact?: boolean;
  banded?: boolean;
  tightTop?: boolean;
};

export type DoubleImagesBlock = {
  _key: string;
  _type: string;
  leftImage: Image;
  rightImage: Image;
};

export type FullContact = {
  _key: string;
  _type: string;
  icon: Image;
  iconName?: string;
  title: string;
  label: string;
  type: ContactType;
};

export type ContactMethodsBlock = {
  _key: string;
  _type: string;
  title: string;
  buttonText: string;
  description: string;
  contacts: FullContact[];
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};

export type FormMinimalBlock = {
  _key: string;
  _type: "formMinimalBlock";
  title: string;
  buttonText: string;
  form: FormStandardDocument;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};

export type FormFullBlock = {
  _key: string;
  _type: "formFullBlock";
  title: string;
  buttonText: string;
  form: FormStandardDocument;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};

export type Member = {
  _key: string;
  image: ImageAlt;
  name: string;
  position: string;
  description: string;
};

export type TeamBlock = {
  _key: string;
  _type: string;
  title: string;
  members: Member[];
};

export type LocationBlock = {
  _key: string;
  _type: string;
  title: string;
  location: GeoPoint;
  countryAndCity: string;
  timezone: string;
  workingHours: string;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};

// === Типы для imageFullBlock ===

/** Элемент текста с флагом подсветки */
export type TextItem = {
  text: string;
  highlighted: boolean;
};

/** Описание блока: массив текстовых элементов и тег-обёртка */
export type DescriptionFull = {
  textItems: TextItem[];
  tag: "h1" | "h2" | "h3" | "p";
};

/** Основное изображение с альтернативным текстом и соотношением сторон */
export type ImageMain = {
  picture: ImageAlt;
  /**
   * Omit for an inline figure: the image then renders at its own dimensions
   * instead of being cropped to fit a forced ratio. Set it only for full-bleed
   * imagery where the crop is the intent.
   */
  aspectRatio?: "16:9" | "10:5" | "10:4" | "5:4" | "4:3" | "1:1";
};

/** Полный блок изображения с опциональным описанием */
export type ImageFullBlock = {
  _key: string;
  _type: "imageFullBlock";
  title: string;
  imageMain: ImageMain;
  // hasDescription: boolean;
  // description?: DescriptionFull;
};
// === Конец типов для imageFullBlock ===

// === Типы для logSliderBlock ===
export type LogSliderScreenshot = {
  _key: string;
  _type: "screenshot";
  title?: string;
  image: ImageWithMetadata;
  caption?: ContentBlock;
};

export type LogSliderBlock = {
  _key: string;
  _type: "logSliderBlock";
  title?: string;
  screenshots: LogSliderScreenshot[];
};
// === Конец типов для logSliderBlock ===

// === Типы для DoubleTextBlock ===
export type BlockContentWithStyle = {
  _key: string;
  _type: string;
  content: any;
  backgroundColor: string;
};

export type ContentChoice = {
  type: "text" | "image";
  blockContent?: BlockContentWithStyle;
  image?: ImageAlt;
};

export type DoubleTextBlock = {
  _key: string;
  _type: string;
  doubleTextBlockTitle?: string;
  leftContent: ContentChoice;
  rightContent: ContentChoice;
  isDivider: boolean;
  variant?: "plain" | "cards";
  banded?: boolean;
  tightTop?: boolean;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
  paddingTop?: "small" | "medium" | "large";
  paddingBottom?: "small" | "medium" | "large";
  verticalAlign?: "top" | "center" | "bottom";
};
// === Конец типов для DoubleTextBlock ===

// === Типы для ButtonBlock ===
export type ButtonBlock = {
  _key: string;
  _type: "buttonBlock";
  buttonText: string;
  justifyContent: "start" | "center" | "end";
  alignItems: "start" | "center" | "end";
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для ButtonBlock ===

// === Типы для ImageBulletsBlock ===
export type Bullet = {
  _key: string;
  title: string;
  description: string;
};

export type ImageBulletsBlock = {
  _key: string;
  _type: "imageBulletsBlock";
  title: string;
  image: ImageAlt;
  bullets: Bullet[];
};
// === Конец типов для ImageBulletsBlock ===

// === Типы для ReviewsFullBlock ===
export type ReviewFull = {
  _key: string;
  name: string;
  position?: string;
  country?: string;
  text: any;
  image: ImageAlt;
};
export type ReviewsFullBlock = {
  _key: string;
  _type: "reviewsFullBlock";
  pretitle?: string;
  title: string;
  subtitle?: string;
  reviews: ReviewFull[];
};
// === Конец типов для ReviewsFullBlock ===

// === Типы для PortfolioBlock ===
export type PortfolioBlock = {
  _key: string;
  _type: "portfolioBlock";
  title: string;
  portfolioItems: Portfolio[];
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для PortfolioBlock ===

export type AccordionBlock = {
  _key: string;
  _type: "accordionBlock";
  items: Array<{
    _key: string;
    question: string;
    answer: any;
  }>;
};

// === Типы для FAQBlock ===
export type FaqBlock = {
  _key: string;
  _type: "faqBlock";
  title?: string;
  layout?: "accordion" | "open" | "side";
  sideButtonLabel?: string;
  pretitle?: string;
  compact?: boolean;
  banded?: boolean;
  tightTop?: boolean;
  faq: AccordionBlock;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для FAQBlock ===

// === Типы для WorkProcessBlock ===
export type WorkProcessBlock = {
  _key: string;
  _type: "workProcessBlock";
  title: string;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для WorkProcessBlock ===

// === Типы для LandingCtaBlock ===
export type LandingCtaBlock = {
  _key: string;
  _type: "landingCtaBlock";
  title: string;
  image?: {
    _type: "image";
    alt?: string;
    asset: { _ref: string; _type: "reference" };
  };
  marginTop: "small" | "medium" | "large";
  marginBottom: "small" | "medium" | "large";
};
// === Конец типов для LandingCtaBlock ===

// === Типы для BulletsBlock ===
export type BulletsBlock = {
  _key: string;
  _type: "bulletsBlock";
  title: string;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для BulletsBlock ===

// === Типы для TableBlock ===
export type TableRow = {
  _key: string;
  _type: "tableRow";
  cells: string[];
};

export type TableBlock = {
  _key: string;
  _type: "tableBlock";
  columns: string[];
  rows: TableRow[];
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для TableBlock ===

// === Типы для GridBlock ===
export type GridBlock = {
  _key: string;
  _type: "gridBlock";
  title: string;
  items: ServiceItem[];
  eyebrow?: string;
  align?: "center" | "left";
  variant?: "cards" | "answers" | "numbered";
  banded?: boolean;
  tightTop?: boolean;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для GridBlock ===

// === Типы для PricePickerBlock ===
export type PickerOption = {
  _key: string;
  id: string;
  name: string;
  price: string;
  term?: string;
  includes?: string[];
};

export type PickerChoice = {
  _key: string;
  label: string;
  picks?: string[];
  push?: string;
};

export type PickerQuestion = {
  _key: string;
  id: string;
  label: string;
  choices: PickerChoice[];
};

export type PickerTrack = {
  _key: string;
  id: string;
  label: string;
  heading: string;
  lead?: string;
  options: PickerOption[];
  questions: PickerQuestion[];
  linkLabel?: string;
  linkHref?: string;
};

export type PricePickerBlock = {
  _key: string;
  _type: "pricePickerBlock";
  eyebrow?: string;
  title: string;
  intro?: string;
  tracks: PickerTrack[];
  coversLabel?: string;
  otherLabel?: string;
  movesLabel?: string;
  noPushText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  disclaimer?: string;
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для PricePickerBlock ===

// === Типы для RelatedServicesBlock ===
export type RelatedServiceItem = {
  _id: string;
  title: string;
  slug: string;
  parentSlug?: string | null;
  grandparentSlug?: string | null;
  greatGrandparentSlug?: string | null;
  previewImage?: ImageAlt;
};

export type RelatedServicesBlock = {
  _key: string;
  _type: "relatedServicesBlock";
  title: string;
  items: RelatedServiceItem[];
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для RelatedServicesBlock ===

// === Типы для StepsBlock ===
export type StepItem = {
  _key: string;
  stepNumber: number;
  title: string;
  description?: string;
  icon?: ImageAlt;
  iconName?: string;
};

export type StepsBlock = {
  _key: string;
  _type: "stepsBlock";
  title: string;
  steps: StepItem[];
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для StepsBlock ===

// === Типы для AnimationBulletsBlock ===
export type AnimationBullet = {
  _key: string;
  _type: string;
  number: string;
  sign?: string;
  text: string;
};

export type AnimationBulletsBlock = {
  _key: string;
  _type: "animationBulletsBlock";
  title: string;
  bullets: AnimationBullet[];
  marginTop?: "small" | "medium" | "large";
  marginBottom?: "small" | "medium" | "large";
};
// === Конец типов для AnimationBulletsBlock ===

export type TabsBlock = {
  _key: string;
  _type: string;
  tabTitle: string;
  tabImage: Image;
  tabContent: any;
};

export type Category = {
  _id: string;
  _type: string;
  title: string;
  slug: string;
  language: string;
};

export type RelatedArticle = {
  _id: string;
  _type: string;
  title: string;
  excerpt: string;
  category: Category;
  slug: {
    [lang: string]: {
      current: string;
    };
  };
  publishedAt: string;
  previewImage: Image;
  /** Parent slugs of a referenced service page, empty for blog and portfolio. */
  parentPath?: string;
};

export type AuthorSocialLink = {
  _key: string;
  platform: "linkedin" | "facebook" | "whatsapp";
  url: string;
};

export type Author = {
  _id: string;
  name: string;
  role?: string;
  bio?: string;
  photo?: ImageAlt;
  socialLinks?: AuthorSocialLink[];
};

export type Blog = {
  _id: string;
  _type: string;
  title: string;
  seo: Seo;
  publishedAt: string;
  _updatedAt?: string;
  category: Category;
  author?: Author;
  previewImage: ImageAlt;
  excerpt: string;
  contentBlocks: Array<
    | TextContent
    | AccordionBlock
    | ContactMethodsBlock
    | TeamBlock
    | LocationBlock
    | ImageFullBlock
    | LogSliderBlock
    | ButtonBlock
    | ImageBulletsBlock
    | BenefitsBlock
    | ReviewsFullBlock
    | FaqBlock
    | FormMinimalBlock
    | FormFullBlock
    | BulletsBlock
    | PortfolioBlock
    | TableBlock
  >;
  serviceOffered: navLink[];
  relatedArticles: RelatedArticle[];
  language: string;
  slug: {
    [lang: string]: {
      current: string;
    };
  };
  _translations: [
    {
      slug: {
        [lang: string]: {
          current: string;
        };
      };
    },
  ];
};

// === Landing page blocks (variant A, 2026-10) ===
export type OfferListBlock = {
  _key: string;
  _type: "offerListBlock";
  eyebrow?: string;
  title: string;
  /** Short paragraph that answers the heading (2026-11-29). */
  answer?: string;
  items?: Array<{ _key: string; iconName?: string; title: string; text?: string }>;
  prices?: Array<{ _key: string; label: string; value: string; note?: string; highlight?: boolean }>;
  /** Portable Text beside the prices; same shape as TextContent.content. */
  pricesIntro?: any;
};

export type PortfolioPickBlock = {
  _key: string;
  _type: "portfolioPickBlock";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  layout?: "slider" | "grid";
  allLabel?: string;
  /** Dereferenced projects; a deleted reference arrives as null. */
  items?: Array<(Portfolio & { cardTags?: string[] }) | null>;
};

export type QuoteFormBlock = {
  _key: string;
  _type: "quoteFormBlock";
  title: string;
  subtitle?: string;
  contextLabel?: string;
  contextPlaceholder?: string;
  buttonText?: string;
  note?: string;
  formVariant?: "auto" | "short" | "quiz" | "inline";
  quizQuestions?: Array<{ _key: string; question: string; options?: string[] }>;
  returnsIntro?: string;
  returns?: Array<{ _key: string; title?: string; note?: string }>;
  form: FormStandardDocument;
};

// About page blocks (2026-11-30), schemas in src/sanity/schemaTypes/aboutBlocks.ts.
export type TimelineItem = {
  _key: string;
  year: string;
  ongoing?: boolean;
  title: string;
  text?: any[];
};

export type TimelineBlock = {
  _key: string;
  _type: "timelineBlock";
  title: string;
  nowLabel?: string;
  items?: TimelineItem[];
};

export type AboutWorkBlock = {
  _key: string;
  _type: "aboutWorkBlock";
  title: string;
  items?: Array<{
    _key: string;
    icon?: "search" | "spark" | "code";
    title: string;
    text?: string;
    links?: Array<{ _key: string; label: string; href: string }>;
  }>;
  note?: any[];
  photo?: { asset?: { _ref: string }; alt?: string; hotspot?: unknown; crop?: unknown };
};

export type AboutFactsBlock = {
  _key: string;
  _type: "aboutFactsBlock";
  title: string;
  study?: { number?: string; text?: string; linkLabel?: string; href?: string };
  profilesTitle?: string;
  profiles?: Array<{ _key: string; platform?: string; name: string; note?: string; href: string }>;
  portfolio?: { text?: string; linkLabel?: string; href?: string };
  languages?: { big?: string; text?: string };
};

// Pricing page blocks (2026-11-30), schemas in src/sanity/schemaTypes/priceBlocks.ts.
export type PriceListBlock = {
  _key: string;
  _type: "priceListBlock";
  title: string;
  intro?: string;
  sections?: Array<{
    _key: string;
    title: string;
    text?: string;
    noteTitle?: string;
    noteText?: string;
    columns?: string[];
    rows?: Array<{ _key: string; cells?: string[] }>;
  }>;
};

export type PriceAnswersBlock = {
  _key: string;
  _type: "priceAnswersBlock";
  title: string;
  items?: Array<{ _key: string; question: string; figure?: string; text?: string; linkLabel?: string; href?: string }>;
};

export type PriceTermsBlock = {
  _key: string;
  _type: "priceTermsBlock";
  title: string;
  payTitle?: string;
  payText?: string;
  links?: any[];
  othersTitle?: string;
  othersIntro?: string;
  others?: Array<{ _key: string; icon?: string; text?: string }>;
};

// Contacts page blocks (2026-12-01).
export type WorkHoursBlock = {
  _key: string;
  _type: "workHoursBlock";
  title: string;
  text?: string;
  timezone?: string;
  days?: number[];
  from?: number;
  to?: number;
  daysLabel?: string;
  cityLabel?: string;
  yourLabel?: string;
  fasterLabel?: string;
  openText?: string;
  closedText?: string;
};

export type ContactStepsBlock = {
  _key: string;
  _type: "contactStepsBlock";
  title: string;
  steps?: Array<{ _key: string; tag?: string; title: string; text?: string }>;
};

export type ContactBriefBlock = {
  _key: string;
  _type: "contactBriefBlock";
  title: string;
  intro?: string;
  items?: string[];
  copyLabel?: string;
  copiedLabel?: string;
  links?: Array<{ _key: string; label: string; href: string }>;
};

export type ContactTermsBlock = {
  _key: string;
  _type: "contactTermsBlock";
  title: string;
  cards?: Array<{ _key: string; icon?: "pin" | "talk" | "doc" | "globe"; title: string; text?: string; chips?: string[] }>;
};

export type PriceFitBlock = {
  _key: string;
  _type: "priceFitBlock";
  title: string;
  intro?: string;
  yesTitle?: string;
  yes?: string[];
  noTitle?: string;
  no?: string[];
};
