# The Late List

A static, adults-only link list. Visitors confirm they're 18 or older and see the list.
Following anyone on X is optional and unlocks nothing.

- Edit accounts, sites and the optional top button in `config.js`.
- Each account has its own page, such as `/1`, with its own follow button.
  After changing any file, run `node build.js` and commit the result.
- Run locally: `python -m http.server 8000`, then open http://localhost:8000
- Test: `node --test`

The age button is self-declared; a real age check would need a separate service.
