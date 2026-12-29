# Writing

How the website names things and writes its pages, documents, commit messages and pull requests.

## Names

- **Never name commercial raw editors** anywhere in the repository, commit messages included. Say "commercial raw editors".
- **Apertrust** is written with a capital A where people read it, and `apertrust` in addresses, commands and identifiers.
- **The app's parts are named by their role:** the Toolbar, Tools (the Tools panel in prose), the Viewer and the Browser.
- **British English** is the language of the site and the documents.

## Plain sentences

The site's pages and the repository's documents are written for a person to read, in plain language. The reference is ISO 24495-1:2023, Plain language, Part 1: Governing principles and guidelines. Its four principles:

- **Relevant:** readers get what they need, and the rest is left out.
- **Findable:** headings and lists let them find it.
- **Understandable:** they understand it on the first reading.
- **Usable:** they can act on what it says.

The sentences:

- **One idea a sentence,** with its subject and its verb. A sentence of more than about 35 words, or of more than two clauses, is split.
- **A run of facts goes in a list or a table,** not in a long chain of commas.
- **Name the thing** where a pronoun would be far from what it stands for.
- **One word for one thing:** a thing keeps its first name all through.
- **Active verbs, with the actor named.** A passive verb is kept where the actor is unknown or does not matter.
- **Common words first;** a technical term is explained where it first appears.
- **No AI tells:** no contrast that only adds weight ("not X but Y"), no closing line that repeats the paragraph, no forced triads, no run-up before the point, no inflated words.
- **No em dash:** use a comma, a colon, parentheses or a new sentence. An en dash goes only in a range of numbers. A quoted title stays as written.
- **A changed text** is checked on the prose it changes, with the humanizer skill where you have it, or against this list. Every fact, name, number and link is kept.

## Documents

These rules cover AGENTS.md, the standards and the README. Dates on blog posts and releases are part of the site's content.

- **Documents state what is decided and built now:** no dates of decisions, no who decided, no earlier designs. A part not built yet says "planned".
- **The point comes first:** a document, a section and a paragraph open with what the reader needs most.
- **A heading says what its section holds,** in words a reader would search for.
- **Write short paragraphs,** with lists, tables and headings.
- **Working material stays out of this repository:** research, deliberation, session reports, product ideas, usability-test notes.

## Commit messages and pull requests

- **Short and plain,** written as a person would write them.
- **Every commit carries a human's `Signed-off-by:`** (`git commit -s`), the Developer Certificate of Origin. An agent never signs off in an AI's name; it adds the maintainer's sign-off only to a commit it makes for them.
