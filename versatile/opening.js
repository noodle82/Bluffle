'use strict';

// Start the three seconds when the opening is first painted. Word-list loading
// continues behind it, so a slow connection still gets the normal loading state.
requestAnimationFrame(() => {
  setTimeout(() => {
    document.getElementById('game-main').hidden = false;
    document.getElementById('opening-screen').remove();
  }, 3000);
});
