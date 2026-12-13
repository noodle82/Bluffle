'use strict';

const opening = document.getElementById('opening-screen');
const gameMain = document.getElementById('game-main');
let carvingFinished = false;
let transitioning = false;

function revealGame() {
  if (!carvingFinished || gameMain.dataset.ready !== 'true' || transitioning) return;
  transitioning = true;
  gameMain.hidden = false;
  // Paint the transparent board before crossfading, avoiding an abrupt cut.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    gameMain.classList.add('intro-enter');
    opening.classList.add('is-leaving');
    setTimeout(() => {
      opening.remove();
      gameMain.classList.remove('intro-pending', 'intro-enter');
      gameMain.inert = false;
      gameMain.removeAttribute('aria-hidden');
    }, 1100);
  }));
}

document.addEventListener('versatile-ready', revealGame);
setTimeout(() => {
  carvingFinished = true;
  revealGame();
}, 2100);
