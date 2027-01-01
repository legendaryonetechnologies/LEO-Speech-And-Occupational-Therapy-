import accessibleSpaceImg from '../assets/accessible-space.jpg';
import consultationRoomImg from '../assets/consultation-room.jpg';
import heroTherapyRoomImg from '../assets/hero-therapy-room.jpg';
import legendaryOneLogo from '../assets/legendary-one-logo.png';
import sensoryActivitiesImg from '../assets/sensory-activities.jpg';
import type {
  EnvironmentFeature,
  FaqItem,
  GalleryPhoto,
  PathwayStep,
  PreferredDay,
  ServiceCategory,
  ServiceOffering,
} from '../types/site';

/**
 * Centralized configuration for LEO Speech & Occupational Therapy.
 * Future clinic owners can replace placeholder copy, contact details,
 * imagery, and service options in this single file.
 */
export const siteConfig = {
  businessName: 'LEO Speech & Occupational Therapy',
  shortName: 'LEO Therapy',
  vertical: 'Speech and occupational therapy practice',
  demoNotice: 'Fictional business website demo by Legendary One.',
  welcomeTamil: 'அனைவரும் வரவேற்கப்படுகிறார்கள்',
  welcomeTamilTranslation: 'Everyone is welcome',

  developer: {
    name: 'Legendary One',
    tagline: 'Where Innovation Meets Excellence.',
    credit: 'Designed by Legendary One — Where Innovation Meets Excellence.',
    websiteUrl: 'https://www.legendaryone.in',
    logoSrc: legendaryOneLogo,
    logoAlt: 'Legendary One logo',
  },

  /**
   * Unconfigured placeholder contact details.
   * Keep these null/placeholder until verified clinic details are ready.
   * Click-to-call, email, and WhatsApp links remain intentionally hidden.
   */
  contactPlaceholders: {
    location: '[City / Neighbourhood — to be configured]',
    hours: '[Operating days & hours — to be configured]',
    phone: '[Verified clinic phone — not configured in demo]',
    email: '[Verified clinic email — not configured in demo]',
    whatsapp: '[WhatsApp desk — not configured in demo]',
  },

  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Pathway', href: '#pathway' },
    { label: 'Environment', href: '#environment' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    eyebrow: 'Speech & Occupational Therapy Practice • Demo',
    headline: 'A welcoming space for communication and daily participation.',
    subheadline:
      'Explore appointment information for speech-language consultations, occupational therapy sessions, and caregiver conversations—thoughtfully arranged for families and adults seeking a calm, respectful first step.',
    primaryCta: 'Request an appointment',
    secondaryCta: 'Explore support services',
    image: {
      src: heroTherapyRoomImg,
      alt: 'Bright, calm therapy room with white plaster walls, lilac linen cushions, pale teal shelving holding neutral wooden blocks, a natural oak work table, and sheer curtains',
    },
    captionLabel: 'Calm clinic interior concept',
    captionNote: 'Illustrative demo photography — no patient identities shown.',
  },

  serviceCategories: [
    { id: 'all', label: 'All services' },
    { id: 'speech', label: 'Speech & Communication' },
    { id: 'occupational', label: 'Occupational & Daily Living' },
    { id: 'caregiver', label: 'Caregiver & Planning' },
  ] as { id: ServiceCategory; label: string }[],

  services: [
    {
      id: 'speech-consultation',
      title: 'Speech-language therapy consultation',
      category: 'speech',
      categoryLabel: 'Speech & Communication',
      shortLabel: 'Speech consultation',
      audience: 'Families & adults',
      description:
        'An introductory appointment enquiry covering general communication questions, listening preferences, and how initial sessions are typically scheduled at the practice.',
      enquiryIncludes: [
        'Preferred day or time band',
        'Language comfort for scheduling calls',
        'Choice of family or adult appointment enquiry',
      ],
      roleLabel: 'Speech-Language Team (Demo Role)',
      accent: 'lilac',
    },
    {
      id: 'occupational-consultation',
      title: 'Occupational therapy consultation',
      category: 'occupational',
      categoryLabel: 'Occupational & Daily Living',
      shortLabel: 'Occupational consultation',
      audience: 'Families & adults',
      description:
        'Appointment information for exploring everyday routine comfort, sensory-considerate pacing, and desk- or activity-based practical support in an unhurried setting.',
      enquiryIncludes: [
        'Step-free or quiet-room seating preference',
        'Preferred visit timing (morning or afternoon)',
        'Contact alias for scheduling follow-up',
      ],
      roleLabel: 'Occupational Therapy Team (Demo Role)',
      accent: 'teal',
    },
    {
      id: 'caregiver-consultation',
      title: 'Caregiver consultation',
      category: 'caregiver',
      categoryLabel: 'Caregiver & Planning',
      shortLabel: 'Caregiver consultation',
      audience: 'Parents, partners & family members',
      description:
        'Information for caregivers looking to arrange an initial orientation conversation about appointment logistics, shared communication expectations, and how visits are paced.',
      enquiryIncludes: [
        'Whether a companion plans to attend',
        'Preferred callback window or email note',
        'General scheduling questions (no medical files)',
      ],
      roleLabel: 'Family Liaison Desk (Demo Role)',
      accent: 'lilac',
    },
    {
      id: 'assessment-appointment',
      title: 'Assessment appointment information',
      category: 'caregiver',
      categoryLabel: 'Caregiver & Planning',
      shortLabel: 'Assessment info',
      audience: 'Families & adults',
      description:
        'Clear overview of what to expect when enquiring about an introductory appointment window, including session structure reminders and what administrative details a real clinic would later request.',
      enquiryIncludes: [
        'Clarification on enquiry vs. confirmed booking',
        'Basic scheduling format preferences',
        'Practical arrival and preparation reminders',
      ],
      roleLabel: 'Appointment Desk (Demo Role)',
      accent: 'teal',
    },
  ] as ServiceOffering[],

  pathway: {
    eyebrow: 'Appointment pathway',
    heading: 'Clear steps from first enquiry to a confirmed visit.',
    intro:
      'Sending an enquiry helps start a conversation—it is never an automatic booking or clinical intake. Here is how an appointment request flows in a real practice setup.',
    image: {
      src: consultationRoomImg,
      alt: 'Welcoming consultation nook with two curved armchairs in muted lilac and soft teal beside a warm oak side table and sheer white curtains',
    },
    steps: [
      {
        number: '01',
        title: 'Share a minimal enquiry',
        summary: 'Pick a service interest and preferred time band.',
        detail:
          'Only a contact alias and general scheduling preference are needed here. No diagnoses, reports, or identity documents are requested.',
      },
      {
        number: '02',
        title: 'Availability review',
        summary: 'A coordinator checks suitable clinic windows.',
        detail:
          'In a live practice, the appointment desk reviews your preferred day and replies using your chosen contact method with open options.',
      },
      {
        number: '03',
        title: 'Mutual confirmation',
        summary: 'A slot is reserved only after both sides confirm.',
        detail:
          'Appointment times, fee schedules, and any administrative forms are shared directly by the verified practice before a visit is finalised.',
      },
      {
        number: '04',
        title: 'Prepare comfortably',
        summary: 'Arrive at an unhurried, accessible setting.',
        detail:
          'Visitors receive clear arrival notes—such as step-free entry and quiet waiting space options—so the first visit feels calm and predictable.',
      },
    ] as PathwayStep[],
  },

  environment: {
    eyebrow: 'Accessible clinic environment',
    heading: 'Calm rooms designed for comfort, clarity, and focus.',
    intro:
      'A supportive space begins before any conversation starts. Our demo gallery illustrates soft daylight, natural textures, step-free pathways, and neutral materials suited for both families and adults.',
    photos: [
      {
        id: 'waiting-lounge',
        src: accessibleSpaceImg,
        alt: 'Bright, step-free clinic waiting corner with matte terrazzo floor, curved pale teal wall, cream bench with lilac throw pillow, and wide doorway',
        title: 'Step-free waiting lounge',
        caption:
          'Wide threshold-free entry, uncluttered sightlines, and cushioned seating help visitors settle in calmly.',
        aspect: 'wide',
      },
      {
        id: 'tactile-materials',
        src: sensoryActivitiesImg,
        alt: 'Neutral wooden pegboard, soft matte teal and lilac silicone grip rings, woven linen swatches, river pebbles, and wooden balance blocks arranged on a warm oak tabletop',
        title: 'Neutral daily-living materials',
        caption:
          'Tactile wooden, ceramic, and woven resources arranged cleanly without harsh glare or visual clutter.',
        aspect: 'landscape',
      },
      {
        id: 'consultation-nook',
        src: consultationRoomImg,
        alt: 'Quiet consultation corner with muted lilac and soft teal armchairs around a warm oak side table in soft morning light',
        title: 'Unhurried consultation corner',
        caption:
          'Soft acoustic textiles and diffused morning light create a respectful setting for adult and caregiver conversations.',
        aspect: 'landscape',
      },
    ] as GalleryPhoto[],
    features: [
      {
        id: 'step-free',
        title: 'Step-free arrival',
        description: 'Concept layout emphasises wide doorways, smooth flooring, and clear movement paths.',
      },
      {
        id: 'sensory-calm',
        title: 'Low-glare lighting',
        description: 'Filtered daylight and muted lilac/teal finishes avoid harsh visual noise.',
      },
      {
        id: 'all-ages',
        title: 'Adult & family seating',
        description: 'Neutral, dignified furnishings designed to welcome both adults and accompanying caregivers.',
      },
      {
        id: 'privacy',
        title: 'No exposed records',
        description: 'Clean reception and room concepts keep personal information away from public view.',
      },
    ] as EnvironmentFeature[],
  },

  faq: {
    eyebrow: 'Session preparation FAQ',
    heading: 'Practical answers before you enquire.',
    intro:
      'These notes explain what this website demo covers and what a basic appointment enquiry includes. They do not constitute clinical or medical advice.',
    items: [
      {
        id: 'enquiry-vs-booking',
        question: 'Does submitting the form confirm an appointment?',
        answer:
          'No. On this website demo, submitting the form only generates a local preview in your browser so you can review your preferences. Even on a live clinic site, an enquiry simply initiates a scheduling conversation—an appointment is confirmed only after the practice replies and agrees on a time.',
      },
      {
        id: 'what-to-include',
        question: 'What information should I include in an appointment enquiry?',
        answer:
          'Keep it simple: a preferred name or alias, which service area you are asking about, a suitable contact method, and your preferred day or time band. Please do not share medical diagnoses, test results, medication details, or government ID numbers in a website enquiry form.',
      },
      {
        id: 'adult-and-family',
        question: 'Is this practice concept only for children, or for adults too?',
        answer:
          'The demo is designed for both families and adults looking for speech-language or occupational therapy appointment information. The visual tone, neutral materials, and seating concepts are intentionally welcoming across age groups.',
      },
      {
        id: 'fees-and-hours',
        question: 'Where can I see consultation fees, timings, and the clinic address?',
        answer:
          'Because LEO Speech & Occupational Therapy is a fictional website demo by Legendary One, real fees, clinic hours, clinician profiles, and street addresses are intentionally omitted. Placeholder slots are shown so a real practice owner can later insert verified information.',
      },
      {
        id: 'preparing-first-visit',
        question: 'How would visitors typically prepare for an initial consultation?',
        answer:
          'When a real clinic confirms your appointment, they will share exact arrival directions, parking or access details, and any optional paperwork to bring along. You are also welcome to note down general comfort preferences—such as quiet seating or preferred language—ahead of time.',
      },
      {
        id: 'data-privacy',
        question: 'Where does the information I type into this demo form go?',
        answer:
          'Nowhere. This site is a static frontend demo with no backend server, database, email sender, or analytics tracker. Everything you type stays strictly in your browser memory and clears when you click Reset or refresh the page.',
      },
    ] as FaqItem[],
  },

  enquiry: {
    eyebrow: 'Appointment enquiry (demo)',
    heading: 'Request appointment information.',
    subtext:
      'Use this local preview form to choose a service interest and preferred scheduling window. Nothing is transmitted or stored externally.',
    preferredDays: [
      'Weekday morning',
      'Weekday afternoon',
      'Saturday morning',
      'Flexible',
    ] as PreferredDay[],
    audienceOptions: [
      'Family / Caregiver enquiry',
      'Adult self-enquiry',
      'General appointment question',
    ] as const,
    demoDisclaimer: 'Demo only — no enquiry has been sent.',
    privacyNote:
      'Local preview only: please do not enter health details, diagnoses, patient records, financial details, or ID documents.',
  },
};
