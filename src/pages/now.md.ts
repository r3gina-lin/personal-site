import type { APIRoute } from "astro";
import { markdownResponse, nowMarkdown } from "../lib/plain";

export const GET: APIRoute = () => markdownResponse(nowMarkdown());
