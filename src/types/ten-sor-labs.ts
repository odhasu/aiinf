export interface TenSorMediaAsset {
  src: string;
  alt: string;
  kind: "image" | "video";
}

export interface TenSorComparisonItem {
  label: string;
  before: TenSorMediaAsset;
  after: TenSorMediaAsset;
  initialPosition?: number;
}

export interface TenSorFaqItem {
  question: string;
  answer: string;
}

export interface TenSorFooterGroup {
  label: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

export interface TenSorCarouselCard extends TenSorMediaAsset {
  id: string;
}
