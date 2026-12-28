import type { APIRoute } from "astro";
import { markdownResponse, writingMarkdown } from "../../lib/plain";
import { getWriting } from "../../lib/writing";

export async function getStaticPaths() {
  const entries = await getWriting();
  return entries.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export const GET: APIRoute = ({ props }) => markdownResponse(writingMarkdown(props.entry));
