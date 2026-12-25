/**
 * Site-wide copy and links.
 * Edit this file to replace the bio, city, listening note, and outbound links.
 */

export const site = {
  name: "Regina Lin",
  title: "Regina Lin",
  catalog: "RL-01",
  updated: "2026",
  description:
    "Regina Lin writes about building companies, research habits, and small teams.",
  bio: [
    "I’m Regina. I build companies, and I try to think about them the way a researcher thinks about a stubborn question: slowly, in writing, and with the draft left visible.",
    "This is a small index of that work — notes, questions, and what I’m doing now.",
  ],
  links: [
    {
      label: "X",
      href: "https://x.com/reggitales",
    },
    {
      label: "GitHub",
      href: "https://github.com/",
    },
    {
      label: "Email",
      href: "mailto:hello@example.com",
    },
  ],
  place: {
    city: "San Francisco",
    timezone: "America/Los_Angeles",
  },
  listening: {
    label: "Listening",
    title: "Bill Evans — Peace Piece",
    year: "1958",
  },
  colophon: {
    stack: "Astro, with notes kept as Markdown and MDX.",
    prose: "IBM Plex Mono",
    meta: "IBM Plex Mono, with tabular figures",
    palette:
      "Archival off-white #F9F8F6, warm-black text, muted gray, hairline rules, and a single cobalt accent. Dark mode uses #10100F and #EAE7E0.",
  },
} as const;
