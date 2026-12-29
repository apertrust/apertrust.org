# Checks

What to run before a pull request, and what CI runs.

## Before a pull request

```sh
npm ci            # install the pinned dependencies
npm run build     # the site into dist/
```

`npm run dev` serves the site at `http://localhost:4321`, to look at a changed page.

You SHOULD run the checks for what you changed, and MUST say in the pull request what ran and what did not. A check that did not run is never reported as passed.

## CI

- **`.github/workflows/deploy.yml`** runs on every push to `main`, and by hand. It builds the site and publishes it on GitHub Pages.
- **No workflow runs on a pull request,** so your own `npm run build` is the build check before a merge.
- **CodeRabbit, Codex and SonarQube Cloud** comment on pull requests. CodeRabbit's review is answered before merging ([pull-requests.md](pull-requests.md#answering-coderabbit)).
