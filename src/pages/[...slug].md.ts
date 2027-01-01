import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { markdownPath, renderPage } from '../lib/llms';

export const getStaticPaths = (async () => {
    const entries = await getCollection('docs');
    return entries.map((entry) => ({
        params: { slug: markdownPath(entry.id).slice(1, -'.md'.length) },
        props: { entry },
    }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ entry: CollectionEntry<'docs'> }> = async ({ props: { entry }, site }) =>
    new Response(await renderPage(entry, site!), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
