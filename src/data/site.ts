/**
 * Site-wide copy and links.
 * Edit this file to replace the listening note and outbound links.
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
      handle: "@reggitales",
      href: "https://x.com/reggitales",
    },
    {
      label: "GitHub",
      handle: "github.com",
      href: "https://github.com/",
    },
    {
      label: "Email",
      handle: "hello@example.com",
      href: "mailto:hello@example.com",
    },
  ],
  listening: {
    title: "Bill Evans — Peace Piece",
    year: "1958",
  },
  colophon: {
    stack: "Astro, with notes kept as Markdown and MDX.",
    prose: "Switzer",
    meta: "a Söhne-style neo-grotesk stack",
    palette:
      "Near-white #FDFDFC, near-black text, and a soft gray. Dark mode uses #111110 and warm off-white type.",
  },
} as const;
