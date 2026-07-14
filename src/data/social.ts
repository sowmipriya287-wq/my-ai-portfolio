export interface SocialItem {
  id: string;
  platform: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialItem[] = [
  {
    id: '1',
    platform: 'GitHub',
    url: 'https://github.com',
    icon: 'github',
  },
  {
    id: '2',
    platform: 'LinkedIn',
    url: 'https://linkedin.com',
    icon: 'linkedin',
  },
  {
    id: '3',
    platform: 'Twitter',
    url: 'https://twitter.com',
    icon: 'twitter',
  }
];
