# Mobile SSH public site

Astro source for the public GitHub Pages site at `https://www.mobilessh.org/`.

GitHub Pages redirects `mobilessh.org` and `mobile-ssh.github.io` to `www.mobilessh.org`.
Keep the Pages custom domain and the `site` URL in `astro.config.mjs` aligned.
Avoid a second redirect rule pointing back to the bare domain.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

GitHub Pages deployment is handled by `.github/workflows/pages.yml`.
