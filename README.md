# Muhammad Nabil Fikri - Portfolio Website

Personal portfolio built with **Astro**, **TypeScript**, **CSS**, and **GSAP**, configured for automatic deployment on GitHub Pages at `https://justmabion.github.io`.

## Features

- Editorial studio layout with warm archival paper light mode and nocturnal dark mode toggle.
- Bilingual English (`EN`) and Bahasa Indonesia (`ID`) content toggle persisted in `localStorage`.
- Interactive discipline filters and live keyword search across all 6 documented projects, including an explicit empty state with filter reset.
- Native `<dialog>` case study viewer with multi-plate image gallery, keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), and loading/error fallbacks.
- Reduced-motion-safe GSAP + ScrollTrigger entrance and parallax choreography (`gsap.matchMedia()`).

## Development

```bash
npm install
npm run dev
npm run check
npm run build
```

## Deploy to GitHub Pages

1. Create a public GitHub repository named `justmabion.github.io` under `https://github.com/justmabion`.
2. Push this project to `main`:
   ```bash
   git remote add origin https://github.com/justmabion/justmabion.github.io.git
   git push -u origin main
   ```
3. In the repository **Settings > Pages**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site automatically on every push to `main`.
