# Licences and dependencies

## The site's licences

- **Code** is under the MIT licence ([LICENSE](../LICENSE)).
- **Content,** the text and images, is under CC BY-SA 4.0 ([LICENSE-CONTENT](../LICENSE-CONTENT)).

## Other people's work

| Work | Licence | Where it is recorded |
| --- | --- | --- |
| The fonts, installed from Fontsource's packages | SIL Open Font Licence 1.1 | Each package's `license` field in `package-lock.json` |
| Lucide's icons | ISC | `src/icons/README.md` |
| The sample photos the screenshots show | CC BY-SA 4.0, credited by author, post and licence | `src/photos.ts` |

A screenshot of a sample photo is an adaptation of it, shared under the same licence.

## Pinned dependencies and actions

- **Dependencies** are pinned to exact versions in `package.json`, and `package-lock.json` is committed.
- **Every action** in a workflow is pinned by its commit SHA, with the version in a comment:

  ```yaml
  - uses: actions/checkout@<commit SHA> # v<version>
  ```
