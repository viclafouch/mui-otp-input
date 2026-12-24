import { themes } from 'prism-react-renderer'
import type { Options } from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'

export default {
  title: 'MUI OTP input',
  tagline: 'An OTP input designed for the React library MUI',
  url: 'https://viclafouch.github.io',
  baseUrl: '/mui-otp-input/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn'
    }
  },
  organizationName: 'viclafouch',
  projectName: 'mui-otp-input',
  deploymentBranch: 'gh-pages',
  trailingSlash: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },

  presets: [
    [
      'classic',
      {
        theme: {
          customCss: './src/css/custom.css'
        },
        docs: {
          sidebarPath: './sidebars.ts'
        },
        gtag: {
          trackingID: 'G-EFWS83QT8J'
        }
      } satisfies Options
    ]
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false
    },
    navbar: {
      title: 'MUI OTP input',
      logo: {
        alt: 'MUI otp input',
        src: 'img/logo.svg'
      },
      items: [
        {
          type: 'doc',
          docId: 'getting-started',
          position: 'left',
          label: 'Documentation'
        },
        {
          href: 'https://github.com/viclafouch/mui-otp-input',
          label: 'GitHub',
          position: 'right'
        },
        {
          href: 'https://www.npmjs.com/package/mui-one-time-password-input',
          label: 'NPM',
          position: 'right'
        }
      ]
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} by Victor de la Fouchardiere`
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula
    }
  }
} satisfies Config
