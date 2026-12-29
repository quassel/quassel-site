export const SITE = {
  title: 'Quassel IRC',
  tagline: 'Chat comfortably. Everywhere.',
  description:
    'Quassel IRC is a modern, cross-platform, distributed IRC client based on the Qt framework.',
  url: 'https://quassel-irc.net',
  productionUrl: 'https://quassel-irc.org',
  repoUrl: 'https://github.com/quassel/quassel',
  siteRepoUrl: 'https://github.com/quassel/quassel-site',
  bugTrackerUrl: 'https://bugs.quassel-irc.org',
  wikiUrl: 'https://bugs.quassel-irc.org/projects/quassel-irc/wiki',
  mailingListsUrl: 'https://lists.quassel-irc.org',
  ircUrl: 'ircs://irc.libera.chat:6697/%23quassel',
  webchatUrl: 'https://web.libera.chat/?channels=#quassel',
  codeSigningPolicyUrl: 'https://github.com/quassel/quassel/blob/master/CODE_SIGNING_POLICY.md',
  copyrightStartYear: 2005,
} as const;

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'News', href: '/news/' },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'About Quassel', href: '/about/', description: 'Architecture & core team' },
      { label: 'Features', href: '/features/', description: 'What Quassel can do' },
      { label: 'Screenshots', href: '/screenshots/', description: 'Quassel across platforms' },
    ],
  },
  { label: 'Downloads', href: '/downloads/' },
  { label: 'Get Involved', href: '/get-involved/' },
  { label: 'Bugs/Requests', href: SITE.bugTrackerUrl, external: true },
  { label: 'Docs/Wiki', href: SITE.wikiUrl, external: true },
];

export interface AuthorInfo {
  id: string;
  name: string;
  role: string;
  github?: string;
}

export const AUTHORS: Record<string, AuthorInfo> = {
  Sputnick: {
    id: 'Sputnick',
    name: "Manuel 'Sputnick' Nickschas",
    role: 'Core Developer',
    github: 'https://github.com/Sput42',
  },
  EgS: {
    id: 'EgS',
    name: "Marcus 'EgS' Eggenberger",
    role: 'Core Developer',
  },
  'Quassel Team': {
    id: 'Quassel Team',
    name: 'The Quassel IRC Team',
    role: 'Project Maintainers',
  },
};

export function getAuthor(key: string): AuthorInfo {
  return (
    AUTHORS[key] ?? {
      id: key,
      name: key,
      role: 'Contributor',
    }
  );
}
