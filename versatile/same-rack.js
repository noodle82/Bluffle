'use strict';

const byId = id => document.getElementById(id);
let board, rack, rackOrder, bag, mode, round, seat, totals, submissions, phase, draft, recent;
let clock, deadline, cpuMoves;
let scoreHistory = [], pausedTime, deferredNext;
let onlineNames, replay, replayStyle, replayVersion = 0, replayFinish;
let layout = currentLayout;
const playerName = i => mode === 'online' ? onlineNames[i] : i === 0 ? 'You' : 'CPU ' + i;
const bonusLabels = { '2L': 'Double letter', '3L': 'Triple letter', '2W': 'Double word', '3W': 'Triple word' };

function chooseMode() {
  onlineClient.disconnect();
  stopClock();
  endRackDrag();
  replayVersion++;
  replayFinish = undefined;
  mode = undefined;
  layout = currentLayout;
  board = Array(size * size).fill('');
  byId('choose-mode').open = false;
  byId('rack').replaceChildren();
  byId('standings').replaceChildren();
  setView('choose');
  renderBoard();
}

function start(nextMode) {
  onlineClient.disconnect();
  replayVersion++;
  replayFinish = undefined;
  mode = nextMode;
  layout = currentLayout;
  round = 1;
  scoreHistory = [];
  deferredNext = undefined;
  totals = Array({ solo: 1, duel: 2, cpu: 4 }[mode]).fill(0);
  ({ board, rack, bag } = dealBoard());
  prepareRound();
}

function prepareRound() {
  submissions = [];
  cpuMoves = mode === 'solo' ? [] : findMoves(board, rack);
  showSeat(0, round === 1);
}

async function showSeat(index, handoff, animateOpening = true) {
  stopClock();
  endRackDrag();
  seat = index;
  draft = new Map();
  rackOrder = rack.map((_, i) => i);
  if (handoff) {
    setView('handoff');
    rackElement.replaceChildren();
    byId('handoff-title').textContent = { cpu: 'Play against three computers', duel: 'Duel the computer', solo: 'Solo practice' }[mode];
    byId('difficulty-control').hidden = mode === 'solo';
    byId('cpu-timer-control').hidden = mode === 'online';
    updateHandoffNote();
    render();
    byId('ready').focus();
    return;
  }
  message('');
  if (animateOpening && round === 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const match = replayVersion;
    setView('deal');
    byId('preview').hidden = true;
    render();
    await dealFromBag();
    if (phase !== 'deal' || match !== replayVersion) return;
    if (mode === 'online' && onlineClient.current.submitted) {
      waitOnline();
      return;
    }
  }
  setView('play');
  render();
  startClock(mode === 'online' ? onlineClient.current.deadline : undefined);
}

function dealFromBag() {
  const bagRect = byId('tile-bag').getBoundingClientRect();
  if (!bagRect.width) return;
  const originX = bagRect.left + bagRect.width / 2;
  const originY = bagRect.top + bagRect.height * .18;
  const flights = Array.from(rackElement.children, (tile, index) => {
    const target = tile.getBoundingClientRect();
    const x = originX - target.left - target.width / 2;
    const y = originY - target.top - target.height / 2;
    return tile.animate?.([
      { opacity: 0, transform: 'translate(' + x + 'px,' + y + 'px) scale(.35)' },
      { opacity: 1, transform: 'translate(' + x * .45 + 'px,' + (y * .45 - 16) + 'px) scale(.82)', offset: .55 },
      { opacity: 1, transform: 'translate(0,0) scale(1)' }
    ], { duration: 340, delay: index * 38, easing: 'ease-out', fill: 'backwards' })?.finished;
  });
  return Promise.allSettled(flights);
}

function usesTimer() {
  return mode === 'online' || byId('cpu-timer').checked;
}

function updateHandoffNote() {
  byId('handoff-note').textContent = usesTimer()
    ? 'Drag tiles onto the board to build your word. You have ' + turnSeconds + ' seconds.'
    : 'Take your time. Play your word or pass when you are ready.';
}

function startClock(until = Date.now() + turnSeconds * 1000) {
  stopClock();
  const display = byId('clock');
  display.hidden = false;
  display.classList.remove('low');
  if (!usesTimer()) {
    deadline = undefined;
    display.textContent = 'Untimed';
    display.setAttribute('aria-label', 'No time limit');
    return;
  }
  display.setAttribute('aria-label', 'Time remaining');
  deadline = until;
  clock = setInterval(tick, 100);
  function tick() {
    const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    display.textContent = '0:' + String(seconds).padStart(2, '0');
    display.classList.toggle('low', seconds <= 5);
    const countdown = byId('board-countdown');
    countdown.hidden = seconds < 1 || seconds > 5;
    countdown.textContent = seconds > 0 && seconds <= 5 ? seconds : '';
    if (!seconds) {
      if (mode === 'online') onlineClient.wait();
      else submit(Boolean(evaluate(board, rack, draft, layout).error));
    }
  }
  tick();
}

function stopClock() {
  clearInterval(clock);
  clock = undefined;
  byId('clock').hidden = true;
  byId('board-countdown').hidden = true;
  byId('board-countdown').textContent = '';
}

function setView(view) {
  if (view !== 'play') keyboardDrag = undefined;
  phase = view;
  byId('game').hidden = view === 'lobby';
  byId('game').dataset.view = view;
  byId('board-status').hidden = false;
  byId('choose-mode').hidden = view !== 'choose';
  byId('handoff').hidden = view !== 'handoff';
  byId('lobby').hidden = view !== 'lobby';
  byId('editor').hidden = view !== 'play' && view !== 'deal';
  byId('editor').inert = view === 'deal';
  byId('recap').hidden = view !== 'recap';
  byId('victory').hidden = true;
  byId('reveal').hidden = view !== 'replay' && view !== 'waiting';
  byId('rack').inert = view !== 'play';
  byId('round-count').textContent = (view === 'choose' ? 1 : round || 1) + ' of ' + rounds;
}

function message(text, error = false) {
  byId('message').textContent = text;
  byId('message').classList.toggle('error', error);
}

function marker(letter) {
  const points = document.createElement('small');
  points.className = 'tile-value';
  points.setAttribute('aria-hidden', 'true');
  points.textContent = value(letter);
  return points;
}

function renderBoard() {
  const surface = byId('board');
  const width = boardWidth(board);
  const bonusSquares = boardBonuses(board, layout);
  surface.style.setProperty('--board-size', width);
  surface.replaceChildren(...board.map((letter, i) => {
    const isReplay = phase === 'replay' && replay?.has(i);
    const isDraft = phase === 'play' && draft.has(i);
    const tile = letter || (isReplay ? rack[replay.get(i)] : isDraft ? rack[draft.get(i)] : '');
    const bonus = bonusSquares.get(i);
    const bonusLabel = bonusLabels[bonus];
    const square = document.createElement('button');
    square.className = 'square' + (tile ? (isDraft ? ' draft' : ' inked') : bonus ? ' bonus-' + bonus.toLowerCase() : '');
    square.dataset.square = i;
    if (isReplay && replayStyle === 'reveal-lower') {
      square.classList.add('reveal-lower');
      square.style.setProperty('--scatter-x', (i % 3 - 1) * 14 + 'px');
      square.style.setProperty('--scatter-y', (i % 2 ? -14 : 14) + 'px');
    }
    if (phase === 'replay' && replayStyle === 'reveal-winning' && recent.has(i)) square.classList.add('reveal-winning');
    if (phase === 'recap' && recent.has(i)) square.classList.add('recent');
    const centre = width % 2 && i === Math.floor(board.length / 2);
    if (centre && !tile) square.classList.add('centre-square');
    if (tile) {
      square.textContent = tile;
      square.append(marker(tile));
    } else if (bonusLabel) {
      const label = document.createElement('span');
      label.className = 'bonus-label';
      const [multiplier, appliesTo] = bonusLabel.split(' ');
      const type = document.createElement('span');
      type.textContent = appliesTo;
      label.append(multiplier, type);
      square.append(label);
    }
    square.setAttribute('aria-label', String.fromCharCode(65 + Math.floor(i / width)) + (i % width + 1)
      + (tile ? ', ' + tile + ', ' + pointLabel(value(tile)) : bonusLabel ? ', ' + bonusLabel : centre ? ', centre' : ', empty'));
    square.disabled = phase !== 'play';
    square.tabIndex = -1;
    return square;
  }));
}

function render() {
  renderStandings();
  renderBoard();
  if (phase === 'play' || phase === 'deal') renderRack();
  if (phase !== 'play') return;
  const preview = evaluate(board, rack, draft, layout);
  byId('preview').hidden = Boolean(preview.error);
  byId('preview-score').textContent = preview.error ? '' : pointLabel(preview.score);
  byId('preview-word').textContent = preview.error ? '' : preview.formed.join(' + ') + (preview.versatile ? ' · Versatile! +10 bonus' : '');
  byId('remove-tiles').disabled = !draft.size || byId('submit').disabled;
}

function renderStandings(scores = totals) {
  byId('standings').replaceChildren(...scores.map((score, i) => ({score, i})).sort((a, b) => b.score - a.score || a.i - b.i).map(({score, i}) => {
    const chip = document.createElement('div');
    chip.className = 'score-chip';
    const label = document.createElement('span');
    label.textContent = playerName(i);
    const points = document.createElement('strong');
    points.textContent = score;
    chip.append(label, points);
    return chip;
  }));
}

function renderRack() {
  const used = new Set(draft.values());
  byId('rack').replaceChildren(...rackOrder.map((slot, position) => {
    const letter = rack[slot];
    const tile = document.createElement('button');
    tile.className = 'rack-letter' + (used.has(slot) ? ' used' : '');
    tile.dataset.position = position;
    tile.textContent = letter;
    tile.append(marker(letter));
    tile.setAttribute('aria-label', letter + ', ' + pointLabel(value(letter)));
    tile.onkeydown = event => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        pickUpWithKeyboard(slot, position);
        return;
      }
      const offset = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
      const destination = position + offset;
      if (!offset || destination < 0 || destination >= rackOrder.length) return;
      event.preventDefault();
      moveRackTile(position, destination);
      byId('rack').children[destination].focus();
    };
    return tile;
  }));
}

function moveRackTile(from, to) {
  rackOrder.splice(to, 0, rackOrder.splice(from, 1)[0]);
  renderRack();
}

const rackElement = byId('rack');
const boardElement = byId('board');
let drag, keyboardDrag;

function endRackDrag() {
  if (!drag) return;
  const active = drag;
  drag = undefined;
  active.ghost?.remove();
  active.target?.classList.remove('drop-target');
  rackElement.classList.remove('return-target');
  active.tile.classList.remove('drag-source');
  active.tiles?.forEach(tile => tile.style.removeProperty('--shift'));
  if (active.origin.hasPointerCapture(active.pointer)) active.origin.releasePointerCapture(active.pointer);
}

function beginTileDrag(event) {
  if (phase !== 'play' || event.button !== 0 || !event.isPrimary || drag) return;
  if (keyboardDrag) {
    keyboardDrag = undefined;
    message('');
  }
  const origin = event.currentTarget;
  const fromBoard = origin === boardElement;
  const tile = event.target.closest(fromBoard ? '.square.draft' : 'button[data-position]');
  if (!tile) return;
  const start = { origin, tile, source: tile.getBoundingClientRect(), pointer: event.pointerId, x: event.clientX, y: event.clientY };
  if (fromBoard) {
    const cell = Number(tile.dataset.square);
    const slot = draft.get(cell);
    if (slot !== undefined) drag = { ...start, cell, slot, rackTile: rackElement.children[rackOrder.indexOf(slot)] };
    return;
  }
  const tiles = [...rackElement.children];
  const positions = tiles.map(item => item.getBoundingClientRect());
  const from = Number(tile.dataset.position);
  drag = { ...start, tiles, positions, from, to: from, slot: rackOrder[from] };
}

function overRack(event) {
  const rect = rackElement.getBoundingClientRect();
  const padding = 16;
  return event.clientX >= rect.left - padding && event.clientX <= rect.right + padding
    && event.clientY >= rect.top - padding && event.clientY <= rect.bottom + padding;
}

function dragHit(event) {
  return document.elementFromPoint(event.clientX, event.clientY);
}

function dropSquare(hit) {
  const square = hit?.closest('#board .square');
  if (!square || drag.tile.classList.contains('used')) return null;
  const i = Number(square.dataset.square);
  return canPlaceAt(i) ? square : null;
}

function canPlaceAt(cell) {
  return Number.isInteger(cell) && cell >= 0 && cell < board.length && !board[cell] && !draft.has(cell);
}

function moveTileDrag(event) {
  if (drag?.pointer !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  const { source } = drag;
  if (!drag.ghost) {
    if (Math.hypot(dx, dy) < 7) return;
    const ghost = drag.tile.cloneNode(true);
    ghost.className = 'rack-letter';
    ghost.classList.add('drag-ghost');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.inert = true;
    ghost.style.width = source.width + 'px';
    ghost.style.height = source.height + 'px';
    document.body.append(ghost);
    drag.ghost = ghost;
    drag.tile.classList.add('drag-source');
    drag.origin.setPointerCapture(event.pointerId);
  }
  event.preventDefault();
  const x = source.left + dx;
  drag.ghost.style.left = x + 'px';
  drag.ghost.style.top = source.top + dy - (event.pointerType === 'touch' ? 13 : 5) + 'px';
  const hit = dragHit(event);
  const target = dropSquare(hit);
  if (target !== drag.target) {
    drag.target?.classList.remove('drop-target');
    target?.classList.add('drop-target');
    drag.target = target;
  }
  if (drag.origin === boardElement) {
    rackElement.classList.toggle('return-target', overRack(event));
    return;
  }
  drag.to = drag.from;
  if (overRack(event)) {
    drag.positions.forEach((cell, i) => {
      if (Math.abs(cell.left - x) < Math.abs(drag.positions[drag.to].left - x)) drag.to = i;
    });
  }
  drag.tiles.forEach((tile, i) => {
    let to = i;
    if (i > drag.from && i <= drag.to) to--;
    if (i < drag.from && i >= drag.to) to++;
    tile.style.setProperty('--shift', drag.positions[to].left - drag.positions[i].left + 'px');
  });
}

function finishTileDrag(event) {
  if (drag?.pointer !== event.pointerId) return;
  const { from, to, ghost, slot, origin, cell } = drag;
  const hit = ghost && dragHit(event);
  const fromBoard = origin === boardElement;
  const target = ghost && dropSquare(hit);
  endRackDrag();
  if (!ghost) return;
  if (fromBoard && overRack(event)) {
    returnDraftTile(cell);
  } else if (target) {
    placeDraftTile(slot, Number(target.dataset.square), cell);
  } else if (fromBoard) {
    if (overRack(event)) returnDraftTile(cell);
  } else if (from !== to && overRack(event)) {
    moveRackTile(from, to);
  }
}

for (const surface of [rackElement, boardElement]) {
  surface.addEventListener('pointerdown', beginTileDrag);
  surface.addEventListener('pointermove', moveTileDrag);
  surface.addEventListener('pointerup', finishTileDrag);
  for (const eventName of ['pointercancel', 'lostpointercapture']) {
    surface.addEventListener(eventName, event => {
      if (eventName === 'lostpointercapture' && event.target !== surface) return;
      if (drag?.pointer === event.pointerId) endRackDrag();
    });
  }
}

function returnDraftTile(cell) {
  draft.delete(cell);
  message('');
  updateDraft();
}

function placeDraftTile(slot, target, source) {
  if (source !== undefined) draft.delete(source);
  draft.set(target, slot);
  message('');
  updateDraft();
}

function pickUpWithKeyboard(slot, position) {
  if (phase !== 'play' || drag) return;
  if (keyboardDrag) {
    const { source } = keyboardDrag;
    keyboardDrag = undefined;
    if (source !== undefined) returnDraftTile(source);
    else message('');
    rackElement.children[position]?.focus();
    return;
  }
  const source = [...draft].find(([, usedSlot]) => usedSlot === slot)?.[0];
  keyboardDrag = { slot, source, position };
  message('Use arrow keys to move and Space to drop. Escape cancels.');
  boardElement.children[source ?? Math.floor(board.length / 2)]?.focus();
}

boardElement.addEventListener('keydown', event => {
  if (!keyboardDrag || phase !== 'play') return;
  const cell = Number(event.target.dataset.square);
  const arrows = { ArrowLeft: ['across', -1], ArrowRight: ['across', 1], ArrowUp: ['down', -1], ArrowDown: ['down', 1] };
  const { slot, source, position } = keyboardDrag;
  if (arrows[event.key]) {
    event.preventDefault();
    const [axis, amount] = arrows[event.key];
    const next = step(cell, axis, amount, boardWidth(board));
    if (next >= 0) boardElement.children[next]?.focus();
  } else if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    if (!canPlaceAt(cell)) return;
    keyboardDrag = undefined;
    placeDraftTile(slot, cell, source);
    rackElement.children[position]?.focus();
  } else if (event.key === 'Escape') {
    event.preventDefault();
    keyboardDrag = undefined;
    message('');
    rackElement.children[position]?.focus();
  }
});

function updateDraft() {
  render();
  if (mode === 'online') onlineClient.saveDraft();
}

function checkWord() {
  if (phase !== 'play') return;
  const move = evaluate(board, rack, draft, layout);
  message(move.error || 'Valid move.', Boolean(move.error));
}

function removeTiles() {
  if (phase !== 'play' || !draft.size || byId('submit').disabled) return;
  endRackDrag();
  keyboardDrag = undefined;
  draft.clear();
  message('Tiles returned to the rack.');
  updateDraft();
}

function submit(pass) {
  if (phase !== 'play') return;
  const move = pass ? { score: 0, formed: [] } : evaluate(board, rack, draft, layout);
  if (move.error) {
    message(move.error, true);
    return;
  }
  if (mode === 'online') {
    onlineClient.submit(pass ? [] : [...draft]);
    return;
  }
  stopClock();
  endRackDrag();
  submissions.push({ ...move, seat, tiles: pass ? new Map() : new Map(draft) });
  totals[seat] += move.score;
  recap();
}

function recap() {
  const moves = mode === 'solo' ? findMoves(board, rack) : cpuMoves;
  for (let i = 1; i < totals.length; i++) {
    const move = cpuSubmission(moves, i, byId('difficulty').value);
    submissions.push(move);
    totals[i] += move.score;
  }
  playReveal(submissions, top => {
    const final = round === rounds;
    const next = () => {
      if (final) {
        start(mode);
        return;
      }
      rack = refillRack(rack, bag, top.tiles);
      round++;
      prepareRound();
    };
    showRecap(top, submissions, mode === 'solo' ? moves[0] : null, final, next);
    if (!final) {
      const version = replayVersion;
      setTimeout(() => {
        if (phase === 'recap' && version === replayVersion) {
          if (byId('settings-dialog').open || byId('history-dialog').open) deferredNext = {version, next};
          else next();
        }
      }, 1450);
    }
  });
}

function playReveal(moves, complete) {
  const ordered = rankMoves(moves);
  const top = ordered.at(-1);
  const bestScore = top.score;
  const winningBoard = [...board];
  for (const [cell, slot] of top.tiles) winningBoard[cell] = rack[slot];
  recent = new Set();
  for (const cell of top.tiles.keys()) {
    for (const axis of ['across', 'down']) {
      const line = scan(winningBoard, cell, axis);
      if (line.length > 1) line.forEach(position => recent.add(position));
    }
  }
  const version = ++replayVersion;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shownScores = [...totals];
  moves.forEach(move => { shownScores[move.seat] -= move.score; });
  setView('replay');
  renderStandings(shownScores);
  byId('skip-reveal').hidden = false;
  function finish() {
    if (version !== replayVersion) return;
    replayVersion++;
    replayFinish = undefined;
    recent = moveHighlights(board, rack, top);
    for (const [cell, slot] of top.tiles) board[cell] = rack[slot];
    complete(top);
  }
  replayFinish = finish;
  let index = 0;
  function show() {
    if (version !== replayVersion) return;
    const move = ordered[index++];
    const last = index === ordered.length;
    const winning = move.score === bestScore && move.tiles.size > 0;
    recent = moveHighlights(board, rack, move);
    shownScores[move.seat] += move.score;
    renderStandings(shownScores);
    replay = move.tiles;
    replayStyle = winning ? 'reveal-winning' : 'reveal-lower';
    byId('reveal-name').textContent = playerName(move.seat) + (winning && move.tiles.size ? ' · best move' : '');
    byId('reveal-word').textContent = (move.formed.join(' + ') || 'Pass') + (move.versatile ? ' · Versatile! +10 bonus' : '');
    byId('reveal-score').textContent = pointLabel(move.score);
    renderBoard();
    const losingWord = !winning && move.tiles.size;
    setTimeout(last ? finish : show, reduced ? (losingWord ? 1000 : 550) : winning ? 1300 : losingWord ? 1400 : 1020);
  }
  show();
}

function showRecap(top, moves, benchmark, final, next) {
  if (!scoreHistory.some(entry => entry.round === round)) {
    scoreHistory.push({round, moves: moves.map(move => ({name: playerName(move.seat), score: move.score,
      word: (move.formed.join(' + ') || 'Pass') + (move.versatile ? ' · Versatile +10' : ''), total: totals[move.seat]}))});
  }
  setView('recap');
  draft.clear();
  renderStandings();
  renderBoard();
  const highest = Math.max(...totals);
  const leaders = totals.flatMap((score, i) => score === highest ? [playerName(i)] : []);
  let title = top.tiles.size ? (top.seat === 0 && mode !== 'online' ? 'You take the board' : playerName(top.seat) + ' takes the board') : 'Everyone passed';
  if (final) {
    if (mode === 'solo') title = 'Final score: ' + highest;
    else title = leaders.length > 1 ? 'Joint winners' : leaders[0] === 'You' ? 'You win' : leaders[0] + ' wins';
  }
  byId('recap-title').textContent = title;
  let note = top.tiles.size ? top.formed.join(' + ') + ' · ' + pointLabel(top.score) : 'The board stays as it is.';
  if (top.versatile) note += ' · Versatile! +10 bonus';
  if (benchmark) note += ' Best available: ' + benchmark.formed.join(' + ') + ' · ' + pointLabel(benchmark.score) + '.';
  byId('recap-note').textContent = note;
  const table = document.createElement('table');
  function row(tag, items) {
    const tr = document.createElement('tr');
    for (const item of items) {
      const cell = document.createElement(tag);
      cell.textContent = item;
      tr.append(cell);
    }
    table.append(tr);
  }
  row('th', ['Player', 'Word', 'Move']);
  [...moves].sort((a, b) => b.score - a.score || a.seat - b.seat).forEach(move => row('td', [playerName(move.seat), (move.formed.join(' + ') || 'Pass') + (move.versatile ? ' · Versatile +10' : ''), move.score]));
  byId('results').replaceChildren(table);
  const button = byId('next');
  button.hidden = final || !next;
  button.onclick = next;
  if (final) showVictory(leaders, highest, next);
  else byId('recap-title').focus();
}

function showVictory(leaders, score, rematch) {
  const solo = mode === 'solo';
  byId('victory-label').textContent = solo ? 'Solo complete' : leaders.length > 1 ? 'Joint winners' : 'The winner is';
  byId('victory-title').textContent = solo ? pointLabel(score) : leaders.join(' & ');
  byId('victory-score').textContent = solo ? '' : pointLabel(score);
  byId('rematch-status').textContent = '';
  const button = byId('rematch');
  button.disabled = false;
  button.onclick = rematch;
  byId('victory').hidden = false;
  byId('victory-title').focus();
}

function enterOnline(capacity = 4) {
  if (mode === 'online' && onlineClient.current) return;
  stopClock();
  endRackDrag();
  replayVersion++;
  replayFinish = undefined;
  mode = 'online';
  byId('rack').replaceChildren();
  setView('lobby');
  onlineClient.open(capacity);
}

function loadOnlineRound(state) {
  onlineNames = state.players;
  totals = state.scores;
  round = state.round;
  board = [...state.board];
  layout = state.layout ?? 'v';
  rack = state.rack;
  if (state.submitted) {
    waitOnline();
    renderStandings();
  } else {
    showSeat(state.seat, false, !state.draft?.length);
    if (state.draft) {
      draft = new Map(state.draft);
      render();
    }
  }
}

function waitOnline() {
  stopClock();
  endRackDrag();
  setView('waiting');
  byId('skip-reveal').hidden = true;
  byId('reveal-name').textContent = 'Waiting for the table';
  byId('reveal-word').textContent = 'Moves are revealed once everyone has played or time is up.';
  byId('reveal-score').textContent = '';
  if (board) renderBoard();
}

function revealOnlineRound(state, complete) {
  stopClock();
  endRackDrag();
  onlineNames = state.players;
  totals = state.scores;
  round = state.round;
  board = [...state.reveal.before];
  layout = state.layout ?? 'v';
  rack = state.rack;
  const moves = state.reveal.moves.map(move => ({ ...move, tiles: new Map(move.tiles) }));
  playReveal(moves, top => {
    const final = round === rounds;
    showRecap(top, moves, null, final, final ? onlineClient.rematch : null);
    complete();
  });
}

byId('cpu').onclick = () => start('cpu');
byId('solo').onclick = () => start('solo');
byId('duel-cpu').onclick = () => start('duel');
byId('online').onclick = () => enterOnline();
byId('duel-online').onclick = () => enterOnline(2);
byId('choose-mode').addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !byId('choose-mode').open) return;
  event.preventDefault();
  byId('choose-mode').open = false;
  byId('game-menu-label').focus();
});
function switchMode() {
  chooseMode();
  byId('game-menu-label').focus();
}
byId('different-mode').onclick = switchMode;
byId('skip-reveal').onclick = () => replayFinish?.();
byId('ready').onclick = () => showSeat(seat, false);
byId('cpu-timer').onchange = updateHandoffNote;
byId('submit').onclick = () => submit(false);
byId('pass').onclick = () => submit(true);
byId('check-word').onclick = checkWord;
byId('remove-tiles').onclick = removeTiles;

async function readWordList(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('Unable to load words');
  return response.text();
}

document.addEventListener('DOMContentLoaded', () => Promise.all([
  readWordList('words.txt?v=versatile-english-2')
]).then(lists => {
  indexWords(lists.join('\n'));
  byId('loading').hidden = true;
  chooseMode();
  document.getElementById('game-main').dataset.ready = 'true';
  document.dispatchEvent(new Event('versatile-ready'));
}).catch(() => {
  byId('loading').textContent = 'The word list couldn’t load. Refresh to try again.';
  document.getElementById('game-main').dataset.ready = 'true';
  document.dispatchEvent(new Event('versatile-ready'));
}));
