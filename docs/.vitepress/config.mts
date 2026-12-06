import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Konrad Sikorski — IT Student Portfolio',
  description: 'NJIT Information Technology student aiming for Solutions Engineering internships. See my projects, what I built, how I checked it, and my résumé.',
  base: '/portfolio/',
  cleanUrls: true,
  srcExclude: ['parts/**'],
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Version A', link: '/a' },
      { text: 'Version B', link: '/b' },
      { text: 'Résumé', link: '/resume' },
      { text: 'GitHub ↗', link: 'https://github.com/KonradSikorski5' },
      { text: 'LinkedIn ↗', link: 'https://www.linkedin.com/in/konrad-sikorski-3406323b0/' },
      { text: 'Process record ↗', link: 'https://konradsikorski5.github.io/fde-career-research/portfolio/' }
    ],
    sidebar: [
      {
        text: 'Portfolio',
        items: [
          { text: 'Version A (projects first)', link: '/a' },
          { text: 'Version B (problem-solving first)', link: '/b' },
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
