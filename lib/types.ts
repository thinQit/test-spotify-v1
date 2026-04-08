export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface SectionBase {
  id: string;
  type: string;
  layout: string;
  headline: string;
  subheadline: string;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
  content?: Record<string, unknown>;
}

export interface PageConfig {
  path: string;
  name: string;
  sections: SectionBase[];
}

export interface SiteMeta {
  title: string;
  description: string;
}

export interface ProjectBlueprint {
  projectName: string;
  displayName: string;
  tagline: string;
  pages: PageConfig[];
  navigation: {
    items: NavItem[];
  };
  seoMeta: SiteMeta;
}
