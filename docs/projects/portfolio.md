# This portfolio: built for a Solutions Engineering recruiter

<div class="glance">
<dl>
  <div><dt>What</dt><dd>My portfolio, aimed at a solutions engineering internship</dd></div>
  <div><dt>My role</dt><dd>Solo: career research, plan, build, checks</dd></div>
  <div><dt>Built with</dt><dd>VitePress, GitHub Pages, GitHub Actions</dd></div>
  <div><dt>Checked</dt><dd>Classmate walkthrough, link check, accessibility scan</dd></div>
</dl>
<div class="glance-actions">
  <a class="primary" href="/portfolio/b">See Version B (the one I use)</a>
  <a href="/portfolio/a">See Version A</a>
  <a href="https://github.com/KonradSikorski5/portfolio">Code</a>
</div>
</div>

Individual course project, IS117, Fall 2026. Full record: [Plan, Build, and Improve](https://konradsikorski5.github.io/fde-career-research/portfolio/)

## Screenshots (taken Dec 7)

<div class="shots">
  <figure><img src="/images/portfolio-b.jpg" alt="Version B: starts with how I solve problems, then the projects"><figcaption><strong>Version B:</strong> my help ticket first, then the projects</figcaption></figure>
  <figure><img src="/images/portfolio-a.jpg" alt="Version A: starts with the projects"><figcaption><strong>Version A:</strong> the projects first</figcaption></figure>
</div>

## The role I want, and a real posting that shaped this site

I'm aiming for a **Solutions Engineering intern** role. In my career research I compared two real postings: Legora's Forward Deployed Engineer and EliseAI's Associate Solutions Engineer ([my comparison](https://konradsikorski5.github.io/fde-career-research/compare)). Both ask for finding why something broke and explaining the fix step by step.

**One task that shaped this site:** the [EliseAI posting](https://jobs.ashbyhq.com/eliseai/5b6f3775-3e79-4269-a255-47ee3057265d) asks for finding the root cause of problems and writing bug tickets that show how to reproduce an issue. So I put a **help ticket** on my portfolio: problem, what I tried, the fix, and how I verified it.

## What I built and why

- **Two layouts with the same content.** Version A shows my projects first. Version B shows the help ticket first. Both are built from the same shared parts, so they can't drift apart.
- **Why I use B:** Professor Williams said to put the help ticket first for a Solutions Engineering recruiter, and it shows the skill the role asks for before anything else.
- **What a hiring manager can find:** my role, both case studies ([Full Shift](/projects/full-shift) and [Exit Fresh](/projects/exit-fresh)), what I built in the group project, my [résumé](/resume), [GitHub](https://github.com/KonradSikorski5), [LinkedIn](https://www.linkedin.com/in/konrad-sikorski-3406323b0/), and all 3 repos: [T-shirt](https://github.com/KonradSikorski5/is117-brand-studio-ks2334), [group](https://github.com/KonradSikorski5/is117-group-business), and [portfolio](https://github.com/KonradSikorski5/portfolio).
- **Honest labels:** these are course projects, not paid work, and anything unfinished is labeled. My full career reflection stays private in Canvas.

## Peer review: what people found and what changed

| Issue | What they said | What I did |
| --- | --- | --- |
| [#1](https://github.com/KonradSikorski5/portfolio/issues/1) | Safwaan suggested project links next to each project, spelling out my group part, and profile links in a top bar | Did all 3 |
| [#2](https://github.com/KonradSikorski5/portfolio/issues/2) | Check that a hiring manager reaches all 3 repos, my résumé, and profiles in 2 taps on a phone | I tested it and the portfolio repo link was missing, so I added it ([commit 0b5e389](https://github.com/KonradSikorski5/portfolio/commit/0b5e389)). His retry at phone width **passed** |
| [#3](https://github.com/KonradSikorski5/portfolio/issues/3) | Classmate finds everything with no help | He found everything, but the GitHub and LinkedIn icons in the top bar were slow to spot. I changed them to text links ([commit a64bd80](https://github.com/KonradSikorski5/portfolio/commit/a64bd80)). His retry **passed**. He found A a little easier, but I kept B because of the professor's advice |

## How I checked it

- Every link on the home page, A, B, and the résumé opens (checked with a script; LinkedIn blocks scripts, so I opened it by hand).
- All 3 repos, my résumé, GitHub, and LinkedIn are reachable in 2 taps on a phone, with no sideways scrolling.
- An automated accessibility scan (axe) on every page, at laptop and phone width, found 0 problems on Dec 9.
- I fixed out-of-date claims as the projects changed, like updating Exit Fresh once Safwaan's part was built.

## One decision, and how AI helped

**Full Shift fabric numbers:** a classmate asked me to add fabric thickness (GSM) to my T-shirt store. Claude helped me organize the review decisions, but I **declined** adding a number. The shirt is fictional, so any number would be made up, and I wouldn't put a fake fact on the page. I kept that decision because it's honest.

## AI help

Claude helped me compare page options, set up this site, and run the link checks. I chose the role, the layout, and what goes on the page, and every project fact comes from my own repos.

## Limits and what's next

- These are course projects, so they show what I can do in class, not on a job yet.
- Exit Fresh's outside tester still has to retry after our checkout fix. When he does, I'll update the same case study.

[← Back to my portfolio](/)
