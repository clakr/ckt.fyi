import type { APIRoute } from "astro";
import { themedSvg } from "../lib/monogram";

export const GET: APIRoute = async () =>
  new Response(await themedSvg(), { headers: { "Content-Type": "image/svg+xml" } });
