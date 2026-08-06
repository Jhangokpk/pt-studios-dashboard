# PT Studios — Content Ops Dashboard

A content calendar + analytics dashboard for planning and tracking Instagram posts
(behind-the-shoot, client deliveries, drone reels, before/after edits, testimonials,
booking promos). Built with React + Vite + Recharts. Data is saved in your browser's
local storage, so it persists between visits on the same device/browser.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Deploy to GitHub Pages (recommended — free, automatic)

1. **Create a new GitHub repo** (e.g. `pt-studios-dashboard`) — don't initialize it
   with a README, since you already have one here.

2. **Set the base path.** Open `vite.config.js` and make sure the `base` value
   matches your repo name exactly:
   ```js
   base: "/pt-studios-dashboard/",
   ```
   (If you name your repo something else, change this to match, including the
   leading and trailing slashes.)

3. **Push this project to the repo:**
   ```bash
   cd pt-studios-dashboard
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/pt-studios-dashboard.git
   git push -u origin main
   ```

4. **Turn on GitHub Pages with Actions.** In your repo on GitHub:
   Settings → Pages → under "Build and deployment", set **Source** to
   **GitHub Actions**.

5. **That's it.** The included workflow (`.github/workflows/deploy.yml`) will
   build and deploy automatically every time you push to `main`. Check the
   **Actions** tab to watch it run — it takes about a minute. Your live URL
   will be:
   ```
   https://YOUR_USERNAME.github.io/pt-studios-dashboard/
   ```

## Alternative: deploy from your machine with one command

If you'd rather not use GitHub Actions:

```bash
npm install
npm run deploy
```

This uses the `gh-pages` package (already in `package.json`) to build and push
the `dist` folder straight to a `gh-pages` branch. Then in Settings → Pages,
set **Source** to **Deploy from a branch** → `gh-pages` / `root`.

## Other free hosts (no GitHub Pages config needed)

If you'd rather skip the `base` path step entirely, both of these auto-detect
Vite projects and deploy with zero config — just connect the GitHub repo:

- **Vercel** — vercel.com → New Project → import repo
- **Netlify** — netlify.com → Add new site → import repo

With either of those, you can delete the `base:` line in `vite.config.js`
(or leave it — GitHub Pages needs it, the others don't care).

## Project structure

```
├── src/
│   ├── App.jsx       ← the dashboard (calendar + analytics)
│   └── main.jsx       ← React entry point
├── index.html
├── vite.config.js
└── .github/workflows/deploy.yml   ← auto-deploy on push
```

## Customizing

- **Content categories** — edit the `GENRES` array near the top of `src/App.jsx`.
- **Colors/branding** — edit the `C` object at the top of `src/App.jsx`.
- **Starting data** — the dashboard seeds sample posts on first load; once you
  add your own, they're saved to local storage automatically.
