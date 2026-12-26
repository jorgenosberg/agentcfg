import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// This is a GitHub Pages *project* site (jorgenosberg.github.io/agentcfg),
// so `base` must match the repo name or every internal link/asset breaks
// once deployed. Use `import.meta.env.BASE_URL` in custom components;
// never hard-code a leading "/".
export default defineConfig({
  site: 'https://jorgenosberg.github.io',
  base: '/agentcfg/',
  integrations: [
    starlight({
      title: 'agentcfg',
      components: {
        Header: './src/components/Header.astro',
        Hero: './src/components/Hero.astro',
        Footer: './src/components/Footer.astro',
      },
      description:
        'Keep skills, hooks and instructions in sync across coding agents.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/jorgenosberg/agentcfg' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://jorgenosberg.github.io/agentcfg/preview.png' } },
      ],
      customCss: ['./src/styles/docs.css'],
      // Muted syntax themes. Colors come from src/styles/family.css.
      expressiveCode: {
        themes: ['min-dark', 'min-light'],
        styleOverrides: {
          borderRadius: '8px',
          borderColor: 'var(--family-border)',
          codeBackground: 'var(--family-panel)',
          frames: {
            frameBoxShadowCssValue: 'none',
            terminalBackground: 'var(--family-panel)',
            terminalTitlebarBackground: 'var(--family-panel)',
            terminalTitlebarBorderBottomColor: 'var(--family-border)',
            terminalTitlebarDotsForeground: 'var(--sl-color-gray-4)',
            editorBackground: 'var(--family-panel)',
            editorActiveTabBackground: 'var(--family-panel)',
            editorTabBarBackground: 'var(--family-panel)',
          },
        },
      },
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'Quick start', slug: 'getting-started/quick-start' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Using the tools together', slug: 'guides/using-the-tools-together' },
            { label: 'Source layout', slug: 'guides/source-layout' },
            { label: 'Discovery & import', slug: 'guides/discovery-and-import' },
            { label: 'Link vs copy', slug: 'guides/link-vs-copy' },
            { label: 'Hook registration', slug: 'guides/hooks' },
            { label: 'Sandbox testing', slug: 'guides/sandbox-testing' },
          ],
        },
        {
          label: 'Reference',
          items: [
            // Auto-generated from the Cobra command tree by `make gen-docs`, so
            // new commands/subcommands appear here without touching this file.
            { label: 'CLI', items: [{ autogenerate: { directory: 'reference/cli' } }] },
          ],
        },
        {
          label: 'Troubleshooting',
          items: [{ label: 'Fix install problems', slug: 'troubleshooting/install' }],
        },
      ],
    }),
  ],
});
