// LAST LIGHT CAFÉ — find every change before sunset drains the sky.
// One loop: two near-identical café panels, click either one, every find
// rings in coral on BOTH pictures while the sun-track timer drains.

import { DIFFS, ROUNDS, quadrantOf } from './diffs.js';
import { renderScene } from './scene.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const state = {
  round: 0,
  found: new Set(),
  timeLeft: ROUNDS[0].seconds,
  score: 0,
  streak: 0,
  bestStreak: 0,
  clicks: 0,
  hits: 0,
  hints: 0,
  playing: false,
  hintUntil: 0,
  hintQuad: null,
  lastTick: 0,
  audio: null,
};

function changesFor(roundIndex) {
  const changes = {};
  for (const id of ROUNDS[roundIndex].ids) changes[id] = true;
  return changes;
}

function sunFraction() {
  return Math.max(0, Math.min(1, state.timeLeft / ROUNDS[state.round].seconds));
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function markers() {
  let out = '';
  for (const id of state.found) {
    const d = DIFFS[id];
    out += `<g class="marker">
      <circle cx="${d.x}" cy="${d.y}" r="${Math.min(d.r, 34)}" fill="none" stroke="#ff5d47" stroke-width="4.5"/>
      <circle cx="${d.x}" cy="${d.y}" r="${Math.min(d.r, 34) + 6}" fill="none" stroke="#fff3e0" stroke-width="2" opacity="0.9"/>
      <path d="M ${d.x} ${d.y - Math.min(d.r, 34) - 14} l 3 7 7 1 -5 5 1.2 7 -6.2 -3.4 -6.2 3.4 1.2 -7 -5 -5 7 -1 Z" fill="#ffd97a" stroke="#c98a2d" stroke-width="1.2"/>
    </g>`;
  }
  if (state.hintQuad && performance.now() < state.hintUntil) {
    const q = state.hintQuad;
    out += `<rect x="${q.x + 6}" y="${q.y + 6}" width="248" height="198" rx="14" fill="#7bf1d3" opacity="0.14"/>
      <rect x="${q.x + 6}" y="${q.y + 6}" width="248" height="198" rx="14" fill="none" stroke="#7bf1d3" stroke-width="4" stroke-dasharray="12 8"/>`;
  }
  return `<svg class="overlay" viewBox="0 0 520 420" preserveAspectRatio="xMidYMid meet">${out}</svg>`;
}

function renderPanels() {
  const sunT = sunFraction();
  $('panel-before').innerHTML = renderScene({}, sunT, 'before') + markers();
  $('panel-after').innerHTML = renderScene(changesFor(state.round), sunT, 'after') + markers();
}

function renderHud() {
  const total = ROUNDS[state.round].ids.length;
  const left = total - state.found.size;
  $('round-label').textContent = `ROUND ${state.round + 1} / 3 · ${ROUNDS[state.round].name.toUpperCase()}`;
  $('left-label').textContent = `${left} LEFT`;
  $('found-label').textContent = `${state.found.size} FOUND`;
  $('time-label').textContent = fmtTime(state.timeLeft);
  $('score-label').textContent = String(state.score);
  $('streak-label').textContent = state.streak > 1 ? `STREAK ×${state.streak}` : 'STREAK —';
  $('sun-fill').style.width = `${sunFraction() * 100}%`;
  $('sun-dot').style.left = `calc(${(1 - sunFraction()) * 100}% - 11px)`;
  $('pips').innerHTML = ROUNDS[state.round].ids
    .map((id) => `<span class="pip${state.found.has(id) ? ' pip-found' : ''}"></span>`)
    .join('');
  document.body.style.setProperty('--dusk', String(1 - sunFraction()));
}

function render() {
  renderPanels();
  renderHud();
}

function toast(text, kind, sticky) {
  const el = $('toast');
  el.textContent = text;
  el.className = `toast show ${kind || ''}`;
  clearTimeout(toast.timer);
  if (!sticky) toast.timer = setTimeout(() => { el.className = 'toast'; }, 1900);
}

function blip(freq, dur, type) {
  try {
    state.audio = state.audio || new (window.AudioContext || window.webkitAudioContext)();
    const ctx = state.audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (err) { /* sound is a garnish, never a gate */ }
}

function startRound(index) {
  state.round = index;
  state.found = new Set();
  state.timeLeft = ROUNDS[index].seconds;
  state.streak = 0;
  state.hintQuad = null;
  state.playing = true;
  $('overlay').classList.add('hidden');
  toast(`Round ${index + 1}: ${ROUNDS[index].ids.length} changes before sunset`, 'good');
  render();
}

function showOverlay(html) {
  $('overlay-card').innerHTML = html;
  $('overlay').classList.remove('hidden');
}

function roundComplete() {
  state.playing = false;
  const bonus = Math.ceil(state.timeLeft) * 10;
  state.score += bonus;
  blip(784, 0.35, 'triangle');
  if (state.round < 2) {
    showOverlay(`<h2>Sunset held off!</h2>
      <p>Every change found with ${fmtTime(state.timeLeft)} of light to spare.</p>
      <p class="big-score">+${bonus} time bonus · Score ${state.score}</p>
      <button id="next-btn" class="primary">Round ${state.round + 2}: ${ROUNDS[state.round + 1].ids.length} changes, ${ROUNDS[state.round + 1].seconds}s</button>`);
    $('next-btn').addEventListener('click', () => startRound(state.round + 1));
  } else {
    const accuracy = state.clicks ? Math.round((state.hits / state.clicks) * 100) : 100;
    showOverlay(`<h2>Last light saved!</h2>
      <p>Pip keeps the café open past sunset. All 29 changes found.</p>
      <p class="big-score">Score ${state.score}</p>
      <p>Accuracy ${accuracy}% · Best streak ×${state.bestStreak} · Hints used ${state.hints}</p>
      <button id="again-btn" class="primary">Play again at golden hour</button>`);
    $('again-btn').addEventListener('click', () => { resetRun(); startRound(0); });
  }
  renderHud();
}

function timeUp() {
  state.playing = false;
  state.timeLeft = 0;
  blip(196, 0.5, 'sawtooth');
  const left = ROUNDS[state.round].ids.length - state.found.size;
  showOverlay(`<h2>The sun has set…</h2>
    <p>${left} change${left === 1 ? '' : 's'} slipped into the dusk on round ${state.round + 1}.</p>
    <p class="big-score">Score ${state.score}</p>
    <button id="retry-btn" class="primary">Retry round ${state.round + 1}</button>`);
  $('retry-btn').addEventListener('click', () => startRound(state.round));
  render();
}

function resetRun() {
  state.score = 0;
  state.clicks = 0;
  state.hits = 0;
  state.hints = 0;
  state.bestStreak = 0;
}

function onPanelClick(event) {
  if (!state.playing) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 520;
  const y = ((event.clientY - rect.top) / rect.height) * 420;
  state.clicks += 1;
  let best = null;
  let bestDist = Infinity;
  for (const id of ROUNDS[state.round].ids) {
    if (state.found.has(id)) continue;
    const d = DIFFS[id];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = id; bestDist = dist; }
  }
  if (best) {
    state.found.add(best);
    state.hits += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    blip(520 + state.streak * 60, 0.18, 'triangle');
    toast(`Found: ${DIFFS[best].label}  +${gained}`, 'good');
    render();
    if (state.found.size === ROUNDS[state.round].ids.length) roundComplete();
  } else {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 3);
    blip(160, 0.2, 'square');
    toast('Nothing changed there — −3s of sunlight', 'bad');
    document.querySelector('.panels').classList.remove('shake');
    void document.querySelector('.panels').offsetWidth;
    document.querySelector('.panels').classList.add('shake');
    render();
    if (state.timeLeft <= 0) timeUp();
  }
}

function useHint() {
  if (!state.playing) return;
  const remaining = ROUNDS[state.round].ids.filter((id) => !state.found.has(id));
  if (!remaining.length) return;
  const target = DIFFS[remaining[0]];
  state.hintQuad = quadrantOf(target);
  state.hintUntil = performance.now() + 1600;
  state.hints += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  blip(880, 0.15, 'sine');
  toast(`Pip points ${state.hintQuad.level}-${state.hintQuad.side} — hint −5s`, 'hint');
  render();
  setTimeout(render, 1650);
  if (state.timeLeft <= 0) timeUp();
}

function tick(now) {
  if (state.playing && state.lastTick) {
    state.timeLeft -= (now - state.lastTick) / 1000;
    if (state.timeLeft <= 0) {
      state.lastTick = now;
      timeUp();
    } else {
      renderHud();
      if (Math.floor(now / 500) !== Math.floor(state.lastTick / 500)) renderPanels();
    }
  }
  state.lastTick = now;
  requestAnimationFrame(tick);
}

// Deterministic screenshot states (?shot=cover|start|hint|win): the same
// mid-game moments every render, so the cover always shows the loop —
// markers found, several still unfound, counter and sun-track visible.
function applyShot(name) {
  resetRun();
  if (name === 'cover') {
    state.round = 2;
    state.found = new Set(['sign', 'lamp', 'cat', 'croissant']);
    state.timeLeft = 38;
    state.score = 2450;
    state.streak = 4;
    state.bestStreak = 4;
    state.playing = true;
    toast('Found: a croissant vanished from the plate  +175', 'good', true);
  } else if (name === 'hint') {
    state.round = 1;
    state.found = new Set(['birds', 'clock', 'jar']);
    state.timeLeft = 52;
    state.score = 1180;
    state.streak = 3;
    state.playing = true;
    state.hintQuad = quadrantOf(DIFFS.sign);
    state.hintUntil = performance.now() + 60000;
    toast('Pip points top-right — hint −5s', 'hint', true);
  } else if (name === 'win') {
    state.round = 2;
    state.found = new Set(ROUNDS[2].ids);
    state.timeLeft = 21;
    state.score = 3210;
    state.streak = 6;
    state.bestStreak = 8;
    state.clicks = 34;
    state.hits = 29;
    state.hints = 1;
    state.playing = false;
    render();
    showOverlay(`<h2>Last light saved!</h2>
      <p>Pip keeps the café open past sunset. All 29 changes found.</p>
      <p class="big-score">Score 3210</p>
      <p>Accuracy 85% · Best streak ×8 · Hints used 1</p>
      <button class="primary">Play again at golden hour</button>`);
    return;
  } else {
    state.round = 0;
    state.found = new Set();
    state.timeLeft = ROUNDS[0].seconds;
    state.score = 0;
    state.streak = 0;
    state.playing = true;
    toast('Round 1: 7 changes before sunset', 'good', true);
  }
  $('overlay').classList.add('hidden');
  render();
}

function boot() {
  $('panel-before').addEventListener('click', onPanelClick);
  $('panel-after').addEventListener('click', onPanelClick);
  $('hint-btn').addEventListener('click', useHint);
  $('restart-btn').addEventListener('click', () => { resetRun(); startRound(0); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'h' || event.key === 'H') useHint();
    if (event.key === 'r' || event.key === 'R') { resetRun(); startRound(0); }
    if (event.key === 'Enter' && !state.playing) { resetRun(); startRound(0); }
  });
  const shot = params.get('shot');
  if (shot) {
    applyShot(shot);
  } else {
    render();
    showOverlay(`<h2>LAST LIGHT CAFÉ</h2>
      <p>Find every change before sunset drains the sky.</p>
      <p>Two café pictures, a handful of sneaky differences, one sinking sun.
      Click either panel. Wrong clicks cost 3s, Pip's hint costs 5s.</p>
      <p>3 rounds · 7, 10, then 12 changes · 90s, 75s, 60s</p>
      <button id="play-btn" class="primary">Start at golden hour</button>`);
    $('play-btn').addEventListener('click', () => startRound(0));
  }
  requestAnimationFrame(tick);
}

boot();
