import data from '../data/data.json';

export interface LinkType {
  name: string;
  href: string;
  icon?: string;
}

export interface HeaderData {
  logo_text: string;
  logo: string;
  status_badge?: string;
  phone_label?: string;
  links: LinkType[];
  button_text: string;
  button_href: string;
  phone: string;
  phone_href: string;
}

export interface FooterNewsletter {
  title: string;
  subtitle: string;
  placeholder: string;
  button_text: string;
}

export interface FooterBadge {
  label: string;
}

export interface FooterData {
  logo_text: string;
  logo: string;
  description: string;
  quick_links_title: string;
  links: LinkType[];
  support_title?: string;
  support_links?: LinkType[];
  contact_title: string;
  address: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  hours?: string;
  socials: LinkType[];
  copyright: string;
  newsletter?: FooterNewsletter;
  badges?: FooterBadge[];
  status_badge?: string;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroFloatingBadge {
  title: string;
  subtitle: string;
}

export interface HeroExperienceBadge {
  years: string;
  text: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  description: string;
  primary_button_text: string;
  primary_button_href: string;
  secondary_button_text?: string;
  secondary_button_href?: string;
  image: string;
  stats?: HeroStat[];
  floating_badge?: HeroFloatingBadge;
  experience_badge?: HeroExperienceBadge;
}

export interface AboutBadge {
  icon: string;
  text: string;
  description?: string;
}

export interface AboutExperienceBadge {
  years: string;
  text: string;
}

export interface AboutStatBadge {
  value: string;
  label: string;
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  secondary_text?: string;
  button_text?: string;
  button_href?: string;
  badges: AboutBadge[];
  experience_badge?: AboutExperienceBadge;
  stat_badge?: AboutStatBadge;
  image: string;
}

export interface ServiceItem {
  id: string;
  number?: string;
  title: string;
  description: string;
  image: string;
  link_text?: string;
  tag?: string;
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface WhyChooseItem {
  id: string;
  number?: string;
  title: string;
  description: string;
  icon?: string;
  stat?: string;
}

export interface WhyChooseTrustGauge {
  percentage: number;
  value: string;
  label: string;
}

export interface WhyChooseUsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  image: string;
  trust_gauge?: WhyChooseTrustGauge;
  floating_stat?: {
    value: string;
    label: string;
  };
  floating_badge?: {
    title: string;
    subtitle: string;
  };
  guarantees?: string[];
  items: WhyChooseItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company?: string;
  rating: number;
  quote: string;
  avatar: string;
  metric?: string;
  project_type?: string;
  focus_label?: string;
  verified_label?: string;
}

export interface TestimonialsSummary {
  rating: string;
  total_reviews: string;
  satisfaction_rate?: string;
  badge_text?: string;
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle?: string;
  summary?: TestimonialsSummary;
  items: TestimonialItem[];
}

export interface ContactChannel {
  icon: string;
  title: string;
  value: string;
  href?: string;
  tag?: string;
}

export interface ContactInfo {
  card_title: string;
  address_title: string;
  address: string;
  phone_title: string;
  phone: string;
  phone_href: string;
  email_title: string;
  email: string;
  email_href: string;
  hours_title?: string;
  hours?: string;
  security_badge?: string;
  map_image?: string;
  map_embed_url?: string;
  coordinates?: string;
  directions_label?: string;
}

export interface ContactForm {
  title: string;
  subtitle?: string;
  ssl_badge?: string;
  first_name_placeholder: string;
  last_name_placeholder: string;
  phone_placeholder: string;
  subject_placeholder: string;
  message_placeholder: string;
  submit_button: string;
  success_title?: string;
  success_message: string;
  sla_badge?: string;
  nda_badge?: string;
  spam_badge?: string;
  subject_options: string[];
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  channels?: ContactChannel[];
  form: ContactForm;
  info: ContactInfo;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSupportBox {
  title: string;
  subtitle: string;
  button_text: string;
  button_href: string;
}

export interface FaqSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  image: string;
  support_box?: FaqSupportBox;
  items: FaqItem[];
}

export const siteJson = data;
export const common = data.common;
export const template = (data.categories.ITSolutions?.templateComponents['template-1'] ||
  (data.categories as any)[Object.keys(data.categories)[0]]?.templateComponents['template-1']);
export const pages = template.pages;
export const sections = template.sections;
