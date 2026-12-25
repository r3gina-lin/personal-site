/**
 * Site-wide copy and links.
 * Edit this file to replace the bio, city, and outbound links.
 */

export const site = {
  name: "Regina Lin",
  title: "Regina Lin",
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
  colophon: {
    stack: "Astro, with notes kept as Markdown and MDX.",
    prose: "Inter",
    meta: "Inter, with tabular figures",
    palette:
      "Off-white #FAFAFA, near-black text, muted gray, and hairline rules. Dark mode uses #111111 and #EDEDED.",
  },
} as const;
