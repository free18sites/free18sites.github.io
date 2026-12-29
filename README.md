# The Late List

A static, adults-only link list. Visitors confirm their age, paste an X post link
from an accepted account, and open the profiles they're asked to follow.

- Edit accounts, sites and the optional top button in `config.js`.
- Each account has its own page, such as `/arun`, where only that account's posts count.
  After changing `linkAccounts` or `index.html`, run `node build.js` and commit the result.
- Run locally: `python -m http.server 8000`, then open http://localhost:8000
- Test the link check: `node --test`

All paths are relative, so it works from a sub-folder on any static host.

## What the steps can and can't check

Everything runs in the browser, and the full list is in `config.js`, so anyone can
skip the steps. The age button is self-declared. The post step checks the link's
format and account name, not that the post exists. The follow step only knows that
someone opened X and came back. Real checks would need a server and the X API.
