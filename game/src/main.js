// main.js — game flow for Night Shift Museum: room progression, click
// checking, streak scoring, hint/wrong penalties, keyboard, win/retry
// overlays, and deterministic staging via URL params for screenshots
// (e.g. ?scene=3&found=7&time=37&streak=3&score=4250&artifacts=2&toast=200).
// Any staging param freezes the countdown unless &play=1 is also given.

import { renderPanel, clickToScene, diffAt } from './engine.js';
import { updateHud, shakePanel } from './hud.js';
import { buildDinoHall, buildOceanRoom } from './scenes-dino-ocean.js';
import { buildEgyptHall, buildGemVault } from './scenes-egypt-gems.js';
import { buildRainforestDome, buildRooftopCafe } from './scenes-jungle-cafe.js';

const BUILDERS = [
  buildDinoHall, buildOceanRoom, buildEgyptHall,
  buildGemVault, buildRainforestDome, buildRooftopCafe,
];
const params = new URLSearchParams(location.search);
const staged = ['scene', 'found', 'time', 'streak', 'hint', 'wrong', 'score', 'artifacts', 'toast']
  .some(k => params.has(k));
const frozen = staged && params.get('play') !== '1';

const state = {
  room: 0, scene: null, found: new Set(),
  score: 0, artifacts: 0, streak: 1, bestStreak: 1,
  timeLeft: 0, lastFindAt: -Infinity, clicks: 0, correct: 0,
  hintIdx: null, wrong: null, toast: null, over: false,
  roomStartScore: 0, roomStartArtifacts: 0,
};
let hintTimer = null, wrongTimer = null, toastTimer = null;

const panelLeft = document.getElementById('panel-left');
const panelRight = document.getElementById('panel-right');
const overlay = document.getElementById('overlay');

function render() {
  const view = {
    found: state.found, hintIdx: state.hintIdx,
    wrong: state.wrong, toast: state.toast,
  };
  renderPanel(panelLeft, state.scene, 'before', view);
  renderPanel(panelRight, state.scene, 'after', view);
  updateHud({
    roomName: state.scene.name, roomIndex: state.room, roomTotal: BUILDERS.length,
    found: state.found.size, total: state.scene.diffs.length,
    timeLeft: state.timeLeft, timeTotal: state.scene.time,
    streak: state.streak, score: state.score, artifacts: state.artifacts,
  });
}

function loadRoom(index, staging) {
  state.room = index;
  state.scene = BUILDERS[index]();
  state.found = new Set();
  state.streak = 1;
  state.timeLeft = state.scene.time;
  state.hintIdx = null; state.wrong = null; state.toast = null;
  state.over = false;
  state.roomStartScore = state.score;
  state.roomStartArtifacts = state.artifacts;
  overlay.hidden = true;
  overlay.removeAttribute('style');

  if (staging) {
    const foundN = Math.min(state.scene.diffs.length,
      parseInt(params.get('found') || '0', 10) || 0);
    for (let i = 0; i < foundN; i++) state.found.add(i);
    if (params.has('time')) state.timeLeft = parseFloat(params.get('time'));
    if (params.has('streak')) {
      state.streak = Math.max(1, Math.min(5, parseInt(params.get('streak'), 10) || 1));
      state.bestStreak = Math.max(state.bestStreak, state.streak);
    }
    if (params.has('score')) state.score = parseInt(params.get('score'), 10) || 0;
    if (params.has('artifacts')) {
      state.artifacts = parseInt(params.get('artifacts'), 10) || 0;
    } else {
      // previous rooms assumed recovered + this room's artifact if found
      const art = state.scene.diffs.find(d => d.artifact);
      state.artifacts = index + (art && state.found.has(art.idx) ? 1 : 0);
    }
    state.roomStartScore = state.score;
    state.roomStartArtifacts = state.artifacts;
    if (params.get('hint') === '1') {
      const next = state.scene.diffs.find(d => !state.found.has(d.idx));
      state.hintIdx = next ? next.idx : null;
    }
    if (params.get('wrong') === '1') {
      state.wrong = {
        side: params.get('wrongside') || 'after',
        x: parseFloat(params.get('wrongx') || '168'),
        y: parseFloat(params.get('wrongy') || '516'),
      };
    }
    if (params.has('toast') && foundN > 0) {
      state.toast = {
        idx: foundN - 1, side: params.get('toastside') || 'after',
        text: `+${params.get('toast')}`,
      };
    }
    if (params.get('onboard') === '1') showOnboardTip();
  }
  render();
}

function showOnboardTip() {
  overlay.hidden = false;
  overlay.style.background = 'transparent';
  overlay.style.alignItems = 'flex-end';
  overlay.style.pointerEvents = 'none';
  overlay.innerHTML = `<div class="card" style="padding:9px 24px;margin-bottom:14px;max-width:820px">
    <p class="big" style="font-size:21px">The thief changed ${state.scene.diffs.length} things here — click each change, in either panel, before opening time!</p></div>`;
}

function showCard(html) {
  overlay.hidden = false;
  overlay.removeAttribute('style');
  overlay.innerHTML = `<div class="card">${html}</div>`;
  const btn = overlay.querySelector('button');
  if (btn) btn.focus();
}

function roomCleared() {
  state.over = true;
  const bonus = Math.round(state.timeLeft) * 10;
  state.score += bonus;
  render();
  if (state.room === BUILDERS.length - 1) {
    const acc = state.clicks ? Math.round(state.correct / state.clicks * 100) : 100;
    showCard(`<h1>🏆 MUSEUM SAVED!</h1>
      <p class="big">Final score ${state.score.toLocaleString('en-US')}</p>
      <p>Accuracy ${acc}% · Best streak ×${state.bestStreak} · Artifacts ★ ${state.artifacts}/6</p>
      <p>Every room restored before opening. The night shift wins.</p>
      <button id="ov-btn" type="button">Play again</button>`);
    document.getElementById('ov-btn').onclick = () => {
      state.score = 0; state.artifacts = 0; state.clicks = 0;
      state.correct = 0; state.bestStreak = 1;
      loadRoom(0, false);
    };
  } else {
    showCard(`<h1>ROOM CLEAR!</h1>
      <p class="big">${state.scene.name} restored · time bonus +${bonus}</p>
      <p>Score ${state.score.toLocaleString('en-US')} · Artifacts ★ ${state.artifacts}/6</p>
      <button id="ov-btn" type="button">Next room →</button>`);
    document.getElementById('ov-btn').onclick = () => loadRoom(state.room + 1, false);
  }
}

function timeOut() {
  state.over = true;
  state.timeLeft = 0;
  render();
  showCard(`<h1>⏰ OPENING TIME!</h1>
    <p class="big">${state.scene.diffs.length - state.found.size} changes still hidden in ${state.scene.name}.</p>
    <p>The visitors are at the door — run the room again, guard.</p>
    <button id="ov-btn" type="button">Retry room</button>`);
  document.getElementById('ov-btn').onclick = restartRoom;
}

function restartRoom() {
  state.score = state.roomStartScore;
  state.artifacts = state.roomStartArtifacts;
  loadRoom(state.room, false);
}

function onFind(diff, side) {
  const now = performance.now();
  state.streak = (now - state.lastFindAt <= 4000)
    ? Math.min(5, state.streak + 1) : 1;
  state.lastFindAt = now;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const points = 50 * (state.streak + 1); // ×1→100 … ×3→200 … ×5→300
  state.score += points;
  state.found.add(diff.idx);
  if (diff.artifact) state.artifacts += 1;
  if (state.hintIdx === diff.idx) state.hintIdx = null;
  state.toast = { idx: diff.idx, side, text: `+${points}` };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { state.toast = null; render(); }, 1150);
  render();
  if (state.found.size === state.scene.diffs.length) {
    setTimeout(roomCleared, 650);
  }
}

function onWrong(x, y, side) {
  state.streak = 1;
  state.timeLeft = Math.max(0, state.timeLeft - 3);
  state.wrong = { x, y, side };
  shakePanel(side);
  clearTimeout(wrongTimer);
  wrongTimer = setTimeout(() => { state.wrong = null; render(); }, 950);
  render();
  if (state.timeLeft <= 0 && !frozen) timeOut();
}

// Core click logic in scene coordinates (also used by headless tests).
function clickScene(side, x, y) {
  if (state.over) return 'over';
  // an unfound difference always wins, even inside a found marker's radius
  const diff = diffAt(state.scene, state.found, x, y);
  if (!diff) {
    // clicking an already-found marker is never punished
    for (const idx of state.found) {
      const d = state.scene.diffs[idx];
      if (Math.hypot(d.x - x, d.y - y) <= d.r) return 'already';
    }
  }
  state.clicks += 1;
  if (diff) {
    state.correct += 1;
    onFind(diff, side);
    return 'found';
  }
  onWrong(x, y, side);
  return 'wrong';
}

function useHint() {
  if (state.over || state.hintIdx != null) return;
  const next = state.scene.diffs.find(d => !state.found.has(d.idx));
  if (!next) return;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.hintIdx = next.idx;
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { state.hintIdx = null; render(); }, 1200);
  render();
  if (state.timeLeft <= 0 && !frozen) timeOut();
}

panelLeft.addEventListener('click', e => {
  const p = clickToScene(panelLeft, e);
  clickScene('before', p.x, p.y);
});
panelRight.addEventListener('click', e => {
  const p = clickToScene(panelRight, e);
  clickScene('after', p.x, p.y);
});
document.getElementById('btn-hint').addEventListener('click', useHint);
document.getElementById('btn-restart').addEventListener('click', restartRoom);
document.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'r') restartRoom();
  else if (key === 'enter' && !overlay.hidden) {
    const btn = overlay.querySelector('button');
    if (btn) btn.click();
  }
});

// countdown (frozen while staging screenshots)
setInterval(() => {
  if (frozen || state.over || !overlay.hidden) return;
  state.timeLeft -= 0.1;
  if (state.timeLeft <= 0) { timeOut(); return; }
  render();
}, 100);

// test hook for headless verification
window.__museum = {
  clickScene, useHint, restartRoom,
  snapshot: () => ({
    room: state.room, roomName: state.scene.name,
    found: state.found.size, total: state.scene.diffs.length,
    score: state.score, artifacts: state.artifacts, streak: state.streak,
    timeLeft: Math.round(state.timeLeft * 10) / 10, over: state.over,
    props: state.scene.props.length,
    diffs: state.scene.diffs.map(d => ({ t: d.t, x: Math.round(d.x), y: Math.round(d.y) })),
  }),
};

const startRoom = Math.max(0, Math.min(BUILDERS.length - 1,
  (parseInt(params.get('scene') || '1', 10) || 1) - 1));
loadRoom(startRoom, staged);
