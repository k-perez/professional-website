# Karen I. Perez

Personal professional site built with [Astro](https://astro.build), HTML, and CSS. It is a local project. Do not buy a domain or deploy it until the design is approved.

## Design

The palette is observatory night (`#10141b`) and warm paper (`#f3f0ea`), with a brass accent (`#8a6434` / `#c4a36a`). Headlines use Newsreader. Text uses Source Sans 3. Labels use IBM Plex Mono. Navigation is Home (the name), Projects, Leadership, Research, and About, plus a CV download.

## Edit the site

- Page text: `src/pages/*.astro`. These files are HTML with a short block of settings at the top.
- Colors and layout: `src/styles/global.css`. Color and type tokens are at the top of the file.
- Projects, publications, email, and links: `src/data/site.js`.
- Shared header, footer, project cards, and the page frame: `src/components/` and `src/layouts/BaseLayout.astro`.
- The only site JavaScript is `src/scripts/nav.js`, which opens and closes the mobile menu.

To add a photograph:

1. Export a web-sized JPEG or PNG, ideally about 2000 pixels on the long side. Keep the original high-resolution file outside the repo if it is very large.
2. Put the file in `public/images/`, for example `public/images/observatory/green-bank.jpg`.
3. In `src/data/site.js`, replace the placeholder `src`, and rewrite `alt` and `caption`. Set `width` and `height` to the pixel size of the file you added.
4. The hero image is set in `src/pages/index.astro`.

Placeholder art is labeled and lives in `public/images/placeholders/`. It is not a photograph and not a data figure.

The CV request form is at `/request-cv/`. Store the PDF outside the website folder and send it manually when following up.

GitHub is hidden until you set `links.github` in `src/data/site.js`. No personal GitHub profile was verified while building the site.

Before a public launch, change `url` in `src/data/site.js` from `https://example.com` to the real address. That value feeds canonical links, the sitemap, and `robots.txt`.

## Run it locally

This project needs Node.js 22.23.4 or newer, which is what Astro 7 requires. If `node` is not on your PATH, a copy for this machine is at `~/.local/opt/node`.

```sh
export PATH="$HOME/.local/opt/node/bin:$PATH"
npm install
npm run dev
```

Open `http://localhost:4321`.

```sh
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`.

## GitHub

When you want the project on GitHub:

```sh
git init
git add .
git commit -m "Add the personal site."
git branch -M main
git remote add origin git@github.com:YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Do not commit `node_modules/` or `dist/`. Both are listed in `.gitignore`.

## Cloudflare Pages

Use these settings after you approve the design. Do not connect the project before that.

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: 22.23.4 or newer
- Environment variable, if needed: none for this static site

Cloudflare reads `public/_headers` for caching and a few security headers. After the first deploy, confirm the live site URL matches `url` in `src/data/site.js`, then rebuild so the sitemap and canonical links use that host.

No server, database, or paid font service is required.
