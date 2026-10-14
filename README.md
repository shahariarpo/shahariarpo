# Portfolio Website

A minimal, single-page portfolio built with **plain HTML, CSS, and JavaScript** —
no build step, no dependencies, no trackers.

Sections: **Intro → Experience → Projects → Contact**

## Design language

All visual decisions live in one file: [`css/design-tokens.css`](css/design-tokens.css).
`css/style.css` only ever references those tokens (`var(--…)`), never raw values, so
you can retune the entire site's look by editing the token file.

Core palette:

| Token | Value | Role |
| --- | --- | --- |
| `--color-primary` | `oklch(21.6% 0.006 56.043)` | page background |
| `--color-text` | `oklch(100% 0 0)` | body text (white) |
| `--color-accent` | `oklch(68.5% 0.169 237.323)` | links, hover, tags, focus |

Type is **JetBrains Mono** sitewide, self-hosted from `assets/fonts/`.
No gradients are used anywhere.

## Run locally

No tooling required — just open the file:

```sh
xdg-open index.html      # or: open index.html on macOS
```

Or serve it over HTTP (recommended, so relative paths behave exactly like production):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customize

1. **Your details** — already filled in for Shahariar Ahmed (hero, links, contact,
   footer). Edit `index.html` to change them.
2. **Experience** — the Experience section is currently commented out in `index.html`
   (no experience yet) and its nav link is removed. To restore it: remove the opening
   and closing comment lines around the section, then add back the nav link.
3. **Tech stack** — shown in the hero as tags. Edit the `.hero__stack-list` items.
4. **Projects** — each `<article class="project">` is one card. To add a thumbnail,
   drop an image into `assets/projects/` and replace the placeholder:

   ```html
   <!-- from -->
   <div class="project__media project__media--placeholder" aria-hidden="true">thumbnail</div>
   <!-- to -->
   <div class="project__media"><img src="assets/projects/name.png" alt=""></div>
   ```
5. **Colors, spacing, type** — edit `css/design-tokens.css`.

## Structure

```
portfolio-website/
├── index.html              # the whole site
├── css/
│   ├── design-tokens.css   # design language — single source of truth
│   └── style.css           # layout & components
├── js/
│   └── main.js             # mobile nav toggle + footer year
└── assets/
    ├── fonts/              # JetBrains Mono (woff2)
    └── projects/           # your project thumbnails
```

## Deploying

It's static, so any host works. For **GitHub Pages**, push this folder to a repo and
enable Pages (Settings → Pages → deploy from a branch). The site will be served from
`index.html` with no configuration.
