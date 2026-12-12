export type SocialPlatformId = 'instagram' | 'linkedin' | 'x' | 'youtube' | 'reddit';

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  href: string;
  ariaLabel: string;
}

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/ayvansolutions',
    ariaLabel: 'Visit Ayvan Solutions on Instagram',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayvan-solutions-483b8b413/',
    ariaLabel: 'Visit Ayvan Solutions on LinkedIn',
  },
  {
    id: 'x',
    name: 'X',
    href: 'https://x.com/ayvan_solutions',
    ariaLabel: 'Visit Ayvan Solutions on X',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://www.youtube.com/@AyvanSolutions',
    ariaLabel: 'Visit Ayvan Solutions on YouTube',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    href: 'https://www.reddit.com/user/Ayvan_solutions/',
    ariaLabel: 'Visit Ayvan Solutions on Reddit',
  },
];
