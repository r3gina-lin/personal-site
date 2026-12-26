import { books } from "../data/books";
import { principles } from "../data/principles";
import { questions } from "../data/questions";
import { site } from "../data/site";
import { work } from "../data/work";
import { formatIsoDate } from "./dates";
import { getWriting, type WritingEntry } from "./writing";

function fence(lines: Array<string | undefined | false>): string {
  return lines.filter((line): line is string => line !== undefined && line !== false).join("\n") + "\n";
}

export async function homeMarkdown(): Promise<string> {
  const writing = await getWriting();
  const roles = [...work.present, ...work.previous];

  return fence([
    `# ${site.name}`,
    "",
    "## Work",
    "",
    ...roles.map((item) => `- ${item.title}, ${item.detail} (${item.years})`),
    "",
    "## Writing",
    "",
    ...writing.map(
      (entry) =>
        `- [${entry.data.title}](/writing/${entry.id}) (${formatIsoDate(entry.data.date)})`,
    ),
    "",
    "## Reading",
    "",
    ...books.map((book) => `- ${book.title}, ${book.author}`),
    "",
    "## Elsewhere",
    "",
    ...site.links.map((link) => `- [${link.label}](${link.href}), ${link.handle}`),
    "",
    "Now: /now",
    "Bookshelf: /bookshelf",
    "Colophon: /colophon",
  ]);
}

export async function writingIndexMarkdown(): Promise<string> {
  const writing = await getWriting();
  return fence([
    "# Writing",
    "",
    ...writing.map(
      (entry) =>
        `- ${formatIsoDate(entry.data.date)} · [${entry.data.title}](/writing/${entry.id}.md) — ${entry.data.description}`,
    ),
  ]);
}

export function writingMarkdown(entry: WritingEntry): string {
  const body = (entry.body ?? "")
    .replace(/^import .+$/gm, "")
    .replace(/<Sidenote>([\s\S]*?)<\/Sidenote>/g, " ($1)")
    .trim();
  return fence([
    `# ${entry.data.title}`,
    "",
    `> ${entry.data.description}`,
    "",
    formatIsoDate(entry.data.date),
    "",
    body,
  ]);
}

export function bookshelfMarkdown(): string {
  return fence([
    "# Bookshelf",
    "",
    ...books.map((book) => `- ${book.title} — ${book.author}: ${book.note}`),
  ]);
}

export function nowMarkdown(): string {
  return fence([
    "# Now",
    "",
    work.now.body,
    "",
    `Updated ${work.now.updated}`,
    "",
    `${site.listening.title} (${site.listening.year})`,
    "",
    "## Questions",
    "",
    ...questions.map((item) => `- ${item}`),
    "",
    "## Notes on building",
    "",
    ...principles.map((item) => `- ${item}`),
  ]);
}

export function colophonMarkdown(): string {
  return fence([
    "# Colophon",
    "",
    site.colophon.stack,
    "",
    `Type: ${site.colophon.prose}, ${site.colophon.meta}.`,
    "",
    site.colophon.palette,
    "",
    "Edit `src/data/` and `src/content/writing/`.",
  ]);
}

export async function llmsText(): Promise<string> {
  const writing = await getWriting();
  return fence([
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Pages",
    "",
    "- [Index](/): work, writing, reading, and links",
    "- [Writing](/writing): dated notes and essays",
    "- [Now](/now): questions, notes, and what I’m doing now",
    "- [Bookshelf](/bookshelf): reading list",
    "- [Colophon](/colophon): stack, type, palette, and where to edit copy",
    "",
    "## Writing",
    "",
    ...writing.map(
      (entry) =>
        `- [${entry.data.title}](/writing/${entry.id}): ${entry.data.description}`,
    ),
    "",
    "## Plain text",
    "",
    "- /index.md",
    "- /writing.md",
    "- /now.md",
    "- /bookshelf.md",
    "- /colophon.md",
    ...writing.map((entry) => `- /writing/${entry.id}.md`),
  ]);
}

export function markdownResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}

export function textResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
