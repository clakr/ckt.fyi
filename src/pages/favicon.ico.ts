import type { APIRoute } from "astro";
import { png } from "../lib/monogram";

export const GET: APIRoute = async () =>
  new Response(await png(32, 36), { headers: { "Content-Type": "image/png" } });
