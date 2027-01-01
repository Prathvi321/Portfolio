// Background asset preloader: waits until window.load + idle so it never blocks
// initial page load, Lighthouse, or main-thread rendering.
// Only preloads lightweight WebP images; videos stream on demand via preload="metadata".

const IMAGE_ASSETS = [
  '/assets/profile/about-me.webp',
  '/assets/certificates/python-sql-data-science.webp',
  '/assets/projects/portfolio/portfolio-preview.webp',
  '/assets/projects/codehub/codehub-01.webp',
  '/assets/projects/hvev/hvev-01.webp',
  '/assets/projects/utility-box/utility-box-01.webp',
  '/assets/projects/drift-guard/drift-guard-01.webp',
  '/assets/projects/sagar-sync/sagar-sync-01.webp',
  '/assets/projects/byte-and-build-blog/blog-01.webp',
  '/assets/projects/raspberry-pi-distance/rpi-01.webp',
  '/assets/projects/mechanical-intelligence-cad/cad-dataset-landing.webp',
  '/assets/projects/mechanical-intelligence-cad/cad-dataset-explorer.webp',
];

let hasStarted = false;

export function preloadPortfolioAssets() {
  if (hasStarted || typeof window === 'undefined') return;
  hasStarted = true;

  const schedulePreload = () => {
    const run = () => {
      IMAGE_ASSETS.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 4000 });
    } else {
      window.setTimeout(run, 2500);
    }
  };

  if (document.readyState === 'complete') {
    window.setTimeout(schedulePreload, 1500);
  } else {
    window.addEventListener('load', () => window.setTimeout(schedulePreload, 1500), { once: true });
  }
}
