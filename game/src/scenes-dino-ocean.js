// scenes-dino-ocean.js — Room 1 Dino Hall (8 changes) and Room 2 Ocean Room
// (10 changes). Each builder returns palette + prop list + thief diffs.
// Props are clustered (egg shelf, jar shelf, fish schools, bubble columns)
// so one changed item hides among many similar ones.

import { prop, row, makeDiffs } from './engine.js';

export function buildDinoHall() {
  const props = [
    // ceiling dressing
    prop('flagL', 'flag', 46, 96, 58, '#ef476f', '#ffd60a'),
    prop('flagR', 'flag', 554, 96, 58, '#118ab2', '#ffd60a', { flip: true }),
    prop('lampL', 'lamp', 128, 84, 62, '#ff8500', '#ffe8a3'),
    prop('lampR', 'lamp', 472, 84, 62, '#ff8500', '#ffe8a3'),
    prop('banner', 'banner', 300, 98, 140, '#b91c1c', '#ffd60a', { t: 'DINO' }),
    // wall art + instruments
    prop('paintL', 'painting', 94, 196, 92, '#06d6a0', '#ffd60a'),
    prop('paintR', 'painting', 506, 196, 92, '#f72585', '#90e0ef'),
    prop('panelL', 'panel', 196, 190, 58, '#7c3aed', '#c4b5fd'),
    prop('panelR', 'panel', 404, 190, 58, '#0ea5e9', '#bae6fd'),
    prop('signNum', 'sign', 94, 292, 56, '#ffd60a', '#b91c1c', { t: '8' }),
    prop('clock', 'clock', 506, 292, 58, '#ef476f', '#ffd60a'),
    prop('plantTL', 'plant', 42, 300, 66, '#2a9d8f', '#e76f51'),
    prop('plantTR', 'plant', 558, 300, 66, '#2a9d8f', '#f4a261'),
    // hero dinosaur on its pedestal
    prop('pedestal', 'rect', 300, 522, 320, '#5b21b6', '#ffd60a', { h: 52 }),
    prop('dino', 'dino', 300, 368, 336, '#38b000', '#ccff33'),
    prop('artifact', 'artifact', 300, 522, 58, '#ffd60a', '#ff8500', { z: 60 }),
    prop('skull', 'skull', 168, 500, 66, '#fff3d6', '#e9c46a'),
    prop('boneBig', 'bone', 438, 498, 96, '#fff3d6', '#e9c46a', { rot: -16 }),
    // left shelves: eggs over books
    prop('shelfL1', 'shelf', 102, 368, 156, '#8a5a2b'),
    ...row('egg', 'egg', 56, 326, 3, 46, 46, ['#ff9e00', '#06d6a0', '#f72585'], '#ffffff'),
    prop('shelfL2', 'shelf', 102, 478, 156, '#8a5a2b'),
    ...row('book', 'book', 56, 440, 4, 31, 46, ['#ef476f', '#118ab2', '#ffd60a', '#06d6a0'], '#ffffff'),
    // right shelves: specimen jars over bottles
    prop('shelfR1', 'shelf', 498, 368, 156, '#8a5a2b'),
    ...row('jar', 'jar', 452, 326, 3, 46, 46, ['#4361ee', '#ff8500', '#7209b7'], '#ffd60a'),
    prop('shelfR2', 'shelf', 498, 478, 156, '#8a5a2b'),
    ...row('bottle', 'bottle', 454, 438, 4, 30, 48, ['#06d6a0', '#ef476f', '#118ab2', '#ffb703'], '#fff7e6'),
    // foreground floor cluster
    prop('crateL', 'crate', 66, 616, 86, '#b5651d', '#ffd60a'),
    prop('plantFL', 'plant', 148, 606, 78, '#06d6a0', '#ef476f'),
    prop('eggFloor', 'egg', 222, 620, 52, '#90e0ef', '#ffffff'),
    prop('rockL', 'rock', 272, 626, 58, '#6c757d', '#ced4da'),
    prop('rockR', 'rock', 340, 628, 48, '#495057', '#adb5bd'),
    prop('boneFloor', 'bone', 408, 620, 72, '#fff3d6', '#e9c46a', { rot: 12 }),
    prop('plantFR', 'plant', 468, 606, 78, '#38b000', '#ffd60a'),
    prop('crateR', 'crate', 540, 616, 86, '#9d4edd', '#ffd60a'),
    prop('starL', 'star', 210, 250, 40, '#ffd60a', '#ff8500'),
    prop('starR', 'star', 392, 252, 40, '#ffd60a', '#ff8500'),
  ];
  const diffs = makeDiffs(props, [
    { t: 'color', id: 'egg2', c: '#7209b7' },                    // green egg turns purple
    { t: 'missing', id: 'jar3' },                                 // specimen jar stolen
    { t: 'extra', add: prop('butterflyX', 'butterfly', 438, 300, 54, '#f72585', '#ffd60a', { z: 70 }) },
    { t: 'moved', id: 'boneBig', dx: -58, dy: 26 },               // big bone dragged
    { t: 'flip', id: 'flagL' },                                   // banner flag reversed
    { t: 'text', id: 'signNum', text: '3' },                      // exhibit number changed
    { t: 'color', id: 'lampL', c: '#4361ee' },                    // lamp shade repainted
    { t: 'missing', id: 'artifact', artifact: true },             // GOLDEN artifact gone
  ]);
  return {
    id: 'dino', name: 'DINO HALL', time: 90,
    palette: { wall: '#0f766e', wall2: '#042f2e', arch: '#14b8a6', trim: '#ffb703', floor: '#7c2d12', floor2: '#9a3412', rug: '#b91c1c' },
    props, diffs,
  };
}

export function buildOceanRoom() {
  const fishColors = ['#ff8500', '#ffd60a', '#ef476f', '#06d6a0', '#f72585', '#90e0ef'];
  const props = [
    prop('lampL', 'lamp', 110, 82, 60, '#22d3ee', '#cffafe'),
    prop('lampR', 'lamp', 490, 82, 60, '#22d3ee', '#cffafe'),
    prop('banner', 'banner', 300, 98, 140, '#0369a1', '#a5f3fc', { t: 'OCEAN' }),
    prop('portL', 'circle', 92, 188, 78, '#0ea5e9', '#e0f2fe'),
    prop('portR', 'circle', 508, 188, 78, '#0ea5e9', '#e0f2fe'),
    prop('signNum', 'sign', 300, 186, 54, '#ffd60a', '#075985', { t: '6' }),
    // hero whale
    prop('whale', 'whale', 300, 322, 352, '#4361ee', '#90e0ef'),
    prop('waveL', 'wave', 150, 452, 190, '#0284c7', '#bae6fd'),
    prop('waveR', 'wave', 452, 452, 190, '#0369a1', '#7dd3fc'),
    // fish schools hiding single changes
    prop('fishL1', 'fish', 78, 282, 62, fishColors[0], '#ffffff'),
    prop('fishL2', 'fish', 140, 252, 54, fishColors[1], '#ffffff'),
    prop('fishL3', 'fish', 96, 348, 58, fishColors[2], '#ffffff', { flip: true }),
    prop('fishL4', 'fish', 162, 322, 50, fishColors[3], '#ffffff'),
    prop('fishL5', 'fish', 70, 412, 52, fishColors[4], '#ffffff'),
    prop('fishR1', 'fish', 522, 282, 62, fishColors[3], '#ffffff', { flip: true }),
    prop('fishR2', 'fish', 460, 252, 54, fishColors[5], '#075985'),
    prop('fishR3', 'fish', 504, 348, 58, fishColors[0], '#ffffff'),
    prop('fishR4', 'fish', 438, 322, 50, fishColors[2], '#ffffff', { flip: true }),
    prop('fishR5', 'fish', 530, 412, 52, fishColors[1], '#ffffff', { flip: true }),
    // bubble columns
    ...row('bubL', 'bubble', 196, 240, 1, 1, 34, ['#bae6fd']),
    prop('bubL2', 'bubble', 214, 196, 26, '#bae6fd'),
    prop('bubL3', 'bubble', 188, 300, 24, '#e0f2fe'),
    prop('bubR1', 'bubble', 404, 240, 34, '#bae6fd'),
    prop('bubR2', 'bubble', 386, 196, 26, '#e0f2fe'),
    prop('bubR3', 'bubble', 412, 300, 24, '#bae6fd'),
    // seabed cluster
    prop('coralL', 'coral', 72, 548, 96, '#ef476f', '#ffd60a'),
    prop('coralR', 'coral', 528, 548, 96, '#ff8500', '#ffe8a3'),
    prop('coralM', 'coral', 196, 566, 76, '#f72585', '#ffd60a'),
    prop('weedL', 'plant', 140, 556, 84, '#06d6a0', '#0ea5e9'),
    prop('weedR', 'plant', 462, 556, 84, '#2a9d8f', '#ffd60a'),
    prop('shellL', 'shell', 258, 576, 56, '#ffb4a2', '#e5989b'),
    prop('shellR', 'shell', 348, 576, 56, '#ffc8dd', '#ff8fab'),
    prop('starL', 'star', 104, 624, 52, '#ff9e00', '#ffd60a'),
    prop('starR', 'star', 500, 624, 52, '#ff9e00', '#ffd60a'),
    prop('crateL', 'crate', 182, 622, 80, '#8a5a2b', '#ffd60a'),
    prop('crateR', 'crate', 420, 622, 80, '#6d28d9', '#ffd60a'),
    prop('artifact', 'artifact', 300, 618, 62, '#ffd60a', '#ff8500', { z: 60 }),
    prop('bottleL', 'bottle', 300, 512, 54, '#06d6a0', '#fff7e6'),
    prop('keyDecoy', 'key', 238, 500, 64, '#c0c8d4'),
    prop('ropeL', 'rope', 368, 502, 58, '#e9c46a', '#b5651d'),
    prop('shellM', 'shell', 300, 560, 44, '#ffd6a5', '#e5989b'),
    prop('starM', 'star', 214, 624, 40, '#f72585', '#ffd60a'),
    prop('starM2', 'star', 388, 624, 40, '#06d6a0', '#ffd60a'),
    prop('bubM1', 'bubble', 300, 238, 28, '#bae6fd'),
    prop('shellS', 'shell', 44, 478, 46, '#ffc8dd', '#ff8fab'),
    prop('weedM', 'plant', 556, 470, 62, '#06d6a0', '#0ea5e9'),
  ];
  const diffs = makeDiffs(props, [
    { t: 'color', id: 'fishL2', c: '#7209b7' },                   // one fish in the school
    { t: 'missing', id: 'fishR3' },                               // a fish swam off
    { t: 'extra', add: prop('fishX', 'fish', 300, 438, 56, '#ffd60a', '#ffffff', { z: 70 }) },
    { t: 'moved', id: 'bubR1', dx: 54, dy: -30 },                 // bubble drifted
    { t: 'flip', id: 'fishL3' },                                  // fish turned to face the other way
    { t: 'text', id: 'signNum', text: '9' },                      // tank number changed
    { t: 'color', id: 'coralR', c: '#7209b7' },                   // coral repainted
    { t: 'missing', id: 'starL' },                                // starfish taken
    { t: 'color', id: 'bottleL', c: '#ef476f' },                  // message bottle swapped
    { t: 'missing', id: 'artifact', artifact: true },             // GOLDEN artifact gone
  ]);
  return {
    id: 'ocean', name: 'OCEAN ROOM', time: 84,
    palette: { wall: '#075985', wall2: '#082f49', arch: '#0284c7', trim: '#22d3ee', floor: '#164e63', floor2: '#155e75', rug: '#0e7490' },
    props, diffs,
  };
}
