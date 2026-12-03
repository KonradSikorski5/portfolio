## How I fix problems: one example

- **Problem:** a classmate asked if keyboard-only shoppers can see which shirt size is selected on my store.
- **What I tried:** I tabbed to the size buttons with only the keyboard. A 3px outline was already there, and arrow keys moved it from S to M.
- **Fix:** nothing was broken, so I added an automatic test so the outline can't disappear later without anyone noticing.
- **How I verified it:** I removed the outline on purpose, saw the test fail, then put it back and saw it pass.

[Read the full help ticket](https://github.com/KonradSikorski5/is117-brand-studio-ks2334/blob/main/docs/help-ticket-size-focus.md)
