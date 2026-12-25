import type { APIRoute } from "astro";
import { llmsText, textResponse } from "../lib/plain";

export const GET: APIRoute = async () => textResponse(await llmsText());
