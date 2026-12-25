/**
 * Site-wide copy and links.
 * Everything marked placeholder is filler for the first version.
 * Edit this file to replace the bio, city, and outbound links.
 */

export const site = {
  name: "Regina Lin",
  title: "Regina Lin",
  description:
    "Placeholder personal site for Regina Lin: writing, research notes, questions, work, and a small bookshelf.",
  placeholderNotice:
    "First version. The sentences on this site are placeholder copy, written so the structure can be judged before the real notes go in.",
  bio: [
    "I’m Regina. I build companies, and I try to think about them the way a researcher thinks about a stubborn question: slowly, in writing, and with the draft left visible.",
    "This page is a first sketch of a personal site. The notes below are filler. They are here so the index, the margins, and the reading pages can be lived with before the real work replaces them.",
  ],
  links: [
    {
      label: "X",
      href: "https://x.com/reggitales",
      detail: "@reggitales",
    },
    {
      label: "GitHub",
      href: "https://github.com/",
      detail: "placeholder link",
      placeholder: true,
    },
    {
      label: "Email",
      href: "mailto:hello@example.com",
      detail: "hello@example.com · placeholder",
      placeholder: true,
    },
  ],
  place: {
    city: "San Francisco",
    timezone: "America/Los_Angeles",
    placeholder: true,
    note: "City and timezone are placeholders.",
  },
  colophon: {
    stack: "Astro, with notes kept as Markdown and MDX.",
    prose: "Newsreader",
    meta: "IBM Plex Mono",
    palette:
      "Warm paper: off-white ground, ink text, a quiet clay accent. Dark mode keeps the same warmth on a deep brown ground.",
  },
} as const;

export type SiteLink = (typeof site.links)[number];
