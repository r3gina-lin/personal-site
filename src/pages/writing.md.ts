import type { APIRoute } from "astro";
import { markdownResponse, writingIndexMarkdown } from "../lib/plain";

export const GET: APIRoute = async () => markdownResponse(await writingIndexMarkdown());
