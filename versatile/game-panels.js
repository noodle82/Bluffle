'use strict';

function moveHighlights(before, letters, move) {
  const placed = [...before];
  for (const [cell, slot] of move.tiles) placed[cell] = letters[slot];
  const highlighted = new Set();
  for (const cell of move.tiles.keys()) {
    highlighted.add(cell);
    for (const axis of ['across', 'down']) {
      const line = scan(placed, cell, axis);
      if (line.length > 1) line.forEach(position => highlighted.add(position));
    }
  }
  return highlighted;
}

function openPanel(dialog) {
  endRackDrag();
  pausedTime = phase === 'play' && mode !== 'online' && usesTimer() && clock !== undefined
    ? Math.max(0, deadline - Date.now()) : undefined;
  if (pausedTime !== undefined) stopClock();
  dialog.querySelector('.panel-timer-note').hidden = pausedTime === undefined;
  dialog.showModal();
}

function closePanel() {
  if (pausedTime !== undefined && phase === 'play') startClock(Date.now() + pausedTime);
  pausedTime = undefined;
  if (deferredNext && phase === 'recap' && deferredNext.version === replayVersion) {
    const next = deferredNext.next;
    deferredNext = undefined;
    next();
  }
}

for (const dialog of [byId('settings-dialog'), byId('history-dialog')]) {
  dialog.addEventListener('close', closePanel);
  dialog.querySelector('[data-close-dialog]').onclick = () => dialog.close();
}
function settingsHome() {
  byId('settings-main').hidden = false;
  byId('help-panel').hidden = true;
  byId('settings-heading').textContent = 'Settings';
  byId('settings-dialog').scrollTop = 0;
}
byId('settings-button').onclick = () => { settingsHome(); openPanel(byId('settings-dialog')); };
byId('help-game').onclick = () => {
  byId('settings-main').hidden = true;
  byId('help-panel').hidden = false;
  byId('settings-heading').textContent = 'How to play';
  byId('settings-dialog').scrollTop = 0;
  byId('settings-back').focus();
};
byId('settings-back').onclick = () => { settingsHome(); byId('help-game').focus(); };
byId('home-game').onclick = () => {
  deferredNext = undefined;
  switchMode();
  byId('settings-dialog').close();
};

function openHistory() {
  const content = byId('score-history');
  content.replaceChildren();
  if (!scoreHistory.length) {
    const note = document.createElement('p');
    note.textContent = 'Your round-by-round scores will appear here after the first round.';
    content.append(note);
  }
  for (const entry of scoreHistory) {
    const heading = document.createElement('h3');
    heading.textContent = 'Round ' + entry.round;
    const table = document.createElement('table');
    const caption = document.createElement('caption');
    caption.textContent = 'Scores after round ' + entry.round;
    caption.className = 'visually-hidden';
    table.append(caption);
    for (const [index, values] of [
      ['Player', 'Word', 'Round', 'Total'],
      ...[...entry.moves].sort((a, b) => b.total - a.total).map(move => [move.name, move.word, move.score, move.total])
    ].entries()) {
      const row = document.createElement('tr');
      for (const value of values) {
        const cell = document.createElement(index ? 'td' : 'th');
        cell.textContent = value;
        if (!index) cell.scope = 'col';
        row.append(cell);
      }
      table.append(row);
    }
    content.append(heading, table);
  }
  openPanel(byId('history-dialog'));
}
byId('score-history-button').onclick = openHistory;
byId('score-history-button').onkeydown = event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openHistory(); }
};

byId('share-game').onclick = async () => {
  const url = 'https://bluffle.co.uk/versatile/';
  try {
    if (navigator.share) {
      await navigator.share({title: 'Versatile', text: 'Try Versatile, a word-board game.', url});
      byId('share-status').textContent = 'Thanks for sharing Versatile.';
      return;
    }
    await navigator.clipboard.writeText(url);
    byId('share-status').textContent = 'Game link copied. Send it to a friend.';
  } catch (error) {
    if (error.name === 'AbortError') return;
    byId('share-status').textContent = 'Copy this link to share the game.';
    byId('share-link-label').hidden = false;
    byId('share-link').select();
  }
};
