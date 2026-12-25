import type { APIRoute } from "astro";
import { colophonMarkdown, markdownResponse } from "../lib/plain";

export const GET: APIRoute = () => markdownResponse(colophonMarkdown());
