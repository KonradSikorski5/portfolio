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
      { text: 'Version A', link: '/a' },
      { text: 'Version B', link: '/b' },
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
      { text: 'LinkedIn', link: 'https://www.linkedin.com/in/konrad-sikorski-3406323b0/' },
      { text: 'Email', link: 'mailto:konradsikorski2005@gmail.com' },
      { text: 'Plan & reviews', link: 'https://konradsikorski5.github.io/fde-career-research/portfolio/' },
      { text: 'Site code', link: 'https://github.com/KonradSikorski5/portfolio' }
    ],
    sidebar: [
      {
        text: 'Portfolio',
        items: [
          { text: 'Version A (projects first)', link: '/a' },
          { text: 'Version B (problem-solving first)', link: '/b' },
          { text: 'Skills and proof', link: '/skills' },
          { text: 'Résumé', link: '/resume' }
        ]
      },
      {
        text: 'Case studies',
        items: [
          { text: 'Full Shift (T-shirt store)', link: '/projects/full-shift' },
          { text: 'Exit Fresh (team project)', link: '/projects/exit-fresh' },
          { text: 'This portfolio', link: '/projects/portfolio' }
        ]
      },
    ],
    outline: { level: [2, 3], label: 'On this page' },
    footer: {
      message: 'Course work for IS117-005 at NJIT. Planned items are labeled as planned.'
    }
  }
})
