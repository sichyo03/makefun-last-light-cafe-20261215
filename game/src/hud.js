// hud.js — the slim top strip: room name, found counter, timer bar + clock,
// streak multiplier, score and golden-artifact tally. Pure presentation;
// main.js owns the numbers and calls updateHud() whenever they change.

const el = id => document.getElementById(id);

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// state: {roomName, roomIndex, roomTotal, found, total, timeLeft, timeTotal,
//         streak, score, artifacts}
export function updateHud(state) {
  el('hud-room-name').textContent = state.roomName;
  el('hud-room-sub').textContent =
    `ROOM ${state.roomIndex + 1} / ${state.roomTotal} · NIGHT SHIFT`;
  const left = state.total - state.found;
  el('hud-counter').textContent =
    `${state.found} / ${state.total} FOUND · ${left} LEFT`;

  const clock = el('hud-clock');
  clock.textContent = formatClock(state.timeLeft);
  const danger = state.timeLeft < 15;
  clock.classList.toggle('danger', danger);
  const bar = el('timer-bar');
  bar.style.width = `${Math.max(0, Math.min(100, state.timeLeft / state.timeTotal * 100))}%`;
  bar.classList.toggle('danger', danger);

  const streak = el('hud-streak');
  streak.textContent = `STREAK ×${state.streak}`;
  streak.classList.toggle('hot', state.streak >= 3);

  el('hud-score').textContent = state.score.toLocaleString('en-US');
  el('hud-artifacts').textContent = `★ ${state.artifacts}/${state.roomTotal} ARTIFACTS`;
}

export function shakePanel(side) {
  const panel = el(side === 'after' ? 'panel-right' : 'panel-left');
  panel.classList.remove('shake');
  // restart the CSS animation even on rapid wrong clicks
  void panel.offsetWidth;
  panel.classList.add('shake');
}
