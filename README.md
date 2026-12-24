# Alfredo's Pizza King — Phase 1 website

Static Phase 1 site for **Alfredo's Pizza King**, 2316 Atlantic Ave, Atlantic City, NJ 08401.

The site is a single-page menu and visit page: hours, house favorites, deals, a searchable bilingual (EN/ES) menu, and click-to-call ordering at (609) 340-8000.

## Layout

- `index.html` — page markup
- `assets/css/styles.css` — styles
- `assets/js/main.js` — menu rendering, language toggle, and call tracking
- `assets/menu.json` — menu, deals, and restaurant data
- `assets/img/` — photos, logo, favicon, and Open Graph image

## Call tracking

Click-to-call links post a JSON payload to:

`https://alfredos-pizza-api.jasonmarcial95.workers.dev/api/call-click`

## Deploy

This site deploys to **Cloudflare Pages**. Publish the repository root as a static site (no build step). `index.html` is the entry point.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/`.
