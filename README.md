# Pon Hari (`@ponhari_arts`) — Art Portfolio Website

A colorful, glass-themed frontend-only portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide Icons**.

## Features
- **Prismatic Dark Glass Theme:** Deep obsidian canvas (`#07070c`) with drifting peacock cyan, emerald, saffron gold, and royal indigo ambient blobs that dynamically shift with each gallery category.
- **Shattered-Glass Hero Reveal:** Geometric SVG hairline fractures, glowing artist portrait ring (with automatic gradient monogram fallback if `public/images/profile.jpg` is missing), and floating parallax artwork previews.
- **Prismatic Light-Glare Gallery Cards:** Cursor-tracking rainbow/silver glass-reflection sheen, responsive masonry layout, Reel badges, and frosted-glass Lightbox with Instagram Embed support.
- **WhatsApp Commission Flow (`/contact`):** Validates inquiry details and opens a pre-filled WhatsApp chat (`+91 63819 99121`).
- **Hidden Admin Panel (`/admin`):** Accessible via the small lock icon in the footer. Default PIN is `1999` (configurable in `src/config.js`). Add, reorder, delete, preview in `localStorage`, and export/copy `posts.json`.

## Setup & Local Development
```bash
npm install
npm run dev
```

## Customization
1. **Add Pon Hari's Real Photo:** Place the portrait photo at `public/images/profile.jpg`.
2. **Edit Artist Details & Admin PIN:** Update `src/config.js`.
3. **Update Artworks Permanently:**
   - Use `/admin` to add/edit artworks and click **Download `posts.json`** (or **Copy JSON**).
   - Replace `src/data/posts.json` with your downloaded file and redeploy.
4. **Build for Deployment (Vercel / Netlify):**
   ```bash
   npm run build
   ```
   Output folder: `dist/`. Uses `HashRouter`, so deep routes (`/#/contact`, `/#/admin`) work out of the box without server rewrite rules.
