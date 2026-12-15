// scenes-jungle-cafe.js — Room 5 Rainforest Dome (14 changes) and Room 6
// Rooftop Cafe (15 changes, the finale). Densest rooms: leaf walls, flower
// rows, string lights and cafe tables hide the most changes.

import { prop, row, makeDiffs } from './engine.js';

export function buildRainforestDome() {
  const props = [
    prop('lampL', 'lamp', 110, 82, 60, '#a3e635', '#ecfccb'),
    prop('lampR', 'lamp', 490, 82, 60, '#a3e635', '#ecfccb'),
    prop('banner', 'banner', 300, 98, 140, '#14532d', '#a3e635', { t: 'JUNGLE' }),
    prop('sun', 'sun', 96, 192, 76, '#ffd60a', '#ff8500'),
    prop('signNum', 'sign', 504, 192, 56, '#a3e635', '#14532d', { t: '14' }),
    prop('paintL', 'painting', 196, 194, 84, '#065f46', '#a3e635'),
    prop('paintR', 'painting', 404, 194, 84, '#0f766e', '#ffd60a'),
    // hero canopy tree with residents
    prop('tree', 'tree', 292, 396, 302, '#16a34a', '#ef476f'),
    prop('parrot', 'parrot', 452, 282, 84, '#ef476f', '#118ab2'),
    prop('frog', 'frog', 208, 470, 76, '#38b000', '#ffb4a2'),
    prop('snake', 'snake', 430, 486, 96, '#ffd60a', '#16a34a'),
    prop('artifact', 'artifact', 300, 470, 62, '#ffd60a', '#ff8500', { z: 60 }),
    // butterfly cluster
    prop('bfly1', 'butterfly', 92, 300, 58, '#f72585', '#ffd60a'),
    prop('bfly2', 'butterfly', 150, 352, 50, '#118ab2', '#90e0ef'),
    prop('bfly3', 'butterfly', 508, 300, 58, '#ff8500', '#ffd60a'),
    prop('bfly4', 'butterfly', 452, 352, 50, '#9d4edd', '#f0abfc'),
    // leaf walls left and right
    ...row('leafL', 'leaf', 58, 430, 3, 52, 54, ['#22c55e', '#16a34a', '#84cc16'], '#dcfce7'),
    ...row('leafR', 'leaf', 442, 430, 3, 52, 54, ['#84cc16', '#22c55e', '#16a34a'], '#dcfce7'),
    // flower row along the dome floor
    ...row('flower', 'star', 84, 560, 7, 72, 46,
      ['#ef476f', '#ffd60a', '#f72585', '#ff8500', '#9d4edd', '#06d6a0', '#ef476f'], '#ffffff'),
    // foreground pots, rocks, mushrooms
    prop('plantL', 'plant', 66, 622, 84, '#06d6a0', '#b45309'),
    prop('plantR', 'plant', 536, 622, 84, '#38b000', '#7c2d12'),
    prop('rockL', 'rock', 150, 628, 62, '#6c757d', '#ced4da'),
    prop('rockR', 'rock', 452, 628, 62, '#495057', '#adb5bd'),
    prop('shroomL', 'tri', 222, 618, 58, '#ef476f', '#ffffff'),
    prop('shroomR', 'tri', 382, 618, 58, '#ff8500', '#ffffff'),
    prop('crateM', 'crate', 300, 626, 78, '#8a5a2b', '#a3e635'),
    prop('eggNest', 'egg', 252, 258, 50, '#90e0ef', '#ffffff'),
    prop('leafSL', 'leaf', 44, 368, 46, '#22c55e', '#dcfce7'),
    prop('leafSR', 'leaf', 556, 368, 46, '#84cc16', '#dcfce7'),
    prop('flowerS1', 'star', 44, 512, 40, '#ffd60a', '#ffffff'),
    prop('flowerS2', 'star', 556, 512, 40, '#f72585', '#ffffff'),
    prop('bflyS', 'butterfly', 300, 196, 44, '#ffd60a', '#ef476f'),
    prop('plantM', 'plant', 118, 612, 64, '#2a9d8f', '#e76f51'),
    prop('plantM2', 'plant', 486, 612, 64, '#06d6a0', '#f4a261'),
    prop('leafM', 'leaf', 352, 252, 46, '#16a34a', '#dcfce7'),
  ];
  const diffs = makeDiffs(props, [
    { t: 'color', id: 'bfly2', c: '#ffd60a' },                    // one butterfly in the cluster
    { t: 'missing', id: 'flower4' },                              // flower picked
    { t: 'extra', add: prop('frogX', 'frog', 120, 512, 62, '#118ab2', '#ffb4a2', { z: 70 }) },
    { t: 'flip', id: 'parrot' },                                  // parrot turned on its branch
    { t: 'flip', id: 'snake' },                                   // snake turned around
    { t: 'text', id: 'signNum', text: '41' },                     // dome number changed
    { t: 'color', id: 'leafR2', c: '#ef476f' },                   // one leaf in the wall
    { t: 'missing', id: 'eggNest' },                              // egg taken from nest
    { t: 'color', id: 'shroomL', c: '#7209b7' },                  // mushroom repainted
    { t: 'moved', id: 'rockR', dx: -56, dy: 0 },                  // rock rolled
    { t: 'color', id: 'lampR', c: '#ef476f' },                    // lamp repainted
    { t: 'missing', id: 'bfly3' },                                // butterfly gone
    { t: 'color', id: 'frog', c: '#118ab2' },                     // frog swapped
    { t: 'missing', id: 'artifact', artifact: true },             // GOLDEN artifact gone
  ]);
  return {
    id: 'jungle', name: 'RAINFOREST DOME', time: 66,
    palette: { wall: '#14532d', wall2: '#04150a', arch: '#16a34a', trim: '#a3e635', floor: '#365314', floor2: '#3f6212', rug: '#166534' },
    props, diffs,
  };
}

export function buildRooftopCafe() {
  const props = [
    prop('moon', 'moon', 84, 104, 72, '#ffd60a', '#ff8500'),
    prop('banner', 'banner', 300, 98, 140, '#831843', '#fbbf24', { t: 'CAFE' }),
    prop('flagR', 'flag', 528, 100, 62, '#06d6a0', '#ffd60a', { flip: true }),
    prop('signNum', 'sign', 96, 210, 56, '#fbbf24', '#831843', { t: '15' }),
    prop('clock', 'clock', 504, 210, 58, '#118ab2', '#ffd60a'),
    prop('paintL', 'painting', 196, 206, 84, '#7e22ce', '#fbbf24'),
    prop('paintR', 'painting', 404, 206, 84, '#be185d', '#a5f3fc'),
    // string lights across the terrace
    ...row('bulb', 'circle', 66, 282, 8, 67, 34,
      ['#ffd60a', '#ef476f', '#06d6a0', '#118ab2', '#ff8500', '#f72585', '#ffd60a', '#06d6a0'], '#ffffff'),
    // hero table under a big umbrella
    prop('umbrella', 'umbrella', 300, 392, 300, '#ef476f', '#ffd60a'),
    prop('tableHero', 'table', 300, 528, 240, '#8a5a2b', '#fbbf24'),
    prop('cupHero', 'cup', 252, 486, 62, '#118ab2', '#ffffff'),
    prop('cakeJar', 'jar', 348, 484, 60, '#f72585', '#ffd60a'),
    prop('artifact', 'artifact', 300, 452, 60, '#ffd60a', '#ff8500', { z: 60 }),
    // side tables with chairs and cups
    prop('tableL', 'table', 112, 492, 150, '#6d28d9', '#fbbf24'),
    prop('cupL', 'cup', 88, 452, 54, '#ef476f', '#ffffff'),
    prop('bottleL', 'bottle', 140, 448, 52, '#06d6a0', '#fff7e6'),
    prop('chairL', 'chair', 52, 540, 72, '#ff8500', '#ffd60a'),
    prop('tableR', 'table', 488, 492, 150, '#0f766e', '#fbbf24'),
    prop('cupR', 'cup', 462, 452, 54, '#ffd60a', '#831843'),
    prop('bottleR', 'bottle', 514, 448, 52, '#7209b7', '#fff7e6'),
    prop('chairR', 'chair', 548, 540, 72, '#118ab2', '#ffd60a'),
    // terrace dressing
    prop('telescope', 'telescope', 96, 368, 96, '#c0c8d4', '#ef476f'),
    prop('plantL', 'plant', 186, 372, 72, '#2a9d8f', '#e76f51'),
    prop('plantR', 'plant', 414, 372, 72, '#38b000', '#f4a261'),
    prop('catStatue', 'statue', 504, 368, 84, '#e9c46a', '#831843'),
    // foreground counter row: jars and books
    prop('counter', 'rect', 300, 636, 460, '#581c87', '#fbbf24', { h: 54 }),
    ...row('jar', 'jar', 128, 592, 5, 52, 46,
      ['#ef476f', '#06d6a0', '#118ab2', '#ffd60a', '#ff8500'], '#ffffff'),
    ...row('book', 'book', 404, 590, 4, 34, 48,
      ['#7209b7', '#ef476f', '#06d6a0', '#ffd60a'], '#ffffff'),
    prop('plantFL', 'plant', 56, 616, 78, '#06d6a0', '#831843'),
    prop('plantFR', 'plant', 548, 616, 78, '#38b000', '#581c87'),
    prop('starS1', 'star', 168, 150, 36, '#ffd60a', '#ff8500'),
    prop('starS2', 'star', 432, 150, 36, '#ffd60a', '#ff8500'),
    prop('cupS', 'cup', 300, 592, 44, '#06d6a0', '#ffffff'),
  ];
  const diffs = makeDiffs(props, [
    { t: 'color', id: 'bulb4', c: '#111827' },                    // one string-light bulb out
    { t: 'missing', id: 'cupL' },                                 // cup taken
    { t: 'extra', add: prop('bflyX', 'butterfly', 404, 300, 52, '#06d6a0', '#ffd60a', { z: 70 }) },
    { t: 'moved', id: 'telescope', dx: 58, dy: 24 },              // telescope swung round
    { t: 'flip', id: 'flagR' },                                   // flag reversed
    { t: 'text', id: 'signNum', text: '51' },                     // table number changed
    { t: 'color', id: 'jar3', c: '#111827' },                     // one jar on the counter
    { t: 'missing', id: 'book2' },                                // menu book taken
    { t: 'color', id: 'chairR', c: '#ef476f' },                   // chair repainted
    { t: 'moved', id: 'moon', dx: 60, dy: 26 },                   // moon shifted (thief?!)
    { t: 'color', id: 'bottleR', c: '#ffd60a' },                  // bottle swapped
    { t: 'missing', id: 'plantR' },                               // plant carried off
    { t: 'flip', id: 'cupHero' },                                 // hero cup handle swapped sides
    { t: 'color', id: 'umbrella', c: '#118ab2' },                 // umbrella canopy repainted
    { t: 'missing', id: 'artifact', artifact: true },             // GOLDEN artifact gone
  ]);
  return {
    id: 'cafe', name: 'ROOFTOP CAFE', time: 60,
    palette: { wall: '#831843', wall2: '#2b0616', arch: '#be185d', trim: '#fbbf24', floor: '#713f12', floor2: '#854d0e', rug: '#9d174d' },
    props, diffs,
  };
}
