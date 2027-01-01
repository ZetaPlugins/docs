import { getCollection, type CollectionEntry } from 'astro:content';
import { getProducts, hrefFor } from './nav';
import { resolveLink } from './remark-docs.mjs';

type Entry = CollectionEntry<'docs'>;

const CALLOUTS = ['note', 'info', 'tip', 'warning', 'danger'];
const WRAPPERS = ['tabs', 'steps', 'cards', 'files'];

export function markdownPath(id: string): string {
    const href = hrefFor(id);
    return `${href === '/' ? '/index' : href}.md`;
}

const attribute = (source: string, name: string) => source.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? '';

/** Replaces the directives from `remark-docs.mjs` with plain Markdown and makes all links absolute */
function toPlainMarkdown(entry: Entry, pagePaths: Map<string, string>, site: URL): string {
    const absolute = (url: string) => {
        const resolved = resolveLink(url, { path: entry.filePath });
        if (!resolved.startsWith('/')) return resolved;
        const [, path, hash] = resolved.match(/^([^#]*)(.*)$/)!;
        return new URL((pagePaths.get(path) ?? path) + hash, site).href;
    };

    const out: string[] = [];
    const open: string[] = []; // names of the directives around the current line
    let fence: string | undefined;

    const push = (line: string) => {
        const prefix = open.some((name) => CALLOUTS.includes(name)) ? '> ' : '';
        // Removed directives leave extra blank lines behind
        if (!fence && !line.trim() && (!out.length || /^(> )?$/.test(out.at(-1)!))) return;
        out.push(prefix + line);
    };

    for (const line of (entry.body ?? '').split(/\r?\n/)) {
        const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
        if (fence) {
            push(line);
            if (marker?.startsWith(fence) && line.trim() === marker) fence = undefined;
            continue;
        }
        if (marker) {
            push(line);
            fence = marker;
            continue;
        }

        if (open.length && /^\s*:{3,}\s*$/.test(line)) {
            open.pop();
            continue;
        }

        const [, name, label, attributes = ''] = line.match(/^\s*:{3,}(\w+)(?:\[(.*)\])?(?:\{(.*)\})?\s*$/) ?? [];
        if (CALLOUTS.includes(name)) {
            const type = name[0].toUpperCase() + name.slice(1);
            open.push(name);
            push(`**${label ? `${type}: ${label}` : type}**`);
            push('');
            continue;
        }
        if (name === 'tab') {
            open.push(name);
            push(`**${label}**`);
            push('');
            continue;
        }
        if (name === 'card') {
            open.push(name);
            push(`- [${attribute(attributes, 'title')}](${absolute(attribute(attributes, 'href'))})`);
            continue;
        }
        if (WRAPPERS.includes(name)) {
            open.push(name);
            continue;
        }

        // Keep cards together as one list, with the description behind the link
        if (open.includes('cards') && !line.trim()) continue;
        const linked = line.replace(/\]\(([^)\s]+)\)/g, (_, url) => `](${absolute(url)})`);
        if (open.at(-1) === 'card') {
            const last = out.length - 1;
            out[last] += (/^- \[[^\]]*\]\([^)]*\)$/.test(out[last]) ? ': ' : ' ') + linked.trim();
            continue;
        }
        push(linked);
    }
    return out.join('\n').trim();
}

async function getSections() {
    const entries = new Map((await getCollection('docs')).map((entry) => [entry.id, entry]));
    return (await getProducts()).map((product) => ({
        product,
        entries: product.pages.map((page) => entries.get(page.id)!),
    }));
}

export async function renderPage(entry: Entry, site: URL): Promise<string> {
    const pagePaths = new Map((await getCollection('docs')).map(({ id }) => [hrefFor(id), markdownPath(id)]));
    const { title, description } = entry.data;
    return (
        [
            `# ${title}`,
            description && `> ${description}`,
            `Source: ${new URL(hrefFor(entry.id), site).href}`,
            toPlainMarkdown(entry, pagePaths, site),
        ]
            .filter(Boolean)
            .join('\n\n') + '\n'
    );
}

async function renderIntro(): Promise<string> {
    const home = (await getCollection('docs')).find((entry) => entry.id === 'index')!;
    return `# ${home.data.title} Docs\n\n> ${home.data.description}\n`;
}

export async function renderIndex(site: URL): Promise<string> {
    const sections = (await getSections()).map(({ product, entries }) => {
        const links = entries.map(({ id, data }) => {
            const link = `- [${data.title}](${new URL(markdownPath(id), site).href})`;
            return data.description ? `${link}: ${data.description}` : link;
        });
        return `## ${product.slug ? product.title : 'General'}\n\n${links.join('\n')}\n`;
    });
    const full = `All pages are also available in one file: ${new URL('/llms-full.txt', site).href}\n`;
    return [await renderIntro(), full, ...sections].join('\n');
}

export async function renderFull(site: URL): Promise<string> {
    const pages: string[] = [];
    for (const { product, entries } of await getSections()) {
        for (const entry of entries) {
            const page = await renderPage(entry, site);
            // Titles like "Installation" are ambiguous without the product
            const ambiguous = product.slug && entry.data.title !== product.title;
            pages.push(ambiguous ? page.replace(/^# /, () => `# ${product.title}: `) : page);
        }
    }
    return [await renderIntro(), ...pages].join('\n---\n\n');
}
