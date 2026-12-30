# Mobile SSH public site

Astro source for the public GitHub Pages site at `https://www.mobilessh.org/`.

GitHub Pages redirects `mobilessh.org` and `mobile-ssh.github.io` to `www.mobilessh.org`.
Keep the Pages custom domain and the `site` URL in `astro.config.mjs` aligned.
Avoid a second redirect rule pointing back to the bare domain.

If a browser cached a broken redirect, open [the recovery link](https://www.mobilessh.org/?refresh=1)
in the affected browser profile. The distinct URL bypasses the old homepage entry.
It also asks the browser to refresh the bare domain's redirect in the background.
This is best effort. If the original address still loops, clear cached files for
the affected browser and use the direct `www` address.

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
