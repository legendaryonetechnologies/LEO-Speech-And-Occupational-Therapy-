export type ServiceCategory =
  | 'all'
  | 'speech'
  | 'occupational'
  | 'caregiver';

export interface ServiceOffering {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortLabel: string;
  audience: string;
  description: string;
  enquiryIncludes: string[];
  roleLabel: string;
  accent: 'lilac' | 'teal';
}

export interface PathwayStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspect: 'landscape' | 'wide';
}

export interface EnvironmentFeature {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ContactMethod = 'email' | 'phone' | 'in-person';

export type PreferredDay = 'Weekday morning' | 'Weekday afternoon' | 'Saturday morning' | 'Flexible';

export interface EnquiryFormState {
  contactAlias: string;
  contactMethod: ContactMethod;
  contactDetail: string;
  serviceId: string;
  audienceType: 'Family / Caregiver enquiry' | 'Adult self-enquiry' | 'General appointment question';
  preferredDay: PreferredDay;
  note: string;
}

export interface EnquiryErrors {
  contactAlias?: string;
  contactDetail?: string;
  serviceId?: string;
  note?: string;
}
