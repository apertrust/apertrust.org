# The site

Where the website's pages and files are, and how it is published.

## Layout

| Path | What it holds |
| --- | --- |
| `src/pages/` | The pages. `404.astro` builds to `dist/404.html`, which GitHub Pages serves for missing pages |
| `src/layouts/Layout.astro` | The head, header and footer of every page but `404.astro`, which is whole in itself |
| `src/components/` | The pieces pages share |
| `src/styles/` | The colour and type tokens (`tokens.css`) and the site's styles (`site.css`) |
| `src/content/` | The blog's posts and the changelog's releases, one file each; their fields are in `src/content.config.ts` |
| `public/` | Files served as they are |
| `astro.config.mjs` | The site's address and its redirects |

`src/pages/sitemap.xml.ts` lists the site's pages by hand; the changelog's and the blog's entries come from their collections.

## Public files and CNAME

- **Files served as they are** go in `public/`: the logo, the favicon, the images, `install.sh` and `CNAME`.
- **`public/CNAME` stays `apertrust.org`.**
- **`public/install.sh`** holds no install steps of its own: it runs `tools/install.sh` from the app's repository.

## Images and the link preview

- **The link preview** is the image a page's `image` names, with `imageAlt` as its description.
- **By default** it is `public/images/share.jpg`, the home page's screenshot. It is a JPEG, since not every link previewer takes WebP.
- **The sample photos** the screenshots show have their credits in `src/photos.ts`, as their licence asks ([licences.md](licences.md#other-peoples-work)).

## Publishing

Every push to `main` builds the site and publishes it, through `.github/workflows/deploy.yml`. A merge to `main` is therefore a step your operator approves ([pull-requests.md](pull-requests.md#steps-your-operator-approves)).
