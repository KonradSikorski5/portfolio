# Exit Fresh: a car cleaning kit (team project)

**Team course project, IS117, Fall 2026. In progress.** Team: **Konrad Sikorski** ([KonradSikorski5](https://github.com/KonradSikorski5)) and **Safwaan Arif** ([safwaanarif](https://github.com/safwaanarif)). A fictional kit. No real product, payments, or customer data.

**Try it:** [Version A, kit first (the one we'd launch, built by me)](https://konradsikorski5.github.io/is117-group-business/store/a.html) · [Version B, checklist first (built by Safwaan)](https://konradsikorski5.github.io/is117-group-business/store/b.html)

**Code:** [Shared GitHub repo](https://github.com/KonradSikorski5/is117-group-business) · **Full record:** [Build A/B](https://konradsikorski5.github.io/is117-group-business/build) · [Improve](https://konradsikorski5.github.io/is117-group-business/improve) · [Research](https://konradsikorski5.github.io/is117-group-business/research)

## Screenshots (taken Dec 7)

![Version A: the kit, the scent picker, and the full total are side by side](/images/exit-fresh-a.jpg)

![Version B: a free 5-minute car reset checklist comes before the kit](/images/exit-fresh-b.jpg)

## The customer and their goal

**A commuting student** who wants a cleaner car between class and work. Their goal: pick a scent (or Unscented), add a refill if they want one, see the full price, place a demo order, and find it again after reloading.

The kit is wipes, a microfiber cloth, a detail brush, and a vent-clip scent. Demo price: $18.00, or $23.00 with a $5.00 refill.

## Why we built it this way

I checked three competitor sites (Chemical Guys, Armor All, and Little Trees). Two findings shaped the store:

- Little Trees says one Vent Wrap lasts **up to 20 days**, so a scent runs out and has to be bought again. So customers **pick their scent** and can add a **refill**.
- Armor All tells buyers to keep its wipes **in the car**. So the kit is small and the page shows exactly **what's inside**.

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
| [#6](https://github.com/KonradSikorski5/is117-group-business/issues/6) | A student outside our team tries A and B with no help | **Waiting.** We asked two classmates on Dec 3 and followed up Dec 6. When they test, we'll fix what slowed them down, have them retry, and update this page |

## How I checked it

- The price tests pass ($18.00, and $23.00 with a refill).
- On the live A and B: ordering with no scent or a bad email shows an error and saves nothing, the order comes back after reload, and there's no sideways scrolling at phone width.
- An automated accessibility scan on Dec 6 found one problem on both versions: the "No demo orders yet" text was too light. I made it darker ([commit 9b095cf](https://github.com/KonradSikorski5/is117-group-business/commit/9b095cf)), and the scan now finds 0 problems.

## Why we'd launch Version A

A student who wants to buy fast sees what's inside, the price, and the scent picker first. Both versions passed our partner retests, so this choice isn't based on an outside tester yet. If the outside tester finds B easier, we'll switch and say why.

## AI help

We used Claude to help write the code and the pages. I checked every result myself in a real browser, and the retest results are ours.

## Limits and what's next

- Orders only save in the browser (localStorage). There's no server for this store.
- The outside tester hasn't tried it yet, so that part is still in progress.

[← Back to my portfolio](/)
