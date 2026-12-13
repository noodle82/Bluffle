'use strict';

const size = 11;
const handSize = 7;
const rounds = 5;
const turnSeconds = 45;
const cpuStrength = { easy: [.35, .42, .48], medium: [.60, .77, .92], expert: [1, .94, .97] };
const values = { B: 3, C: 3, D: 2, F: 4, G: 2, H: 3, J: 7, K: 5, M: 3, P: 3, Q: 9, V: 5, W: 4, X: 8, Y: 4, Z: 9 };
const distribution = {
  A: 9, B: 2, C: 3, D: 4, E: 11, F: 2, G: 3, H: 3, I: 8, J: 1, K: 1, L: 4, M: 2,
  N: 6, O: 8, P: 2, Q: 1, R: 7, S: 5, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1
};
const legacyBonuses = new Map([
  [0,'3W'],[3,'2W'],[15,'2W'],[19,'2L'],[22,'3L'],[26,'2L'],[27,'2L'],[33,'3L'],
  [37,'2W'],[43,'2W'],[47,'3L'],[53,'2L'],[54,'2L'],[58,'3L'],[61,'2L'],[65,'2W'],[77,'2W'],[80,'3W']
]);
const vBonuses = new Map([
  [0, '3W'], [9, '3W'], [21, '2W'], [28, '2W'], [52, '3L'], [57, '3L'],
  [73, '2L'], [76, '2L'], [94, '2L'], [95, '2L']
]);
const doubleBonuses = new Map([
  [11, '2W'], [18, '2W'], [33, '2L'], [36, '2L'],
  [63, '2L'], [66, '2L'], [81, '2W'], [88, '2W']
]);
const nestedBonuses = new Map([
  [11, '3W'], [18, '3L'], [33, '2L'], [36, '2W'],
  [63, '2W'], [66, '2L'], [81, '3L'], [88, '3W']
]);
const staggeredBonuses = new Map([
  [13, '3W'], [16, '3L'], [31, '2W'], [38, '2L'],
  [61, '2L'], [68, '2W'], [83, '3L'], [86, '3W']
]);
const centredBonuses = new Map([
  [14, '3W'], [18, '3L'], [34, '2W'], [42, '2L'],
  [78, '2L'], [86, '2W'], [102, '3L'], [106, '3W']
]);
const diagonalBonuses = new Map([
  [0, '3W'], [10, '3L'], [36, '2W'], [40, '2L'],
  [80, '2L'], [84, '2W'], [110, '3L'], [120, '3W']
]);
const mirroredBonuses = new Map([
  [0, '3W'], [10, '3W'], [110, '3W'], [120, '3W'],
  [12, '2W'], [20, '2W'], [36, '2W'], [40, '2W'], [80, '2W'], [84, '2W'], [100, '2W'], [108, '2W'],
  [16, '3L'], [56, '3L'], [64, '3L'], [104, '3L'],
  [25, '2L'], [29, '2L'], [35, '2L'], [41, '2L'], [79, '2L'], [85, '2L'], [91, '2L'], [95, '2L']
]);
const bonuses = new Map([
  [0, '3W'], [10, '3W'], [110, '3W'], [120, '3W'],
  [12, '2W'], [20, '2W'], [100, '2W'], [108, '2W'],
  [5, '3L'], [55, '3L'], [65, '3L'], [115, '3L'],
  [25, '2L'], [29, '2L'], [35, '2L'], [41, '2L'], [79, '2L'], [85, '2L'], [91, '2L'], [95, '2L']
]);
const currentLayout = 'edge-triples';
const boardWidth = board => Math.sqrt(board.length);
function boardBonuses(board, layout = currentLayout) {
  if (board.length === 81) return legacyBonuses;
  if (layout === 'symmetric') return doubleBonuses;
  if (layout === 'two-per-type') return nestedBonuses;
  if (layout === 'v') return vBonuses;
  if (layout === 'centred') return centredBonuses;
  if (layout === 'diagonals') return diagonalBonuses;
  if (layout === 'mirrored') return mirroredBonuses;
  return board.length === 100 ? staggeredBonuses : bonuses;
}
const words = new Set();
const trie = { children: new Map() };
const value = letter => values[letter] || 1;
const pointLabel = score => score + (score === 1 ? ' point' : ' points');

function indexWords(text) {
  for (const word of text.toUpperCase().trim().split(/\s+/)) {
    if (!/^[A-Z]+$/.test(word) || word.length < 2 || word.length > size) continue;
    words.add(word);
    let prefix = trie;
    for (const letter of word) {
      if (!prefix.children.has(letter)) prefix.children.set(letter, { children: new Map() });
      prefix = prefix.children.get(letter);
    }
    prefix.word = word;
  }
}

function step(cell, direction, amount, width) {
  if (direction === 'across') {
    const column = cell % width + amount;
    return column < 0 || column >= width ? -1 : cell + amount;
  }
  const next = cell + amount * width;
  return next < 0 || next >= width * width ? -1 : next;
}

function scan(letters, cell, direction) {
  const width = boardWidth(letters);
  let first = cell;
  let previous = step(first, direction, -1, width);
  while (previous >= 0 && letters[previous]) {
    first = previous;
    previous = step(first, direction, -1, width);
  }
  const positions = [];
  for (let i = first; i >= 0 && letters[i]; i = step(i, direction, 1, width)) positions.push(i);
  return positions;
}

function evaluate(board, rack, draft, layout) {
  if (!draft.size) return { error: 'Place at least one tile.' };
  const width = boardWidth(board);
  const placed = [...draft.keys()];
  const across = placed.every(i => Math.floor(i / width) === Math.floor(placed[0] / width));
  const down = placed.every(i => i % width === placed[0] % width);
  if (!across && !down) return { error: 'Keep your play in one row or column.' };
  const letters = [...board];
  for (const [i, slot] of draft) letters[i] = rack[slot];
  if (placed.length > 1 && !placed.every(i => scan(letters, placed[0], across ? 'across' : 'down').includes(i))) {
    return { error: 'Fill the gaps between your tiles.' };
  }
  const found = new Map();
  let linked = false;
  for (const cell of placed) {
    for (const direction of ['across', 'down']) {
      const line = scan(letters, cell, direction);
      if (line.length < 2) continue;
      found.set(direction + line[0], line);
      if (line.some(i => board[i])) linked = true;
    }
  }
  if (!linked) return { error: 'Connect your move to a word on the board.' };
  let score = 0;
  const formed = [];
  const squares = boardBonuses(board, layout);
  for (const line of found.values()) {
    const word = line.map(i => letters[i]).join('');
    if (!words.has(word)) return { error: word + ' isn’t in the Versatile English word list.' };
    let points = 0;
    let multiplier = 1;
    for (const i of line) {
      const bonus = draft.has(i) ? squares.get(i) : '';
      points += value(letters[i]) * (bonus === '2L' ? 2 : bonus === '3L' ? 3 : 1);
      if (bonus === '2W') multiplier *= 2;
      if (bonus === '3W') multiplier *= 3;
    }
    formed.push(word);
    score += points * multiplier;
  }
  if (draft.size === handSize) score += 20;
  return { score, formed };
}

function findMoves(board, rack, layout) {
  const width = boardWidth(board);
  const found = new Map();
  for (const direction of ['across', 'down']) {
    const cross = direction === 'across' ? 'down' : 'across';
    const constraints = board.map((letter, cell) => {
      if (letter) return null;
      const prefix = [];
      const suffix = [];
      for (let i = step(cell, cross, -1, width); i >= 0 && board[i]; i = step(i, cross, -1, width)) prefix.unshift(board[i]);
      for (let i = step(cell, cross, 1, width); i >= 0 && board[i]; i = step(i, cross, 1, width)) suffix.push(board[i]);
      return prefix.length || suffix.length ? [prefix.join(''), suffix.join('')] : null;
    });
    const draft = new Map();
    const used = new Set();
    function extend(cell, node, linked) {
      if ((cell < 0 || !board[cell]) && node.word && linked && draft.size) {
        const key = [...draft].sort(([a], [b]) => a - b).map(([i, slot]) => i + rack[slot]).join('/');
        if (!found.has(key)) {
          const move = evaluate(board, rack, draft, layout);
          if (!move.error) found.set(key, { ...move, tiles: new Map(draft) });
        }
      }
      if (cell < 0) return;
      const next = step(cell, direction, 1, width);
      if (board[cell]) {
        const child = node.children.get(board[cell]);
        if (child) extend(next, child, true);
        return;
      }
      const tried = new Set();
      const constraint = constraints[cell];
      for (let slot = 0; slot < rack.length; slot++) {
        const letter = rack[slot];
        if (used.has(slot) || tried.has(letter)) continue;
        const child = node.children.get(letter);
        if (!child || constraint && !words.has(constraint[0] + letter + constraint[1])) continue;
        tried.add(letter);
        draft.set(cell, slot);
        used.add(slot);
        extend(next, child, linked || Boolean(constraint));
        draft.delete(cell);
        used.delete(slot);
      }
    }
    for (let first = 0; first < board.length; first++) {
      const previous = step(first, direction, -1, width);
      if (previous >= 0 && board[previous]) continue;
      extend(first, trie, false);
    }
  }
  return [...found.values()].sort((a, b) => b.score - a.score);
}

function shuffle(letters) {
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters;
}


const openingWords = 'PLAY GARDEN STONE TRAIL RIVER CLOUD MUSIC LIGHT DREAM WATER EARTH GREEN HOUSE BREAD CHAIR TABLE TRAIN BEACH FIELD FLOWER BRIDGE FOREST SPRING WINTER SUMMER AUTUMN PLANET SILVER GOLDEN ORANGE PURPLE BASKET CANDLE CASTLE FEATHER ISLAND MARKET MEADOW POCKET WINDOW'.split(' ');
let previousOpening;

function dealBoard() {
  const board = Array(size * size).fill('');
  const bag = Object.entries(distribution).flatMap(([letter, count]) => Array(count).fill(letter));
  // Avoid repeating the last opening, including when the page is refreshed.
  let last = previousOpening;
  try { last = localStorage.getItem('versatile-last-opening') || last; } catch {}
  const choices = openingWords.filter(word => words.has(word) && word !== last);
  const anchor = choices[Math.floor(Math.random() * choices.length)];
  previousOpening = anchor;
  try { localStorage.setItem('versatile-last-opening', anchor); } catch {}
  const across = Math.random() < .5;
  const middle = Math.floor(size / 2);
  const start = Math.floor((size - anchor.length) / 2);
  [...anchor].forEach((letter, i) => {
    board[across ? middle * size + start + i : (start + i) * size + middle] = letter;
    bag.splice(bag.indexOf(letter), 1);
  });
  // Deal a fresh rack, retaining a playable mixture of vowels and consonants.
  let rack;
  for (let attempt = 0; attempt < 100; attempt++) {
    shuffle(bag);
    rack = bag.splice(-handSize);
    const vowels = rack.filter(letter => 'AEIOU'.includes(letter)).length;
    if (vowels >= 2 && vowels <= 4 && findMoves(board, rack).length) break;
    if (attempt < 99) bag.push(...rack);
  }
  return { board, rack, bag };
}

function refillRack(rack, bag, tiles) {
  const used = new Set(tiles.values());
  if (!used.size) {
    bag.push(...rack);
    shuffle(bag);
  }
  const next = used.size ? rack.filter((_, i) => !used.has(i)) : [];
  while (next.length < handSize && bag.length) next.push(bag.pop());
  return next;
}

function cpuSubmission(moves, seat, difficulty = 'medium') {
  const strengths = cpuStrength[difficulty];
  const strength = strengths[(seat - 1 + strengths.length) % strengths.length];
  const threshold = Math.ceil((moves[0]?.score || 0) * strength);
  const move = moves.find(candidate => candidate.score <= threshold) || moves.at(-1);
  return { ...(move || { score: 0, formed: [], tiles: new Map() }), seat };
}

function rankMoves(moves) {
  return [...moves].sort((a, b) => a.score - b.score || b.seat - a.seat);
}
