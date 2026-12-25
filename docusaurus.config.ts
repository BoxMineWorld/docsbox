import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: "BoxMine Docs",
  tagline: "Documentación de BoxMine World",
  url: "https://docs.boxmineworld.com",
  baseUrl: "/",
  favicon: "img/logo.webp",
  organizationName: "Boxmine World",
  projectName: "docs",
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: "https://github.com/BoxMineWorld/docsbox/edit/main/",
          // The guides of the old website and panel stay at /docs/old.
          lastVersion: 'current',
          versions: {
            current: {label: 'Sistema actual', badge: false},
            old: {label: 'Sistema anterior', path: 'old', banner: 'unmaintained', noIndex: true},
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: "dark",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: "BoxMine Docs",
      logo: {
        alt: "Boxmine Logo",
        src: "img/logo.webp",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "guides",
          label: "Guías",
          position: "left",
        },
        {
          type: "docSidebar",
          sidebarId: "api",
          label: "API",
          position: "left",
        },
        {
          type: "docsVersionDropdown",
          position: "right",
        },
        {
          href: "https://boxmineworld.com",
          label: "Ir a BoxMine",
          position: "right",
        },
        {
          href: "https://github.com/BoxMineWorld",
          label: "GitHub",
          className: "ico ico-brand-github icon-only",
          position: "right",
        },
        {
          href: "https://discord.com/servers/boxmine-world-host-bot-651776838976143392",
          label: "Discord",
          className: "ico ico-brand-discord icon-only",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Enlaces útiles",
          items: [
            {
              href: "https://boxmineworld.com",
              label: "Página web",
            },
            {
              label: "Guías",
              to: "/docs/welcome",
            },
            {
              label: "API",
              to: "/docs/api/introduccion",
            },
          ],
        },
        {
          title: "Soporte",
          items: [
            {
              label: "Discord",
              href: "https://discord.com/servers/boxmine-world-host-bot-651776838976143392",
            },
          ],
        },
        {
          title: "Más",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/BoxMineWorld",
            },
          ],
        },
      ],
      copyright: `Copyright © 2023 - ${new Date().getFullYear()} BoxMine World. Todos los derechos reservados.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'powershell', 'json', 'http'],
    }
  } satisfies Preset.ThemeConfig,
};

export default config;
