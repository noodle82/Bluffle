'use strict';

const onlineClient = (() => {
  const storageKey = 'same-rack-room';
  let session, current, pollTimer, sequence = 0, epoch = 0, capacity = 4;
  let shownRound = 0, shownReveal = 0, animating = false, sending = false;
  const el = id => document.getElementById(id);
  const say = message => { el('online-message').textContent = message; };
  const showLobbyTitle = () => { el('lobby-title').textContent = capacity === 2 ? 'Online duel' : 'Four-player online'; };

  function saved() {
    try { return JSON.parse(sessionStorage.getItem(storageKey)); }
    catch { return null; }
  }

  async function request(action, payload = {}, withSession = session) {
    const headers = {};
    if (withSession) headers.Authorization = 'Bearer ' + withSession.token;
    const url = '/api/same-rack/' + action;
    const response = await fetch(action === 'state' ? url + '?code=' + encodeURIComponent(withSession.code) : url, action === 'state'
      ? { headers }
      : { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: withSession?.code, ...payload }) });
    if (!(response.headers.get('content-type') || '').includes('application/json')) {
      throw new Error('Online rooms are unavailable here.');
    }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not reach the table.');
    return result;
  }

  function route(code) {
    const url = new URL(location.href);
    if (code) url.searchParams.set('room', code);
    else url.searchParams.delete('room');
    history.replaceState(null, '', url);
  }

  function disconnect() {
    epoch++;
    clearTimeout(pollTimer);
    if (session && current?.phase === 'waiting') request('leave', {}, session).catch(() => {});
    if (session) route('');
    try { sessionStorage.removeItem(storageKey); } catch {}
    session = undefined;
    current = undefined;
    shownRound = 0;
    shownReveal = 0;
    sequence = 0;
    animating = false;
    sending = false;
  }

  function waiting(state) {
    setView('lobby');
    showLobbyTitle();
    el('lobby-menu').hidden = true;
    el('lobby-room').hidden = false;
    const players = state.players.length + ' of ' + capacity + ' players';
    el('room-summary').textContent = (state.kind === 'quick' ? 'Quick match' : 'Room ' + state.code) + ' · ' + players;
    el('room-players').replaceChildren(...state.players.map(name => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    }));
    el('copy-invite').hidden = state.kind !== 'private';
    el('start-room').hidden = !state.host;
    const waitingForOpponent = capacity === 2 && state.players.length < 2;
    el('start-room').disabled = waitingForOpponent;
    el('start-room').textContent = waitingForOpponent ? 'Waiting for opponent' : state.players.length < capacity ? 'Start with CPUs' : 'Start table';
  }

  function consume(state) {
    if (mode !== 'online') return;
    const match = state.match ?? 1;
    const activeMatch = current?.match ?? 1;
    if (current && match < activeMatch) return;
    if (match > activeMatch) {
      current = undefined;
      shownRound = 0;
      shownReveal = 0;
      animating = false;
      replayVersion++;
    }
    if (current && (state.round || 0) < (current.round || 0)) return;
    if (current && state.round === current.round && current.phase !== 'playing' && state.phase === 'playing') return;
    current = state;
    if (state.phase === 'waiting') {
      waiting(state);
      return;
    }
    if (animating) return;
    if (state.phase === 'playing') {
      if (shownRound !== state.round) {
        shownRound = state.round;
        sequence = state.sequence;
        loadOnlineRound({ ...state, deadline: Date.now() + Math.max(0, state.deadline - state.now) });
      } else if (state.submitted && phase === 'play') {
        waitOnline();
      }
    } else if (state.reveal && shownReveal !== state.round) {
      shownReveal = state.round;
      animating = true;
      revealOnlineRound(state, () => {
        animating = false;
        if (current?.round !== state.round) consume(current);
        else updateRematch(current);
      });
    } else if (state.phase === 'finished') {
      updateRematch(state);
    }
  }

  function poll(generation) {
    pollTimer = setTimeout(async () => {
      if (!session || epoch !== generation) return;
      try {
        const state = await request('state');
        if (epoch !== generation) return;
        consume(state);
      } catch (err) {
        if (epoch !== generation) return;
        say(err.message);
      }
      poll(generation);
    }, 750);
  }

  function attach(token, state) {
    capacity = state.capacity ?? 4;
    session = { token, code: state.code };
    try { sessionStorage.setItem(storageKey, JSON.stringify(session)); } catch {}
    route(state.code);
    consume(state);
    poll(epoch);
  }

  async function join(action) {
    if (sending || session) return;
    const generation = epoch;
    sending = true;
    say(action === 'quick' ? 'Finding a table…' : 'Opening the table…');
    try {
      const joined = await request(action, { name: el('online-name').value, code: el('room-code').value.trim(), capacity }, null);
      if (generation !== epoch) return;
      say('');
      attach(joined.token, joined.state);
    } catch (err) {
      if (generation === epoch) say(err.message);
    } finally {
      if (generation === epoch) sending = false;
    }
  }

  async function open(tableCapacity) {
    capacity = tableCapacity;
    showLobbyTitle();
    el('lobby-menu').hidden = false;
    el('lobby-room').hidden = true;
    say('');
    const code = new URL(location.href).searchParams.get('room');
    el('room-code').value = code || '';
    const prior = saved();
    if (prior && code && prior.code === code) {
      const generation = epoch;
      sending = true;
      try {
        const state = await request('state', {}, prior);
        if (generation === epoch) attach(prior.token, state);
      } catch {
        if (generation === epoch) say('Enter your name to join this room.');
      } finally {
        if (generation === epoch) sending = false;
      }
    }
  }

  function saveDraft() {
    if (!session || current?.phase !== 'playing' || sending) return;
    request('draft', { round, match: current.match ?? 1, sequence: ++sequence, tiles: [...draft] }).catch(() => {});
  }

  async function submit(tiles) {
    if (!session || sending || current?.phase !== 'playing') return;
    const generation = epoch;
    sending = true;
    el('submit').disabled = true;
    el('pass').disabled = true;
    el('remove-tiles').disabled = true;
    try {
      const state = await request('submit', { round, match: current.match ?? 1, tiles });
      if (generation === epoch) consume(state);
    } catch (err) {
      if (generation === epoch) message(err.message, true);
    } finally {
      if (generation === epoch) {
        sending = false;
        el('submit').disabled = false;
        el('pass').disabled = false;
        el('remove-tiles').disabled = !draft.size;
      }
    }
  }

  function updateRematch(state) {
    if (el('victory').hidden || !state?.rematch) return;
    const { ready, votes, needed } = state.rematch;
    el('rematch').disabled = ready || sending;
    el('rematch-status').textContent = votes ? votes + ' of ' + needed + ' players ready for a rematch' : '';
  }

  async function rematch() {
    if (!session || sending || current?.phase !== 'finished' || current.rematch?.ready) return;
    const generation = epoch;
    sending = true;
    el('rematch').disabled = true;
    try {
      const state = await request('rematch', { match: current.match ?? 1 });
      if (generation === epoch) consume(state);
    } catch (err) {
      if (generation === epoch) el('rematch-status').textContent = err.message;
    } finally {
      if (generation === epoch) {
        sending = false;
        el('rematch').disabled = Boolean(current?.rematch?.ready);
      }
    }
  }

  function leave() {
    disconnect();
    enterOnline(capacity);
  }

  el('create-room').onclick = () => join('create');
  el('join-room').onclick = () => join('join');
  el('quick-match').onclick = () => join('quick');
  el('leave-room').onclick = leave;
  el('start-room').onclick = async () => {
    if (!session || sending) return;
    const generation = epoch;
    sending = true;
    try {
      const state = await request('start');
      if (generation === epoch) consume(state);
    } catch (err) {
      if (generation === epoch) say(err.message);
    } finally {
      if (generation === epoch) sending = false;
    }
  };
  el('copy-invite').onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      say('Invite link copied.');
    } catch {
      say('Share this page’s address or the room code.');
    }
  };

  return {
    open, disconnect, saveDraft, submit, rematch, wait: waitOnline,
    hasInvite: () => new URL(location.href).searchParams.has('room'),
    get current() { return current; }
  };
})();
