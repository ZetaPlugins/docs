import type { APIRoute } from 'astro';
import { renderFull } from '../lib/llms';

export const GET: APIRoute = async ({ site }) =>
    new Response(await renderFull(site!), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
