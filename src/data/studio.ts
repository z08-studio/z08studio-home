import type { ImageMetadata } from 'astro';
import zTodo from '../assets/ztodo.png';
import zOrbit from '../assets/zorbit.png';
import planner from '../assets/previews/ztodo.webp';
import workspace from '../assets/previews/zdraft.webp';
import tabs from '../assets/previews/ztab.webp';

const author = {
  name: 'Bear Wang',
  github: 'https://github.com/boundless-forest',
} as const;

export const studio = {
  name: 'z08 studio',
  title: 'z08 studio — Open-source software and weekly newsletters',
  description:
    `Open-source tools for Mac and Chrome by ${author.name}. Explore zTodo, zOrbit, zDraft and Ztab, and read five weekly newsletters about AI, Obsidian, Skills, Crypto and Hacker News.`,
  share: {
    title: 'z08 studio — Open-source apps and newsletters',
    description: `Get zTodo, zOrbit and zDraft for Mac or Ztab for Chrome. Read five weekly newsletters by ${author.name}.`,
    imageAlt: 'The z08 studio wordmark above the zTodo, zOrbit, zDraft and Ztab icons against blue mountains at dusk.',
  },
  github: 'https://github.com/z08-studio',
  calendar: 'https://thisweeknewsletter.com/',
  author,
} as const;

export interface Tool {
  /** The repository name in the studio's GitHub organization. */
  id: string;
  name: string;
  tagline: string;
  details: [string, string];
  action: string;
  href: `https://${string}`;
  icon: string | ImageMetadata;
  preview: 'dial' | {
    image: ImageMetadata;
    alt: string;
    /** The leading edge and vertical center in image fractions. Scale is relative to phone width. */
    detail: { left: number; centerY: number; scale: number };
  };
}

export const tools: Tool[] = [
  {
    id: 'ztodo',
    name: 'zTodo',
    tagline: 'A daily planner for Mac.',
    details: ['Plan tasks around your meetings.', 'Set a timer for one task or several.'],
    action: 'Explore zTodo',
    href: 'https://ztodo.app/',
    icon: zTodo,
    preview: {
      image: planner,
      alt: 'Today in zTodo, with two meetings, a task list and a running focus timer.',
      detail: { left: .18, centerY: .54, scale: 2.92 },
    },
  },
  {
    id: 'zorbit',
    name: 'zOrbit',
    tagline: 'A rotary app switcher for Mac.',
    details: ['Tap Option–Tab to switch back.', 'Hold to pick an app or ChatGPT session.'],
    action: 'Download for Mac',
    href: `${studio.github}/zorbit/releases/download/v1.6.0/zOrbit-1.6.0-macOS.zip`,
    icon: zOrbit,
    preview: 'dial',
  },
  {
    id: 'zdraft',
    name: 'zDraft',
    tagline: 'A writing space for Mac.',
    details: ['Draft replies outside the chat box.', 'Revisit earlier versions as you write.'],
    action: 'Download for Mac',
    href: 'https://zdraft.app/downloads/zdraft.dmg',
    icon: '/images/zdraft.svg',
    preview: {
      image: workspace,
      alt: 'A draft in zDraft with its Chinese translation beneath the original message.',
      detail: { left: .22, centerY: .59, scale: 2.34 },
    },
  },
  {
    id: 'ztab',
    name: 'Ztab',
    tagline: 'A tab manager for Chrome.',
    details: ['See all your tabs in one panel.', 'Pin a tab across windows.'],
    action: 'Add to Chrome',
    href: 'https://chromewebstore.google.com/detail/fakbifeeblnopdhicpmhhmcdhmefphjp',
    icon: '/images/ztab.svg',
    preview: {
      image: tabs,
      alt: 'The Ztab side panel while a tab is being moved to another Chrome window.',
      detail: { left: 0, centerY: .52, scale: 1.56 },
    },
  },
];

export const newsletters = [
  { day: 'Monday', topic: 'AI', summary: 'New models and how to use them', href: 'https://thatweekinai.substack.com/' },
  { day: 'Tuesday', topic: 'Obsidian', summary: 'Plugins, themes and workflows', href: 'https://thisweekinobsidian.substack.com/' },
  { day: 'Wednesday', topic: 'Skills', summary: 'Agent skills for everyday tasks', href: 'https://thisweekinskills.substack.com/' },
  { day: 'Thursday', topic: 'Crypto', summary: 'Protocols, governance and research', href: 'https://thatweekincrypto.substack.com/' },
  { day: 'Friday', topic: 'HN', summary: 'Hacker News stories and debates', href: 'https://thisweekinhn.substack.com/' },
] as const;
