import type { APIRoute } from "astro";
import { bookshelfMarkdown, markdownResponse } from "../lib/plain";

export const GET: APIRoute = () => markdownResponse(bookshelfMarkdown());
