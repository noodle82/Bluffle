'use strict';

(() => {
  const surface = document.getElementById('board');
  let frame;

  function fitBoard() {
    frame = undefined;
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    document.documentElement.style.setProperty('--app-height', Math.floor(viewportHeight) + 'px');
    if (window.matchMedia('(orientation: landscape) and (min-width: 600px)').matches) {
      const main = document.getElementById('game-main');
      const availableWidth = main.clientWidth - 16;
      if (availableWidth > 0) {
        const rail = Math.min(18, Math.max(10, innerWidth * .011));
        const plaque = Math.min(42, Math.max(30, innerWidth * .028));
        const gap = Math.min(24, Math.max(12, innerWidth * .018));
        const sidebar = 240;
        // Prefer a larger playing surface; landscape may scroll vertically.
        const frameWidth = Math.floor(availableWidth - gap - sidebar);
        document.documentElement.style.setProperty('--landscape-frame', Math.max(180, frameWidth) + 'px');
        document.documentElement.style.setProperty('--landscape-frame-height', Math.max(180, frameWidth) + plaque - rail + 'px');
      }
    }
    // Give the grid an explicit height as well as its CSS aspect ratio. This
    // avoids intrinsic button-row sizing stretching the board in mobile Safari.
    const width = surface.getBoundingClientRect().width;
    if (width > 0) {
      const height = Math.round(width * 100) / 100 + 'px';
      if (surface.style.height !== height) surface.style.height = height;
    }
  }

  function scheduleFit() {
    if (frame === undefined) frame = requestAnimationFrame(fitBoard);
  }

  if (window.ResizeObserver) new ResizeObserver(scheduleFit).observe(surface);
  window.addEventListener('resize', scheduleFit);
  window.addEventListener('orientationchange', scheduleFit);
  window.visualViewport?.addEventListener('resize', scheduleFit);
  document.addEventListener('versatile-ready', scheduleFit);
  fitBoard();
})();
