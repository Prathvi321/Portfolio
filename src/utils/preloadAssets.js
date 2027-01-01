// Background asset preloader: schedules after initial paint so first load stays fast
// while warming the browser cache for all WebP images and WebM videos before the user scrolls.

const IMAGE_ASSETS = [
  '/assets/profile/about-me.webp',
  '/assets/profile/headshot.webp',
  '/assets/certificates/python-sql-data-science.webp',
  '/assets/projects/portfolio/portfolio-preview.webp',
  '/assets/projects/codehub/codehub-01.webp',
  '/assets/projects/codehub/codehub-02.webp',
  '/assets/projects/codehub/codehub-03.webp',
  '/assets/projects/codehub/codehub-04.webp',
  '/assets/projects/codehub/codehub-05.webp',
  '/assets/projects/hvev/hvev-01.webp',
  '/assets/projects/hvev/hvev-02.webp',
  '/assets/projects/hvev/hvev-03.webp',
  '/assets/projects/hvev/hvev-04.webp',
  '/assets/projects/hvev/hvev-05.webp',
  '/assets/projects/hvev/hvev-06.webp',
  '/assets/projects/hvev/hvev-07.webp',
  '/assets/projects/utility-box/utility-box-01.webp',
  '/assets/projects/utility-box/utility-box-02.webp',
  '/assets/projects/utility-box/utility-box-03.webp',
  '/assets/projects/utility-box/utility-box-04.webp',
  '/assets/projects/utility-box/utility-box-05.webp',
  '/assets/projects/utility-box/utility-box-06.webp',
  '/assets/projects/drift-guard/drift-guard-01.webp',
  '/assets/projects/drift-guard/drift-guard-02.webp',
  '/assets/projects/drift-guard/drift-guard-03.webp',
  '/assets/projects/drift-guard/drift-guard-04.webp',
  '/assets/projects/sagar-sync/sagar-sync-01.webp',
  '/assets/projects/sagar-sync/sagar-sync-02.webp',
  '/assets/projects/sagar-sync/sagar-sync-03.webp',
  '/assets/projects/sagar-sync/sagar-sync-04.webp',
  '/assets/projects/sagar-sync/sagar-sync-05.webp',
  '/assets/projects/byte-and-build-blog/blog-01.webp',
  '/assets/projects/byte-and-build-blog/blog-02.webp',
  '/assets/projects/byte-and-build-blog/blog-03.webp',
  '/assets/projects/byte-and-build-blog/blog-04.webp',
  '/assets/projects/byte-and-build-blog/blog-05.webp',
  '/assets/projects/raspberry-pi-distance/rpi-01.webp',
  '/assets/projects/raspberry-pi-distance/rpi-02.webp',
  '/assets/projects/raspberry-pi-distance/rpi-03.webp',
  '/assets/projects/raspberry-pi-distance/rpi-04.webp',
  '/assets/projects/mechanical-intelligence-cad/cad-dataset-landing.webp',
  '/assets/projects/mechanical-intelligence-cad/cad-dataset-explorer.webp',
];

const VIDEO_ASSETS = [
  '/assets/projects/git-bridge/git-bridge-demo.webm',
  '/assets/projects/codehub/codehub-launch.webm',
  '/assets/projects/utility-box/utility-box-launch.webm',
  '/assets/projects/sagar-sync/sagar-sync-launch.webm',
  '/assets/projects/mechanical-intelligence-cad/cad-dataset-demo.webm',
  '/assets/creative-corner/headphones-animation.webm',
  '/assets/creative-corner/fire-abstract.webm',
  '/assets/creative-corner/mechanical-keyboard.webm',
  '/assets/creative-corner/ship-in-bottle.webm',
  '/assets/creative-corner/car-fall-animation.webm',
  '/assets/creative-corner/five-loaders.mp4',
];

let hasStarted = false;

export function preloadPortfolioAssets() {
  if (hasStarted || typeof window === 'undefined') return;
  hasStarted = true;

  const start = () => {
    IMAGE_ASSETS.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });

    VIDEO_ASSETS.forEach((src) => {
      fetch(src, { priority: 'low' }).catch(() => {});
    });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(start, { timeout: 1500 });
  } else {
    window.setTimeout(start, 300);
  }
}
