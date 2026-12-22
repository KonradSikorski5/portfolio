# Full Shift: a T-shirt store for students who work

<div class="glance">
<dl>
  <div><dt>What</dt><dd>A one-shirt store for students who go from class straight to work</dd></div>
  <div><dt>My role</dt><dd>Solo: research, plan, build, tests</dd></div>
  <div><dt>Built with</dt><dd>HTML, CSS, JavaScript, Node + SQLite (local), GitHub Pages</dd></div>
  <div><dt>Checked</dt><dd>10 server tests, 22 browser tests, and a classmate test</dd></div>
</dl>
<div class="glance-actions">
  <a class="primary" href="https://konradsikorski5.github.io/is117-brand-studio-ks2334/">Try Version A (the one I'd launch)</a>
  <a href="https://konradsikorski5.github.io/is117-brand-studio-ks2334/b.html">Try Version B</a>
  <a href="https://github.com/KonradSikorski5/is117-brand-studio-ks2334">Code</a>
</div>
</div>

Individual course project, IS117, Fall 2026. A fictional store: no real shirts, payments, or customer data. Full record: [SPEC.md](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/blob/main/SPEC.md) · [Research](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/blob/main/Research.md)

## Screenshots (taken Dec 22)

<div class="shots">
  <figure><img src="/images/full-shift-a.jpg" alt="Version A: a photo of the white tee on a person, the headline, product name, and price at the top"><figcaption><strong>Version A:</strong> the shirt, price, and sizes first</figcaption></figure>
  <figure><img src="/images/full-shift-b.jpg" alt="Version B: the skip link and Is this your day? come before the sizes"><figcaption><strong>Version B:</strong> the class-to-shift story first, with a skip link added after the classmate test</figcaption></figure>
</div>

## The problem and who it's for

Full Shift sells one plain white T-shirt to **students who go from class straight to a shift**. They need the right size and the full price fast.

I shopped three real stores on Nov 3 (Buck Mason, ASKET, and Uniqlo) the same way: one white crewneck, size M, regular shipping. The biggest problem I saw was **unclear cost**. ASKET's add-to-cart panel showed no shipping, and Uniqlo's cart listed it as TBD. Only Buck Mason showed an estimate early.

**My design choice because of that:** show the **full total, with shipping, before checkout**, and put a size guide right next to the sizes.

## What I built and why

- **Two versions with the same shirt, price ($28), and checkout.** Only the order changes. Version A shows the price, sizes, and total first. Version B starts with the class-to-shift story first.
- **Demo checkout.** Pick a size (S–XL) and quantity (1–5), enter a fake email, and get an order number like `FS-1C530A`. Reload and the order is still in "Demo order history."
- **Saving orders.** Run locally, a small Node server saves each order in a SQLite database and uses its own $28 price. On GitHub Pages there's no server, so orders save in the browser.
- **Brand.** I compared a clean modernist look and a bold yellow one with the same words. I picked the yellow one because the plain one felt too simple.
- **Real-store details (Dec 10).** A photo of the tee on a person (credited stock photo), a "$0.00 shipping" bar, a side drawer that confirms the order, and an email sign-up. The sign-up is a demo: the email stays in the browser and is never sent.
- **Store upgrades (Dec 22).** − and + buttons for quantity, the chosen size lights up in the size guide, a bar at the bottom of phones with the live total, and a short FAQ. Every FAQ answer says it's a demo. A bag that slides in from the right with checkout and an "Apple Pay (demo)" button (no real payment; real Apple Pay needs an Apple merchant account). Six new browser tests cover the buttons, phone bar, popup, bag, Apple Pay (demo), and the header layout.

## Peer review: what people found and what changed

| Issue | What they said | What I did |
| --- | --- | --- |
| [#3](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/3) | Add fabric thickness (GSM) | **Declined.** The shirt is fictional, so any number would be made up |
| [#4](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/4) | Add wash or shrink data | **Declined.** No real wash test, and the page makes no collar claim |
| [#5](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/5) | Can keyboard users see which size is picked? | It already worked, so I **added a test** that fails if the outline disappears ([help ticket](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/blob/main/docs/help-ticket-size-focus.md)) |
| [#7](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/7) | What if someone enters quantity 6 or changes the price? | The server **rejects it with an error** and always uses its own $28 price |
| [#9](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/9) | Retest the reload check with a different size and quantity | Safwaan ordered L × 3: FS-1C530A, $84.00, same after reload. **Passed** |
| [#10](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/issues/10) | Classmate shops A and B with no help | He found A easier. On B he had to scroll past the intro to reach the sizes. I added a **"Skip to sizes and checkout"** link ([commit b69bfe5](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/commit/b69bfe5)). On the retry it took him straight there. **Passed** |

My professor also asked me to remove "comfortable" claims I couldn't prove, and I did.

## How I checked it

- 10 of 10 server tests and 22 of 22 browser tests pass, including an automated accessibility scan on A and B and a phone-width check.
- On the live site at phone width (375px): no sideways scrolling, and the order number and total are the same after reload on A and B.
- Every link on A and B opens.

## Why I'd launch Version A

My plan's one idea was to show the full total first, and A does that. The classmate test agreed: Safwaan found A easier and faster.

## AI help

Claude wrote the code from my plan and helped me run the checks. I picked the audience, the brand, the scope, and the launch version, and I checked the results in a real browser. The test results are my classmate's.

## Limits

- It's a fictional shirt, so there's no real fabric data, and checkout is a demo with no payment.
- On GitHub Pages, orders only save in that browser. The SQLite database only works when the server runs locally.
- One classmate tested it. More students would make the result stronger.

## What I learned and what I'd try next

My own tests passed, but a real person still found something slow (the scrolling on B). Next I'd test with more students, and if this were a real shirt, I'd measure a real sample before saying anything about the fabric.

[← Back to my portfolio](/)
