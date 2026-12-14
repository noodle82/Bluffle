'use strict';

(() => {
  const surface = document.getElementById('board');
  let frame;

  function fitBoard() {
    frame = undefined;
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    document.documentElement.style.setProperty('--app-height', Math.floor(viewportHeight) + 'px');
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
