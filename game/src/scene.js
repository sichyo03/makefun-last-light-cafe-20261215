// LAST LIGHT CAFÉ — one parametric SVG café, rendered twice.
// renderScene(changes, sunT, uid) draws the same sunset café every time;
// `changes` is the set of difference ids the AFTER panel applies, and
// `sunT` (1 = full sun, 0 = sunset) lowers the sun and drains the sky
// in BOTH panels, so the timer is visible inside the pictures.

const INK = '#3a2438';

function cloud(cx, cy, s, fill) {
  return `<g fill="${fill}" opacity="0.92">
    <ellipse cx="${cx}" cy="${cy}" rx="${34 * s}" ry="${13 * s}"/>
    <ellipse cx="${cx - 20 * s}" cy="${cy + 4 * s}" rx="${22 * s}" ry="${10 * s}"/>
    <ellipse cx="${cx + 22 * s}" cy="${cy + 4 * s}" rx="${24 * s}" ry="${11 * s}"/>
  </g>`;
}

function bird(x, y, s) {
  return `<path d="M ${x - 9 * s} ${y} Q ${x - 3 * s} ${y - 6 * s} ${x} ${y} Q ${x + 3 * s} ${y - 6 * s} ${x + 9 * s} ${y}"
    fill="none" stroke="${INK}" stroke-width="${2.2 * s}" stroke-linecap="round"/>`;
}

function stringLights(c) {
  let bulbs = '';
  for (let i = 0; i < 11; i++) {
    const x = 36 + i * 45;
    const y = 104 + Math.sin((i / 10) * Math.PI) * 16;
    const out = c.bulb && i === 4;
    bulbs += `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="1.6"/>`;
    bulbs += out
      ? `<circle cx="${x}" cy="${y + 5}" r="5.5" fill="#8d7d8a" stroke="${INK}" stroke-width="1.4"/>`
      : `<circle cx="${x}" cy="${y + 5}" r="9" fill="#ffd97a" opacity="0.35"/><circle cx="${x}" cy="${y + 5}" r="5.5" fill="#ffe9a8" stroke="#c98a2d" stroke-width="1.4"/>`;
  }
  return `<path d="M 20 96 Q 260 140 500 96" fill="none" stroke="${INK}" stroke-width="2"/>${bulbs}`;
}

function awning(c) {
  let stripes = '';
  for (let i = 0; i < 12; i++) {
    const x = 28 + i * 39;
    let fill = i % 2 ? '#fff3e0' : '#e4572e';
    if (c.awning && i === 3) fill = '#2a9d8f';
    stripes += `<path d="M ${x} 150 L ${x + 39} 150 L ${x + 44} 182 Q ${x + 24} 192 ${x + 5} 182 Z" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  }
  return stripes;
}

function windowUnit(c) {
  const jarFill = c.jar ? '#7b5ea7' : '#e9c46a';
  const curtainBottom = c.curtain ? 272 : 322;
  const lampFill = c.lamp ? '#6b5a6e' : '#ffd97a';
  const lampGlow = c.lamp ? '' : '<circle cx="162" cy="238" r="26" fill="#ffd97a" opacity="0.3"/>';
  return `
  <rect x="40" y="202" width="162" height="134" rx="14" fill="#5b3a5e" stroke="${INK}" stroke-width="3"/>
  <rect x="50" y="212" width="142" height="114" rx="9" fill="#ffdfae"/>
  <rect x="50" y="212" width="142" height="114" rx="9" fill="#f4a261" opacity="0.35"/>
  <path d="M 50 212 L 84 212 L 78 ${curtainBottom} Q 62 ${curtainBottom - 12} 50 ${curtainBottom - 4} Z" fill="#c44569" stroke="${INK}" stroke-width="1.8"/>
  <path d="M 192 212 L 158 212 L 164 322 Q 180 310 192 318 Z" fill="#c44569" stroke="${INK}" stroke-width="1.8"/>
  <rect x="118" y="272" width="52" height="40" rx="4" fill="#fff8ec" stroke="${INK}" stroke-width="2"/>
  <circle cx="156" cy="286" r="8" fill="#f4a261"/>
  <path d="M 122 308 L 138 292 L 148 302 L 158 294 L 166 308 Z" fill="#7b5ea7"/>
  <line x1="62" y1="262" x2="196" y2="262" stroke="#8a5a44" stroke-width="5"/>
  <rect x="80" y="238" width="24" height="24" rx="5" fill="${jarFill}" stroke="${INK}" stroke-width="1.8"/>
  <rect x="84" y="232" width="16" height="7" rx="2" fill="#8a5a44" stroke="${INK}" stroke-width="1.4"/>
  <rect x="112" y="242" width="20" height="20" rx="5" fill="#2a9d8f" stroke="${INK}" stroke-width="1.8"/>
  <rect x="116" y="236" width="12" height="7" rx="2" fill="#8a5a44" stroke="${INK}" stroke-width="1.4"/>
  <line x1="162" y1="212" x2="162" y2="228" stroke="${INK}" stroke-width="2"/>
  ${lampGlow}
  <path d="M 146 244 L 162 226 L 178 244 Z" fill="#264653" stroke="${INK}" stroke-width="1.8"/>
  <circle cx="162" cy="248" r="7" fill="${lampFill}" stroke="${INK}" stroke-width="1.6"/>
  <rect x="34" y="332" width="174" height="14" rx="5" fill="#8a5a44" stroke="${INK}" stroke-width="2"/>
  <circle cx="66" cy="330" r="7" fill="#e4572e"/><circle cx="96" cy="328" r="7" fill="#f2cc8f"/>
  <circle cx="150" cy="330" r="7" fill="#c44569"/><circle cx="178" cy="328" r="7" fill="#e4572e"/>`;
}

function cat(c) {
  const patch = c.cat ? '<ellipse cx="184" cy="320" rx="13" ry="9" fill="#fff3e0"/>' : '';
  return `<g stroke="${INK}" stroke-width="2">
    <path d="M 160 332 Q 144 304 168 310 Q 160 326 172 332 Z" fill="#d97b3f"/>
    <path d="M 152 318 q 6 2 10 -2 M 156 326 q 6 2 10 -2" fill="none" stroke="#a34d1e" stroke-width="2.4"/>
    <ellipse cx="184" cy="324" rx="24" ry="13" fill="#e08a4c"/>
    <path d="M 170 314 q 3 6 0 12 M 180 312 q 3 7 0 14" fill="none" stroke="#a34d1e" stroke-width="2.2"/>
    ${patch}
    <circle cx="204" cy="311" r="12" fill="#e08a4c"/>
    <path d="M 196 303 L 194 291 L 204 299 Z" fill="#e08a4c"/>
    <path d="M 208 301 L 212 290 L 216 301 Z" fill="#e08a4c"/>
    <circle cx="200" cy="310" r="1.9" fill="${INK}" stroke="none"/>
    <circle cx="209" cy="310" r="1.9" fill="${INK}" stroke="none"/>
    <path d="M 203 315 q 2 2 4 0" fill="none" stroke="${INK}" stroke-width="1.6"/>
  </g>`;
}

function pip(c) {
  const star = c.antenna
    ? ''
    : '<path d="M 305 180 l 3.4 7 7.6 1 -5.5 5.3 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.5 -5.3 7.6 -1 Z" fill="#ffd97a" stroke="#c98a2d" stroke-width="1.4"/>';
  const bow = c.bowtie ? '#2a9d8f' : '#e4572e';
  return `<g stroke="${INK}" stroke-width="2.2">
    <line x1="305" y1="212" x2="305" y2="196" stroke-width="3"/>
    ${star}
    <rect x="272" y="210" width="66" height="54" rx="16" fill="#f4f1de"/>
    <rect x="282" y="222" width="46" height="30" rx="12" fill="#264653"/>
    <circle cx="296" cy="236" r="5" fill="#7bf1d3" stroke="none"/>
    <circle cx="314" cy="236" r="5" fill="#7bf1d3" stroke="none"/>
    <path d="M 298 246 Q 305 251 312 246" fill="none" stroke="#7bf1d3" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="286" cy="246" r="4.5" fill="#f2a49a" stroke="none" opacity="0.8"/>
    <circle cx="324" cy="246" r="4.5" fill="#f2a49a" stroke="none" opacity="0.8"/>
    <rect x="282" y="264" width="46" height="34" rx="10" fill="#e9c46a"/>
    <path d="M 305 274 L 288 264 L 288 284 Z" fill="${bow}"/>
    <path d="M 305 274 L 322 264 L 322 284 Z" fill="${bow}"/>
    <circle cx="305" cy="274" r="5" fill="${bow}"/>
    <path d="M 282 276 Q 258 284 252 300" fill="none" stroke-width="7" stroke-linecap="round" stroke="#f4f1de"/>
    <path d="M 328 276 Q 352 268 358 252" fill="none" stroke-width="7" stroke-linecap="round" stroke="#f4f1de"/>
    <circle cx="359" cy="250" r="7" fill="#f4f1de"/>
  </g>`;
}

function counter() {
  return `<g stroke="${INK}" stroke-width="2.2">
    <rect x="226" y="298" width="158" height="66" rx="8" fill="#8a5a44"/>
    <rect x="218" y="290" width="174" height="14" rx="6" fill="#5b3a5e"/>
    <rect x="238" y="316" width="134" height="36" rx="6" fill="#a9714b"/>
    <line x1="282" y1="316" x2="282" y2="352" stroke-width="2"/>
    <line x1="328" y1="316" x2="328" y2="352" stroke-width="2"/>
    <rect x="238" y="258" width="34" height="32" rx="5" fill="#9aa5b1"/>
    <rect x="246" y="266" width="18" height="10" rx="3" fill="#264653"/>
    <circle cx="255" cy="284" r="3.5" fill="#e4572e" stroke="none"/>
    <path d="M 332 290 a 22 20 0 0 1 44 0 Z" fill="#bfe8ef" opacity="0.75"/>
    <ellipse cx="354" cy="290" rx="24" ry="4.5" fill="#f4f1de"/>
    <path d="M 342 284 q 6 -8 12 0 q 6 -8 12 0" fill="none" stroke="#c98a2d" stroke-width="4"/>
  </g>`;
}

function clock(c) {
  const hourAngle = c.clock ? 40 : -50;
  const minAngle = c.clock ? 170 : 80;
  const hand = (deg, len) => {
    const rad = (deg * Math.PI) / 180;
    return `<line x1="252" y1="220" x2="${252 + len * Math.sin(rad)}" y2="${220 - len * Math.cos(rad)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  };
  return `<circle cx="252" cy="220" r="21" fill="#fff8ec" stroke="${INK}" stroke-width="3"/>
    ${hand(hourAngle, 11)}${hand(minAngle, 16)}
    <circle cx="252" cy="220" r="3" fill="#e4572e"/>`;
}

function door(c) {
  const word = c.open ? 'CLOSED' : 'OPEN';
  const wordFill = c.open ? '#e4572e' : '#2a9d8f';
  return `<g stroke="${INK}" stroke-width="2.4">
    <rect x="398" y="204" width="72" height="160" rx="10" fill="#264653"/>
    <circle cx="434" cy="240" r="20" fill="#ffdfae"/>
    <circle cx="434" cy="240" r="20" fill="#f4a261" opacity="0.35"/>
    <line x1="434" y1="220" x2="434" y2="260" stroke-width="2"/>
    <line x1="414" y1="240" x2="454" y2="240" stroke-width="2"/>
    <rect x="404" y="304" width="60" height="26" rx="6" fill="#fff8ec"/>
    <text x="434" y="322" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="${wordFill}" stroke="none">${word}</text>
    <circle cx="460" cy="348" r="4.5" fill="#ffd97a"/>
  </g>`;
}

function tableSet(cx, cy, c, side) {
  const cupFill = side === 'left' && c.cup ? '#7b5ea7' : '#e4572e';
  const croissants = side === 'right' && c.croissant ? 1 : 2;
  let plate = '';
  if (side === 'right') {
    plate = '<ellipse cx="424" cy="350" rx="24" ry="6" fill="#fff8ec" stroke="' + INK + '" stroke-width="1.8"/>';
    for (let i = 0; i < croissants; i++) {
      plate += `<path d="M ${410 + i * 20} 346 q 7 -9 14 0 q -7 5 -14 0" fill="#e0a458" stroke="${INK}" stroke-width="1.6"/>`;
    }
  }
  return `<g stroke="${INK}" stroke-width="2">
    <path d="M ${cx - 46} ${cy + 34} L ${cx - 40} ${cy - 2} L ${cx - 26} ${cy - 2} L ${cx - 28} ${cy + 34}" fill="none" stroke-width="4"/>
    <path d="M ${cx + 46} ${cy + 34} L ${cx + 40} ${cy - 2} L ${cx + 26} ${cy - 2} L ${cx + 28} ${cy + 34}" fill="none" stroke-width="4"/>
    <ellipse cx="${cx}" cy="${cy}" rx="44" ry="10" fill="#fff8ec"/>
    <line x1="${cx}" y1="${cy + 8}" x2="${cx}" y2="${cy + 40}" stroke-width="5"/>
    <path d="M ${cx - 18} ${cy + 42} L ${cx + 18} ${cy + 42}" stroke-width="5" stroke-linecap="round"/>
    <path d="M ${cx - 12} ${cy - 16} h 20 v 10 a 6 6 0 0 1 -6 6 h -8 a 6 6 0 0 1 -6 -6 Z" fill="${cupFill}"/>
    <path d="M ${cx + 8} ${cy - 13} q 9 2 0 8" fill="none" stroke-width="2.4"/>
    <path d="M ${cx - 6} ${cy - 22} q 4 -6 0 -11 M ${cx + 2} ${cy - 22} q 4 -6 0 -11" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.85"/>
    ${plate}
  </g>`;
}

function parasol(c) {
  const flag = c.parasol ? '#2a9d8f' : '#e4572e';
  let wedges = '';
  for (let i = 0; i < 6; i++) {
    const x0 = 356 + i * 23;
    wedges += `<path d="M 424 252 L ${x0} 292 Q ${x0 + 12} 300 ${x0 + 23} 292 Z" fill="${i % 2 ? '#fff3e0' : '#c44569'}" stroke="${INK}" stroke-width="1.6"/>`;
  }
  return `<line x1="424" y1="252" x2="424" y2="392" stroke="${INK}" stroke-width="4"/>
    ${wedges}
    <path d="M 424 252 L 424 236 L 446 242 L 424 249 Z" fill="${flag}" stroke="${INK}" stroke-width="1.6"/>`;
}

function plant(x, c, changed) {
  const petals = changed && c.flower ? '' : `
    <circle cx="${x - 12}" cy="348" r="7" fill="#c44569"/><circle cx="${x + 4}" cy="342" r="7" fill="#e4572e"/>
    <circle cx="${x + 16}" cy="350" r="6" fill="#f2cc8f"/>`;
  return `<g stroke="${INK}" stroke-width="2">
    <path d="M ${x - 20} 378 L ${x + 20} 378 L ${x + 14} 408 L ${x - 14} 408 Z" fill="#b5654d"/>
    <path d="M ${x} 378 Q ${x - 22} 352 ${x - 26} 338 M ${x} 378 Q ${x} 348 ${x + 2} 334 M ${x} 378 Q ${x + 24} 354 ${x + 28} 342"
      fill="none" stroke="#2a7d4f" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="${x - 24}" cy="344" rx="10" ry="6" fill="#40916c" transform="rotate(-30 ${x - 24} 344)"/>
    <ellipse cx="${x + 24}" cy="348" rx="10" ry="6" fill="#40916c" transform="rotate(30 ${x + 24} 348)"/>
    ${petals}
  </g>`;
}

export function renderScene(changes, sunT, uid) {
  const c = changes || {};
  const sunY = 118 - 56 * sunT;
  const dusk = ((1 - sunT) * 0.16).toFixed(3);
  const signWord = c.sign ? 'LAST NIGHT CAFÉ' : 'LAST LIGHT CAFÉ';
  const rugDiamond = c.rug
    ? ''
    : '<path d="M 262 384 L 278 396 L 262 408 L 246 396 Z" fill="#e9c46a" stroke="' + INK + '" stroke-width="1.6"/>';
  return `<svg viewBox="0 0 520 420" role="img" aria-label="Sunset café scene" preserveAspectRatio="xMidYMid meet">
  <defs>
    <linearGradient id="sky-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8e6cc8"/><stop offset="0.4" stop-color="#ef7d9b"/>
      <stop offset="0.75" stop-color="#fb9a5c"/><stop offset="1" stop-color="#ffd166"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="520" height="420" fill="url(#sky-${uid})"/>
  <circle cx="432" cy="${sunY}" r="46" fill="#ffd97a" opacity="0.35"/>
  <circle cx="432" cy="${sunY}" r="32" fill="#ffe9a8" stroke="#f4a261" stroke-width="3"/>
  ${c.cloud ? '' : cloud(118, 56, 1, '#ffe3d3')}
  ${cloud(268, 84, 0.72, '#ffd3c2')}
  ${cloud(470, 34, 0.6, '#ffe3d3')}
  ${bird(286, 44, 1)}${bird(352, 62, 0.8)}${c.birds ? bird(322, 34, 0.9) : ''}
  <path d="M 0 150 L 0 118 L 52 118 L 66 100 L 96 118 L 150 118 L 150 150 Z" fill="#5b3a5e" opacity="0.85"/>
  <path d="M 370 150 L 370 124 L 420 124 L 436 106 L 462 124 L 520 124 L 520 150 Z" fill="#5b3a5e" opacity="0.85"/>
  <rect x="24" y="128" width="10" height="12" fill="#ffd97a"/><rect x="104" y="128" width="10" height="12" fill="#ffd97a"/>
  <rect x="478" y="132" width="10" height="12" fill="#ffd97a"/>
  ${stringLights(c)}
  <rect x="158" y="112" width="204" height="38" rx="10" fill="#3a2438" stroke="#ffd97a" stroke-width="2.4"/>
  <text x="260" y="138" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" letter-spacing="1" fill="#ffd97a">${signWord}</text>
  <rect x="18" y="148" width="484" height="272" fill="#f7e3c3"/>
  <rect x="18" y="148" width="484" height="272" fill="#f4a261" opacity="0.16"/>
  ${awning(c)}
  ${windowUnit(c)}
  ${cat(c)}
  ${clock(c)}
  ${pip(c)}
  ${counter()}
  ${door(c)}
  <rect x="18" y="380" width="484" height="40" fill="#d9a066"/>
  <path d="M 18 392 H 502 M 18 406 H 502" stroke="#b57e4a" stroke-width="2"/>
  <ellipse cx="262" cy="396" rx="118" ry="17" fill="#c44569" stroke="${INK}" stroke-width="2"/>
  <ellipse cx="262" cy="396" rx="92" ry="12" fill="#a83a5c"/>
  ${rugDiamond}
  <path d="M 196 396 L 208 388 L 220 396 L 208 404 Z M 304 396 L 316 388 L 328 396 L 316 404 Z" fill="#e9c46a" opacity="0.85"/>
  ${parasol(c)}
  ${tableSet(108, 352, c, 'left')}
  ${tableSet(424, 358, c, 'right')}
  ${plant(42, c, true)}
  ${plant(484, c, false)}
  <rect x="0" y="0" width="520" height="420" fill="#2b2d5c" opacity="${dusk}" pointer-events="none"/>
</svg>`;
}
