# Zubuz

## A website powered by Jigsaw static site.  🚀

> Zubuz is a growth marketing agency based in Cebu, Philippines. 



## ✨ Features

- **Jigsaw:** is designed for people who knows the power PHP and Laravel.

## Deployment (GitHub → Netlify)

All original project files and the archived directory are retained. The default deployment now publishes the corrected, committed static website in `build_production/`, without running PHP, Composer, Jigsaw or Vite on Netlify.

1. Extract the ZIP and upload the **contents** of the `zubuz-main` folder to the root of your GitHub repository (including `netlify.toml` and `build_production/`).
2. In Netlify, import the GitHub repository as a new project and choose the branch you pushed (usually `main`).
3. Use the following settings, matching the repository's `netlify.toml`:

   - Base directory: `build_production`
   - Package directory: blank
   - Build command: blank
   - Publish directory: `.` (relative to the base directory; effective repository path: `build_production`)
   - Functions directory: blank
   - Framework preset: none, if requested
   - Environment variables: none required for this static site

4. Deploy the project. Only the static output is publicly served, not `source/` or `archived/`.

If the interface displays an automatically detected Vite or PHP build command, clear it. The root `netlify.toml` is the intended configuration. Alternatively, for a manual deployment, upload only `build_production/` to Netlify Drop.

## Local preview

From the project root, with Python installed:

```sh
python -m http.server 8000 --directory build_production
```

Open http://localhost:8000. No PHP server or database is needed to preview the deployment files. Avoid opening `index.html` directly with `file://` because its asset URLs are root-relative.

## Editing the website

- Editable Jigsaw content: `source/index.blade.php` and `source/_layouts/main.blade.php`.
- Shared landing-page styles and interactions: `source/assets/site.css` and `source/assets/site.js` (also copied to `build_production/assets/`).
- Deployable homepage: `build_production/index.html`.
- The original full-resolution photograph is retained; the page uses the optimized WebP copy.
- The existing Calendly booking URL is unchanged. If the popup script fails or has not loaded, the link opens Calendly directly.

Netlify deploys the **committed output**, so changes to the source alone will not appear online. Update the corresponding production files as well, or regenerate the production output locally before pushing. The original Composer and NPM configurations are retained for source development. A normal local build can be attempted with `composer install`, `npm ci`, `npm run build`, and then `php vendor/bin/jigsaw build production` (run in that order from the root). This dependency-based build was not executed in the offline repair environment. Inspect the regenerated output and remove any unintended draft files from it before publishing; the current committed output contains only the site and its assets.

Once a permanent domain is chosen, set `baseUrl` in `config.production.php` and add the corresponding absolute canonical URL to the deployed page (or regenerate it). No guessed domain is embedded.

## Repair validation

The committed HTML, CSS, JavaScript and image were tested in Chromium with local assets embedded for testing at 1440×900, 1024×768, 390×844 and 320×568. Modal opening, all close buttons, backdrop dismissal, Escape, focus trapping/restoration, responsive widths and the Calendly popup/fallback logic were checked. Local asset references and Netlify paths were checked against the ZIP contents. External Calendly calls were simulated; a live booking and a real Netlify deployment were not performed. The original Composer/Vite build was not run because the repair environment has no package registry access.
