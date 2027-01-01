// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkDirective from 'remark-directive';
import { remarkDocs } from './src/lib/remark-docs.mjs';

export default defineConfig({
    site: 'https://docs.zetaplugins.com',
    redirects: {
        '/lifestealz/commands/eliminate': '/lifestealz/commands/lifestealz#lifestealz-eliminate',
        '/lifestealz/commands/revive': '/lifestealz/commands/lifestealz#lifestealz-revive',
        '/lifestealz/config/datamigration': '/lifestealz/config/storage#switching-the-storage',
        '/lifestealz/crosspluginsupport/placeholderapi': '/lifestealz/integrations#placeholderapi',
        '/lifestealz/crosspluginsupport/worldguard': '/lifestealz/integrations#worldguard',
        '/lifestealz/dev/usinglszapi': '/lifestealz/upgrading#developer-api-and-addons',
    },
    prefetch: {
        prefetchAll: true,
        defaultStrategy: 'hover',
    },
    markdown: {
        processor: unified({
            remarkPlugins: [remarkDirective, remarkDocs],
        }),
        shikiConfig: {
            themes: { light: 'github-light', dark: 'github-dark' },
            defaultColor: false,
            wrap: false,
        },
    },
});
