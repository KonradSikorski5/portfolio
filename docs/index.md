---
layout: page
navbar: false
pageClass: home-page
title: Konrad Sikorski
---

<div class="home-hero">
<div class="home-hero-inner">
<section class="home-intro" aria-label="About me">
  <div>
    <p class="home-eyebrow">IT student at NJIT · Class of 2028</p>
    <h1>Konrad Sikorski</h1>
    <p class="home-lead">I find out why things break, fix them, and explain the fix in plain steps. I'm looking for a solutions engineering internship.</p>
    <div class="home-buttons">
      <a class="home-button primary" href="./resume">Résumé</a>
      <a class="home-button" href="https://github.com/KonradSikorski5"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>GitHub</a>
      <a class="home-button" href="https://www.linkedin.com/in/konrad-sikorski-3406323b0/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>LinkedIn</a>
      <a class="home-button" href="mailto:konradsikorski2005@gmail.com">Email me</a>
    </div>
  </div>
  <dl class="home-facts">
    <div><dt>Studying</dt><dd>B.S. Information Technology, NJIT, expected May 2028</dd></div>
    <div><dt>Looking for</dt><dd>A solutions engineering internship</dd></div>
    <div><dt>Good at</dt><dd>Finding the cause of a problem, testing the fix, and writing it up clearly</dd></div>
    <div><dt>Tools I've used</dt><dd>JavaScript, Node.js and Express, MongoDB, Linux servers (Ubuntu, nginx), Git and GitHub, browser tests (Playwright)</dd></div>
  </dl>
</section>
</div>
</div>

<div class="home">



<section class="home-section" aria-labelledby="ticket-title">
  <div class="home-section-head">
    <h2 id="ticket-title">Start here: one bug ticket</h2>
    <p>A real Solutions Engineer posting (EliseAI) asks for bug tickets with steps to reproduce, so I lead with one.</p>
  </div>
  <div class="ticket-feature">
    <img src="/images/proof-ticket.jpg" alt="My help ticket on GitHub with the problem, impact, and steps to reproduce" width="860" height="540" loading="lazy" />
    <div>
      <dl class="ticket-lines">
        <div><dt>Problem</dt><dd>A reviewer asked: can a shopper using only the keyboard see which shirt size is selected?</dd></div>
        <div><dt>What I tried</dt><dd>I followed the steps myself in a real browser with Tab and the arrow keys.</dd></div>
        <div><dt>Fix</dt><dd>The outline already worked, so I added a browser test that fails if it ever disappears.</dd></div>
        <div><dt>How I checked</dt><dd>I removed the outline on purpose and the test failed. Then Safwaan followed only my written steps, and it worked.</dd></div>
      </dl>
      <div class="ticket-links">
        <a href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334/blob/main/docs/help-ticket-size-focus.md">Read the full ticket</a>
        <a href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/5">Reviewer's issue #5</a>
        <a href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334/pull/8">Safwaan's retry (PR #8)</a>
      </div>
    </div>
  </div>
</section>

<section class="home-section" aria-labelledby="work-title">
  <div class="home-section-head">
    <h2 id="work-title">IS117 projects</h2>
    <p>Each case study shows what I built, the peer review, what I changed, and the retest.</p>
  </div>
  <div class="work-grid">
    <article class="work-card">
      <a class="work-card-main" href="./projects/full-shift">
        <img src="/images/full-shift-a.jpg" alt="Full Shift store: a woman in a plain white tee next to the headline and price" width="1280" height="800" loading="lazy" />
        <div class="work-card-text">
          <strong>Full Shift</strong>
          <span>A T-shirt store for students who go from class straight to work. The full price shows before checkout.</span>
          <ul class="work-tags"><li>Solo</li><li>JavaScript</li><li>Automated tests</li></ul>
        </div>
      </a>
      <div class="work-card-links"><a href="./projects/full-shift">Case study</a><a href="https://konradsikorski5.github.io/is117-brand-studio-ks2334/">Try the store</a><a href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334">Code</a></div>
    </article>
    <article class="work-card">
      <a class="work-card-main" href="./projects/exit-fresh">
        <img src="/images/exit-fresh-a.jpg" alt="Exit Fresh store: the headline, price, and a photo of someone detailing a car" width="1280" height="800" loading="lazy" />
        <div class="work-card-text">
          <strong>Exit Fresh</strong>
          <span>A car cleaning kit for students who commute. I built Version A and the pricing; Safwaan built Version B and checkout.</span>
          <ul class="work-tags"><li>Team of 2</li><li>JavaScript</li><li>Code review</li></ul>
        </div>
      </a>
      <div class="work-card-links"><a href="./projects/exit-fresh">Case study</a><a href="https://konradsikorski5.github.io/is117-group-business/store/a.html">Try the store</a><a href="https://github.com/KonradSikorski5/is117-group-business">Code</a></div>
    </article>
    <article class="work-card">
      <a class="work-card-main" href="./projects/portfolio">
        <img src="/images/portfolio-home.jpg" alt="This portfolio home page with my projects and links" width="1280" height="800" loading="lazy" />
        <div class="work-card-text">
          <strong>This portfolio</strong>
          <span>Built for a solutions engineering recruiter, based on two real job postings I compared.</span>
          <ul class="work-tags"><li>Solo</li><li>Career research</li><li>Peer tested</li></ul>
        </div>
      </a>
      <div class="work-card-links"><a href="./projects/portfolio">Case study</a><a href="https://github.com/KonradSikorski5/portfolio">Code</a></div>
    </article>
  </div>
</section>





<section class="home-section" aria-labelledby="other-title">
  <div class="home-section-head">
    <h2 id="other-title">Other projects</h2>
    <p>From my other NJIT classes: IT202, IT230, IT310, and IT340.</p>
  </div>
  <div class="other-grid">
    <article class="other-card">
      <p class="other-course">IT340 · Solo</p>
      <h3>BookBin</h3>
      <p>A book search site running on 3 Ubuntu virtual machines: nginx, a Node.js and Express back end, and MongoDB. Accounts need an emailed code to log in, and a firewall lets each machine talk only to the next one.</p>
      <div class="other-links"><a href="https://github.com/KonradSikorski5/IT340-BookBin">Code and setup</a></div>
    </article>
    <article class="other-card">
      <p class="other-course">IT310 capstone · Team of 5</p>
      <h3>TechShield Solutions</h3>
      <p>An online store for remote device security help for older adults. I built the site: a cart, search, test PayPal checkout, and a database that works out the price itself so a shopper can't change it.</p>
      <div class="other-links"><a href="https://web.njit.edu/~ks2334/">Live site</a><a href="https://github.com/KonradSikorski5/techshield-solutions">Code</a></div>
    </article>
    <article class="other-card">
      <p class="other-course">IS117 · Solo</p>
      <h3>First Node.js web server</h3>
      <p>An Express server with three routes that return the right status codes and text, checked by a Jest test suite.</p>
      <div class="other-links"><a href="https://github.com/KonradSikorski5/is117-web-server">Code</a></div>
    </article>
    <article class="other-card">
      <p class="other-course">IT202 · Solo</p>
      <h3>Moving On Up</h3>
      <p>A PHP and MySQL site for a moving company. A rep signs in, then creates client accounts, books or cancels a move, and saves special instructions. My last IT202 project added a simple chat page.</p>
      <div class="other-links"><a href="https://web.njit.edu/~ks2334/project2.html">Live site</a><a href="https://github.com/KonradSikorski5/IT202-Project--ks2334-">Code</a></div>
    </article>
    <article class="other-card">
      <p class="other-course">IT230 · Security labs</p>
      <h3>Think like a hacker</h3>
      <p>Hands-on labs: scanned networks with nmap and Nessus, ran the log4j exploit in a lab, watched a man-in-the-middle attack with Scapy, and looked at how malware behaves.</p>
    </article>
    <article class="other-card">
      <p class="other-course">IT340 · Linux labs</p>
      <h3>Linux servers from scratch</h3>
      <p>Installed Ubuntu virtual machines, managed users and permissions, built a small network between VMs, and locked it down with SSH and a UFW firewall. That setup became BookBin.</p>
      <div class="other-links"><a href="https://github.com/KonradSikorski5/IT-340-Lab_4">Lab 4 script</a></div>
    </article>
  </div>
</section>

</div>

<div class="home-band">
<div class="home-band-inner">
<section class="home-section" aria-labelledby="skills-title">
  <div class="home-section-head">
    <h2 id="skills-title">What I can do</h2>
    <p>Each one has a picture of the proof. Click to open it.</p>
  </div>
  <div class="skill-grid">
    <a class="skill-item" href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/10">
      <img src="/images/proof-skip-link.jpg" alt="The Skip to sizes and checkout link I added to Version B of my store" width="600" height="400" loading="lazy" />
      <div class="skill-text">
        <h3>Find why something broke</h3>
        <p>A classmate got stuck scrolling on my store. I found the cause, added this skip link, and he got through on the retry.</p>
        <span class="skill-link">See the issue</span>
      </div>
    </a>
    <a class="skill-item" href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334/actions">
      <img src="/images/proof-tests.jpg" alt="GitHub Actions list showing my store's check and publish runs passing" width="912" height="478" loading="lazy" />
      <div class="skill-text">
        <h3>Build, test, and ship</h3>
        <p>Every update to my store runs 10 server tests and 18 browser tests on GitHub before it goes live.</p>
        <span class="skill-link">See the test runs</span>
      </div>
    </a>
  </div>
  <p class="band-more"><a href="./skills">See every skill with proof →</a></p>
</section>
</div>
</div>
