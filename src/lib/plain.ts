import { books } from "../data/books";
import { principles } from "../data/principles";
import { questions } from "../data/questions";
import { site } from "../data/site";
import { work } from "../data/work";
import { formatIsoDate } from "./dates";
import { getWriting, groupByYear, type WritingEntry } from "./writing";

function fence(lines: Array<string | undefined | false>): string {
  return lines.filter((line): line is string => line !== undefined && line !== false).join("\n") + "\n";
}

export async function homeMarkdown(): Promise<string> {
  const writing = await getWriting();
  const groups = groupByYear(writing);

  return fence([
    `# ${site.name}`,
    "",
    `> ${site.placeholderNotice}`,
    "",
    ...site.bio.flatMap((paragraph) => [paragraph, ""]),
    "## Elsewhere",
    "",
    ...site.links.map((link) => `- [${link.label}](${link.href})${link.placeholder ? " (placeholder)" : ""}`),
    "",
    `Place: ${site.place.city} (${site.place.timezone})${site.place.placeholder ? " — placeholder" : ""}`,
    "",
    "## Writing & research notes",
    "",
    ...groups.flatMap((group) => [
      `### ${group.year}`,
      "",
      ...group.entries.map(
        (entry) =>
          `- ${formatIsoDate(entry.data.date)} · [${entry.data.title}](/writing/${entry.id}) — ${entry.data.description} (${entry.data.format}, ${entry.data.maturity})`,
      ),
      "",
    ]),
    "## Things I'm thinking about",
    "",
    ...questions.map((item) => `- ${item.text}`),
    "",
    "## Notes on building",
    "",
    ...principles.map((item) => `- ${item.text}`),
    "",
    "## Work",
    "",
    "### Presently",
    "",
    ...work.present.map((item) => `- ${item.title} (${item.years}) — ${item.detail}`),
    "",
    "### Previously",
    "",
    ...work.previous.map((item) => `- ${item.title} (${item.years}) — ${item.detail}`),
    "",
    "## Now",
    "",
    work.now.body,
    "",
    `Updated ${work.now.updated}`,
    "",
    "## Bookshelf",
    "",
    ...books.map(
      (book) =>
        `- ${book.title} — ${book.author}${book.favorite ? " (favorite)" : ""}: ${book.note}`,
    ),
    "",
    "Full shelf: /bookshelf",
    "Colophon: /colophon",
  ]);
}

export async function writingIndexMarkdown(): Promise<string> {
  const writing = await getWriting();
  const groups = groupByYear(writing);
  return fence([
    "# Writing & research notes",
    "",
    "> Placeholder index.",
    "",
    ...groups.flatMap((group) => [
      `## ${group.year}`,
      "",
      ...group.entries.map(
        (entry) =>
          `- ${formatIsoDate(entry.data.date)} · [${entry.data.title}](/writing/${entry.id}.md) — ${entry.data.description} (${entry.data.format}, ${entry.data.maturity}, ${entry.data.words} words)`,
      ),
      "",
    ]),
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
    `${formatIsoDate(entry.data.date)} · ${entry.data.format} · ${entry.data.maturity} · ${entry.data.words} words${entry.data.placeholder ? " · placeholder copy" : ""}`,
    "",
    body,
  ]);
}

export function bookshelfMarkdown(): string {
  return fence([
    "# Bookshelf",
    "",
    "> Placeholder reading list. Favorites are marked.",
    "",
    ...books.map(
      (book) =>
        `- ${book.title} — ${book.author}${book.favorite ? " (favorite)" : ""}: ${book.note}`,
    ),
  ]);
}

export function colophonMarkdown(): string {
  return fence([
    "# Colophon",
    "",
    site.colophon.stack,
    "",
    `Type: ${site.colophon.prose} for prose; ${site.colophon.meta} for metadata.`,
    "",
    site.colophon.palette,
    "",
    site.placeholderNotice,
    "",
    "Edit `src/data/` and `src/content/writing/`.",
    "",
    `Place: ${site.place.city}, ${site.place.timezone}. ${site.place.note}`,
  ]);
}

export async function llmsText(): Promise<string> {
  const writing = await getWriting();
  return fence([
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    site.placeholderNotice,
    "",
    "## Pages",
    "",
    "- [Index](/): bio, writing, questions, principles, work, now, shelf",
    "- [Writing](/writing): dated notes and essays",
    "- [Bookshelf](/bookshelf): placeholder reading list",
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
