# Shviraya Exports Pvt Ltd — Corporate Website

**Tagline:** Bringing Tradition to the World  
**Focus:** Import • Export • Pooja Items  
**Headquarters:** L-2/B, Mohan Garden, Nawada, New Delhi - 110059, India

A pure static HTML5, CSS3, and vanilla JavaScript multi-page website built with relative paths and zero external dependencies or build steps.

---

## Project Structure

- `index.html` — Home page (hero with 3D gold wireframe globe, product marquee, About teaser with animated counters, Import/Export highlights, featured products, 4-step workflow, trust pillars, CTA)
- `about.html` — Company story, mission, core values, why choose us, and global reach
- `import.html` — Import from China (Stationery, Tumblers & Drinkware, Electronics)
- `export.html` — Export from India (Pooja Articles, Spices, Rice & Millets, Fresh Vegetables, Handicrafts, Homecare, Copper Bottles)
- `products.html` — Filterable product gallery (`All`, `Import`, `Export`, `Pooja`, `Spices`, `Grains`, `Handicrafts`)
- `process.html` — 6-stage animated vertical trade timeline and FAQ accordion
- `contact.html` — Validated enquiry form (opens WhatsApp with formatted message + email fallback), contact cards, and embedded Google Map
- `404.html` — Branded fallback page
- `css/style.css` — Complete design system, responsive layouts, 3D card tilt, globe styling, and reduced-motion rules
- `js/main.js` — Vanilla JS interactions (3D globe animation, tilt glow, counters, filters, timeline, accordion, form dispatch)
- `assets/logo.png` & `assets/favicon.png` — Brand logo and favicon
- `assets/images/` — Local offline-ready product and logistics images (+ `CREDITS.txt`)

---

## 1. How to Run in VS Code (Live Server)

1. Open the extracted project folder (`shviraya-exports`) directly in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) if not already installed.
3. Right-click `index.html` in the Explorer sidebar and choose **Open with Live Server** (or click **Go Live** in the bottom status bar).
4. Alternatively, run any static file server from the project root, for example:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

---

## 2. How to Deploy on Vercel

1. Push the contents of this folder to a GitHub/GitLab/Bitbucket repository, or install the Vercel CLI (`npm i -g vercel`).
2. Import the repository in the Vercel dashboard (Framework Preset: **Other**, Build Command: leave empty, Output Directory: `.`).
3. `vercel.json` already enables `cleanUrls: true` and `404.html` serves automatically for missing routes.
4. Click **Deploy**.

---

## 3. How to Deploy on GitHub Pages

1. Create a GitHub repository and push all files in this folder to the `main` branch (with `index.html` at the repository root).
2. The included `.nojekyll` file ensures GitHub Pages serves all folders directly without Jekyll processing.
3. All asset, stylesheet, script, and page paths are **relative** (e.g., `css/style.css`), so the site works cleanly even on project sub-paths like `https://<username>.github.io/<repo-name>/`.
4. Go to **Repository Settings → Pages → Source**, select **Deploy from a branch** (`main` / `/ (root)`), and save.

---

## 4. How to Change Contact Details

- **Phone:** Update the `tel:` links and displayed `+91 99116 74741` number across the `.html` files.
- **WhatsApp Number:** Search across the `.html` files and `js/main.js` for `919999934141` and `+91 99999 34141`, and replace them if the WhatsApp number changes.
- **Email Address:** Search for `Shvirayaexports@gmail.com` across the `.html` files and `js/main.js`.
- **Office Address & Map:** Update the address text in the footer and `contact.html`, and update the Google Maps embed query URL in `contact.html`.

---

## 5. How to Replace Images

- Replace any image inside `assets/images/` while keeping the same filename (e.g., `pooja-articles.jpg`), or add a new file and update the `src="assets/images/..."` attribute in the corresponding HTML file.
- Recommended format: optimized JPG or WebP, landscape `4:3` aspect ratio for product cards (around `1200×900` to `1600×1200` px) and `16:9` for the hero background.
- Replace `assets/logo.png` and `assets/favicon.png` with updated brand marks using the same filenames.

---

## 6. How to Change the Developer Name in the Footer

1. Open each `.html` file (`index.html`, `about.html`, `import.html`, `export.html`, `products.html`, `process.html`, `contact.html`, `404.html`) and locate the footer bottom bar:
   ```html
   Website by <a href="contact.html" class="dev-credit-link">[DEVELOPER NAME]</a>
   ```
2. Replace `[DEVELOPER NAME]` with your name or agency name, and update `href="..."` to your portfolio URL (adding `target="_blank" rel="noopener noreferrer"` if external).
