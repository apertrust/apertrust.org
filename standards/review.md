# Review

For anyone reviewing a pull request here, Codex and CodeRabbit included. Review against AGENTS.md's rules and the standards they link; flag what breaks them, with the file and line.

## What a finding is

What [the fix bar](pull-requests.md#what-a-review-comments-fix-must-meet) would fix, and a break of the rules:

- a bug a visitor hits in ordinary use, such as a broken link or layout, with the steps that hit it;
- a security hole with a real way in;
- a page, document or code comment that says what is not so, or names an item that has moved or been renamed;
- code beyond the pull request's scope, or code that breaks a rule a standard states.

Leave out what no person produces: two runs of a script at once, a value no page passes, an unusual file system. Where a fix would need a new code path or a feature, say so in one line as a follow-up, not as a finding.

## What to check

- **Scope.** The pull request does what its issue asks and no more. Code beyond that is a finding.
- **The site** ([site.md](site.md)): `public/CNAME` is unchanged, and pages and public files are where they belong.
- **Licences** ([licences.md](licences.md)): a new font, icon or photo has its licence and credit, and dependencies and actions are pinned.
- **Writing** ([writing.md](writing.md)): British English, plain sentences, and no commercial raw editor named.
- **Docs follow the code.** Every place in the README, `standards/`, AGENTS.md and comments that names what the pull request changes, moves or renames says what is now true.
- **Commits.** Each builds on its own and is signed off (`git commit -s`); no commit only fixes review. A reviewer checks the sign-off on the commits the pull request lists, by their SHAs, never on a commit it makes itself, such as GitHub's test merge (`refs/pull/N/merge`) or a review tool's own, which carry none.

## Stacked pull requests

A pull request whose description starts "**Stacked on #N**" holds the commits of the ones below it. Review its own commits, those after its base's head; a finding in a lower one belongs to that pull request's review.

## Severity

- **P0 or P1** for a bug a person hits or a security hole;
- **P2** for a broken rule or a wrong document;
- **P3** for the rest that still meets the bar.
