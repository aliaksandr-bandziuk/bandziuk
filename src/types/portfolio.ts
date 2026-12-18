export type ContentBlock = any;

export type ImageAlt = {
  _key: string;
  _type: "image";
  alt?: string;
  asset: {
    _ref: string;
    _type: "reference";
  };
};

export type ImageWithMetadata = {
  _key?: string;
  _type: "image";
  alt?: string;
  asset: {
    _id: string;
    url: string;
    metadata: {
      dimensions: {
        width: number;
        height: number;
        aspectRatio: number;
      };
    };
  };
};

export type Technology = {
  _key: string;
  _id: string;
  title: string;
  slug: { [lang: string]: { current: string } };
  svg: string;
};

export type ProjectCategory = {
  _id: string;
  title: string;
  slug: { [lang: string]: { current: string } };
};

export type Service = {
  _id: string;
  title: string;
  slug: { [lang: string]: { current: string } };
};

export type Seo = {
  metaTitle: string;
  metaDescription: string;
};

// Тип для ссылки «website» в буллете
export type WebsiteLink = {
  _type: "website";
  type: "link";
  linkLabel: string;
  linkDestination: string;
};

// Тип для текстового варианта «website» в буллете
export type WebsiteText = {
  _type: "website";
  type: "text";
  text: string;
};

// Объединённый тип для поля website
export type WebsiteField = WebsiteLink | WebsiteText;

// Тип одного буллета портфолио
export type KeyFeature = {
  _key: string;
  clientName: string;
  industry: string;
  services: Service[];
  website: WebsiteField;
};

export type Challenges = {
  _key: string;
  _type: "challenge";
  problem: ContentBlock;
  task: ContentBlock;
  results: ContentBlock;
  workDone: ContentBlock;
};

export type Screenshot = {
  _key: string;
  _type: "screenshot";
  title: string;
  image: ImageWithMetadata;
  caption?: ContentBlock;
};

export type PortfolioSectionTitles = {
  problem?: string;
  goal?: string;
  results?: string;
  work?: string;
  screens?: string;
  tech?: string;
};

/** A service page linked under a case; the path is built from the slug chain. */
export type PortfolioRelatedPage = {
  _id: string;
  title: string;
  slug?: string;
  parentSlug?: string;
  grandparentSlug?: string;
  greatGrandparentSlug?: string;
};

/** The fields a case card needs (list page, series link, similar cases). */
export type PortfolioCard = {
  _id: string;
  title: string;
  slug: { [lang: string]: { current: string } };
  language: string;
  previewImage: ImageAlt;
  cardTags?: string[];
  categories?: string[];
  featured?: boolean;
  series?: string;
  publishedAt?: string;
  keyFeatures?: { industry?: string; services?: Service[] };
};

export type Portfolio = {
  _id: string;
  _type: "portfolio";
  title: string;
  seo: Seo;
  fullTitle: string;
  excerpt: string;
  keyFeatures: KeyFeature;
  /** Up to 3 short card tags; the first is highlighted (a number from the case). */
  cardTags?: string[];
  brief?: string;
  sectionTitles?: PortfolioSectionTitles;
  categories?: string[];
  featured?: boolean;
  series?: string;
  relatedPages?: PortfolioRelatedPage[];
  previewImage: ImageAlt;
  challenges: Challenges;
  screenshots: Screenshot[];
  mainContent: ContentBlock[];
  technologiesUsed: Technology[];
  publishedAt: string;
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
