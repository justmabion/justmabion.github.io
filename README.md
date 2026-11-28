# Muhammad Nabil Fikri - Portfolio Website

Personal portfolio built with **Astro**, **TypeScript**, **CSS**, and **GSAP**, styled in a Tokyo Night developer workspace aesthetic inspired by `pravinmane.com` and configured for automatic GitHub Pages deployment at `https://justmabion.github.io`.

## Features

- Tokyo Night dark default (`#1A1B26`) with a working Light Mode toggle (`#FAFAFA`), both verified for WCAG AA contrast.
- `Inter` and `JetBrains Mono` typography with skippable terminal boot sequence, ambient background layer, and a visible `Pause FX` control (`prefers-reduced-motion` compliant).
- Bilingual English (`EN`) and Bahasa Indonesia (`ID`) toggle persisted in `localStorage`.
- Interactive Selected Work catalog with category filters, live keyword search, explicit empty state + reset, and native `<dialog>` case study viewer with HD multi-plate gallery (`Escape`, `ArrowLeft`, `ArrowRight`).
- Scroll-tracked Journey timeline progress line and GSAP ScrollTrigger reveals, plus a fixed bottom IDE statusbar.

## Development

```bash
npm install
npm run dev
npm run check
npm run build
```

## Deploy to GitHub Pages

1. Create a public GitHub repository named `justmabion.github.io` under `https://github.com/justmabion`.
2. Push this repository to `main`:
   ```bash
   git push -u origin main
   ```
3. In **Settings > Pages**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site automatically on every push to `main`.
