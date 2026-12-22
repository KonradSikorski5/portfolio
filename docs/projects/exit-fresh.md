# Exit Fresh: a car cleaning kit (team project)

<div class="glance">
<dl>
  <div><dt>What</dt><dd>A small car cleaning kit with a scent you pick, for students who commute</dd></div>
  <div><dt>Team</dt><dd>Konrad Sikorski (me) and Safwaan Arif (<a href="https://github.com/safwaanarif">safwaanarif</a>)</dd></div>
  <div><dt>I built</dt><dd>Version A, "What's inside," the price summary, and the price tests</dd></div>
  <div><dt>Checked</dt><dd>Partner retests and an outside classmate (both passed)</dd></div>
</dl>
<div class="glance-actions">
  <a class="primary" href="https://konradsikorski5.github.io/is117-group-business/store/a.html">Try Version A (mine, the one we'd launch)</a>
  <a href="https://konradsikorski5.github.io/is117-group-business/store/b.html">Try Version B (Safwaan's)</a>
  <a href="https://github.com/KonradSikorski5/is117-group-business">Code</a>
</div>
</div>

Team course project, IS117, Fall 2026. A fictional kit: no real product, payments, or customer data. Full record: [Build A/B](https://konradsikorski5.github.io/is117-group-business/build) · [Improve](https://konradsikorski5.github.io/is117-group-business/improve) · [Research](https://konradsikorski5.github.io/is117-group-business/research)

## Screenshots (taken Dec 22)

<div class="shots">
  <figure><img src="/images/exit-fresh-a.jpg" alt="Version A: the headline, price, and a real photo of someone detailing a car dashboard"><figcaption><strong>Version A:</strong> the kit and price first, checkout right under the total</figcaption></figure>
  <figure><img src="/images/exit-fresh-b.jpg" alt="Version B: a free 5-minute car reset checklist comes before the kit and a photo of a car air vent"><figcaption><strong>Version B:</strong> a free 5-minute car reset checklist first</figcaption></figure>
</div>

## The customer and their goal

**A commuting student** who wants a cleaner car between class and work. Their goal: pick a scent (or Unscented), add a refill if they want one, see the full price, place a demo order, and find it again after reloading.

The kit is wipes, a microfiber cloth, a detail brush, and a vent-clip scent. Demo price: $18.00, or $23.00 with a $5.00 refill.

## Why we built it this way

I checked three competitor sites (Chemical Guys, Armor All, and Little Trees). Two findings shaped the store:

- Little Trees says one Vent Wrap lasts **up to 20 days**, so a scent runs out and has to be bought again. So customers **pick their scent** and can add a **refill**.
- Armor All tells buyers to keep its wipes **in the car**. So the kit is small and the page shows exactly **what's inside**.
- **Real-store details (Dec 10):** credited stock photos of cars in the hero, a "$0.00 shipping" bar, and a side drawer that confirms the order.
- **Restyle (Dec 22):** one clean font (Public Sans), a bigger headline with three plain facts under the price, color dots for each scent, and the record site rebuilt with a photo hero, an A/B compare table, and a "Who did what" section. The store now has a cart that slides in from the right, with Checkout and an "Apple Pay (demo)" button.

## Who built what, and who checked it

| | Konrad (me) | Safwaan |
| --- | --- | --- |
| **Built** | Picked the idea, did the competitor research, set up the site, wrote the plan. Built **Version A**, the "What's inside" list, the price summary, and the shared price code and tests ([PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4)) | Built **Version B**, the scent picker with Unscented and strength notes, the refill option, and checkout with order history ([PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9)) |
| **Checked for the other person** | Reviewed and tested his PR #9 before merging it. Retest on B: Unscented + refill, order EF-66088, $23.00, same after reload. **Passed** ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7463219046)) | Reviewed and approved my PR #4. Retest on A: same order, refill line, and total after reload. **Passed** ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7459591427)) |

## Peer review: what people found and what changed

| Issue | What they said | What we did |
| --- | --- | --- |
| [#1](https://github.com/KonradSikorski5/is117-group-business/issues/1) | Safwaan asked if one scent strength fits everyone | Added an **Unscented** option and a short strength note for each scent |
| [#2](https://github.com/KonradSikorski5/is117-group-business/issues/2) | Safwaan asked how the refill should be priced | The refill shows as **its own line** in the summary, so the total always matches |
| [#5](https://github.com/KonradSikorski5/is117-group-business/issues/5) | Professor Williams asked each of us to test the other's flow | Both retests **passed** (table above) |
| [#6](https://github.com/KonradSikorski5/is117-group-business/issues/6) | Vincent Steiner, a classmate outside our team, tried A and B with no help ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/6#issuecomment-7534089035)). Both worked ($23.00). He said the choices stayed checked after ordering, and he had to scroll to reach the refill box and email | **Fixed both** ([ab8df56](https://github.com/KonradSikorski5/is117-group-business/commit/ab8df56)). Refill, email, and the order button now sit right under the total, like a normal store's checkout, and everything clears after an order. |

## How I checked it

- The price tests pass ($18.00, and $23.00 with a refill).
- On A and B after the Dec 9 checkout fix: ordering with no scent or a bad email shows an error and saves nothing, the choices clear after an order, the order comes back after reload, and there's no sideways scrolling at phone width.
- An automated accessibility scan on Dec 6 found one problem on both versions: the "No demo orders yet" text was too light. I made it darker ([commit 9b095cf](https://github.com/KonradSikorski5/is117-group-business/commit/9b095cf)), and the scan now finds 0 problems.

## Why we'd launch Version A

A student who wants to buy fast sees what's inside, the price, and the scent picker first. Both versions passed our partner retests and Vincent's outside test. Vincent liked B's look better, but both worked the same for him, so we kept A because it gets a commuter to the price fastest.

## AI help

We used Claude to help write the code and the pages. I checked every result myself in a real browser, and the retest results are ours.

## Limits and what's next

- Orders only save in the browser (localStorage). There's no server for this store.
- One outside classmate tested it. More testers would make the result stronger.

[← Back to my portfolio](/)
