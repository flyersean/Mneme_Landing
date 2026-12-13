# Mneme — Landing Page

Static marketing / documentation landing page for [Mneme](https://github.com/flyersean/Mneme),
served with **GitHub Pages** at:

**https://flyersean.github.io/Mneme_Landing/**

## What's here

| File | Purpose |
|------|---------|
| `index.html` | The whole page — hero, architecture diagram, memory-lab demo, screenshot gallery, harness explorer, extensions, quickstart |
| `styles.css` | Dark theme (cyan/teal/violet), glass surfaces, responsive down to mobile |
| `app.js` | Canvas constellation background, architecture packet animation, similarity-slider demo, screenshot tabs + lightbox, ICM file explorer, copy buttons, smooth-scroll nav + scroll-spy |
| `assets/*.png` | Real dark-mode screenshots of the running Mneme UI |
| `assets/favicon.svg` | Site icon |
| `.nojekyll` | Tells GitHub Pages to skip Jekyll so files serve verbatim |

No build step, no dependencies, no framework. Edit the files and push.

## Local preview

```bash
cd Mneme_Landing
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploying

Pushing to `main` is the deploy. GitHub Pages is configured as
*Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`*,
so every push rebuilds the site in ~30–60 seconds.

```bash
git add -A
git commit -m "Update landing page"
git push
```

## Notes

- The screenshot gallery's URL bar is a link to `http://localhost:8080/...` — those
  only resolve on a machine that is actually running Mneme.
- Fonts load from Google Fonts; everything else is local.
- The page is fully static and works offline apart from the fonts.

## License

MIT — same as Mneme.
