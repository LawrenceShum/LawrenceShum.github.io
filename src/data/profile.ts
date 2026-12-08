import type { IconName } from './icons';

export const profile = {
  name: 'Ruihong Cen',
  role: 'PhD Student in Computer Science',
  affiliation: 'National University of Singapore',
  affiliationUrl: 'https://www.comp.nus.edu.sg/',
  // Put a portrait in public/images/ and set its path here, e.g. '/images/profile.jpg'.
  // Until then the homepage shows the Stanford bunny render.
  photo: '',
};

export const interests = [
  'Computer graphics',
  'Physical AI',
  'AIGC',
];

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}

// Shown on the homepage, the About page's Contact section, and the footer.
export const socialLinks: SocialLink[] = [
  { label: 'Email', href: 'mailto:ruihongcen11@gmail.com', icon: 'email' },
  { label: 'GitHub', href: 'https://github.com/LawrenceShum', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ruihong-cen-19a5b7309/', icon: 'linkedin' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=svyEX3oAAAAJ&hl=en', icon: 'scholar' },
];

export interface TimelineEntry {
  title: string;
  org: string;
  period: string;
}

export const education: TimelineEntry[] = [
  {
    title: 'Ph.D. in Computer Science',
    org: 'National University of Singapore',
    period: '2025 – 2029 (expected)',
  },
  {
    title: 'M.E. in Computer Science',
    org: 'Nankai University',
    period: '2021 – 2024',
  },
  {
    title: 'B.E. in Process Equipment & Controls',
    org: 'South China University of Technology',
    period: '2017 – 2021',
  },
];

// Research positions, internships, teaching. The section is hidden while empty.
export const experience: TimelineEntry[] = [];
