export type PortfolioFilterKey = "web" | "landing" | "seo" | "ai" | "tools";

export type PortfolioCaseLabels = {
  crumbHome?: string;
  crumbPortfolio?: string;
  client?: string;
  industry?: string;
  services?: string;
  website?: string;
  cta?: string;
  brief?: string;
  stage?: string;
  nextStage?: string;
  prevStage?: string;
  relatedServices?: string;
  similarTitle?: string;
  asideTitle?: string;
  asideText?: string;
  fallbackTitles?: {
    problem?: string;
    goal?: string;
    results?: string;
    work?: string;
    screens?: string;
    tech?: string;
  };
};

export type PortfolioPage = {
  _type: "portfolioPage";
  _id: string;
  _rev: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow?: string;
  h1?: string;
  lead?: string;
  facts?: { _key: string; value: string; label: string }[];
  gridTitle?: string;
  filterLabels?: Partial<Record<PortfolioFilterKey | "all", string>>;
  seriesLabel?: string;
  openCaseLabel?: string;
  measureTitle?: string;
  measureLead?: string;
  measureItems?: { _key: string; icon?: string; title: string; text: string }[];
  faqTitle?: string;
  faq?: { _key: string; question: string; answer: string }[];
  caseLabels?: PortfolioCaseLabels;
  content: any;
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
