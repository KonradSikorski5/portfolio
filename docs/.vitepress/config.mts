import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Konrad Sikorski — IT Student Portfolio',
  description: 'NJIT Information Technology student aiming for Solutions Engineering internships. See my projects, what I built, how I checked it, and my résumé.',
  base: '/portfolio/',
  cleanUrls: true,
  appearance: false,
  srcExclude: ['parts/**'],
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'Konrad Sikorski',
    nav: [
      {
        text: 'Projects',
        items: [
          { text: 'Full Shift (T-shirt store)', link: '/projects/full-shift' },
          { text: 'Exit Fresh (team project)', link: '/projects/exit-fresh' },
          { text: 'This portfolio', link: '/projects/portfolio' }
        ]
      },
      { text: 'Skills', link: '/skills' },
      { text: 'Résumé', link: '/resume' },
      { text: 'GitHub', link: 'https://github.com/KonradSikorski5' },
      { text: 'LinkedIn', link: 'https://www.linkedin.com/in/konrad-sikorski-3406323b0/' }
    ],
    outline: { level: [2, 3], label: 'On this page' },
    footer: {
      message: '<a href="/portfolio/a">Version A</a> · <a href="/portfolio/b">Version B</a> · <a href="https://konradsikorski5.github.io/fde-career-research/portfolio/">Plan and reviews</a> · <a href="https://konradsikorski5.github.io/fde-career-research/">Career research</a> · <a href="https://github.com/KonradSikorski5/portfolio">Site code</a> · <a href="mailto:konradsikorski2005@gmail.com">Email</a>',
      copyright: 'Course projects from IS117 at NJIT (Fall 2026), not paid work. AI (Claude) helped write the code; I made the decisions and checked the results.'
    }
  }
})
