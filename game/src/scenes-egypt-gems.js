// scenes-egypt-gems.js — Room 3 Egypt Hall (11 changes, the cover room) and
// Room 4 Gem Vault (12 changes). Gold/amber vs deep indigo palettes; changes
// hide in jar shelves, scarab rows and gem trays.

import { prop, row, makeDiffs } from './engine.js';

export function buildEgyptHall() {
  const props = [
    prop('lampL', 'lamp', 118, 82, 62, '#ffd60a', '#fff3b0'),
    prop('lampR', 'lamp', 482, 82, 62, '#ffd60a', '#fff3b0'),
    prop('banner', 'banner', 300, 98, 140, '#7c2d12', '#ffd60a', { t: 'EGYPT' }),
    prop('sun', 'sun', 300, 196, 86, '#ff9e00', '#ffd60a'),
    prop('paintL', 'painting', 96, 192, 90, '#0ea5e9', '#ffd60a'),
    prop('paintR', 'painting', 504, 192, 90, '#ef476f', '#ffd60a'),
    prop('eyeL', 'eye', 196, 196, 72, '#118ab2', '#b91c1c'),
    prop('eyeR', 'eye', 404, 196, 72, '#7209b7', '#ff8500'),
    // hero pyramid flanked by columns
    prop('pyramid', 'pyramid', 300, 392, 330, '#f59e0b', '#b45309'),
    prop('colL', 'column', 50, 392, 178, '#e9c46a', '#b45309'),
    prop('colR', 'column', 550, 392, 178, '#e9c46a', '#b45309'),
    prop('signNum', 'sign', 140, 282, 56, '#0f766e', '#ffd60a', { t: '11' }),
    prop('clock', 'clock', 460, 282, 58, '#b91c1c', '#ffd60a'),
    prop('ankhL', 'ankh', 202, 336, 62, '#ffd60a'),
    prop('ankhR', 'ankh', 398, 336, 62, '#22d3ee'),
    prop('glyph1', 'sign', 252, 416, 40, '#7c2d12', '#ffd60a', { t: '☥' }),
    prop('glyph2', 'sign', 348, 416, 40, '#0f766e', '#ffd60a', { t: '☀' }),
    prop('starTL', 'star', 44, 282, 38, '#ffd60a', '#ff8500'),
    prop('starTR', 'star', 556, 282, 38, '#ffd60a', '#ff8500'),
    // scarab row across the pyramid steps
    ...row('scarab', 'scarab', 216, 486, 4, 56, 46,
      ['#06d6a0', '#118ab2', '#ef476f', '#7209b7'], '#ffd60a'),
    prop('pedestal', 'rect', 300, 540, 250, '#7c2d12', '#ffd60a', { h: 46 }),
    prop('artifact', 'artifact', 300, 540, 58, '#ffd60a', '#ff8500', { z: 60 }),
    // side shelves: canopic jars over vases
    prop('shelfL', 'shelf', 150, 478, 132, '#8a5a2b'),
    ...row('jar', 'jar', 108, 436, 3, 42, 44, ['#118ab2', '#ef476f', '#06d6a0'], '#ffd60a'),
    prop('shelfR', 'shelf', 450, 478, 132, '#8a5a2b'),
    ...row('vase', 'vase', 408, 432, 3, 42, 48, ['#7209b7', '#ff8500', '#0f766e'], '#ffd60a'),
    prop('plantML', 'plant', 96, 352, 60, '#2a9d8f', '#e76f51'),
    prop('plantMR', 'plant', 504, 352, 60, '#38b000', '#f4a261'),
    // foreground
    prop('statueL', 'statue', 84, 586, 92, '#e9c46a', '#b45309'),
    prop('plantL', 'plant', 168, 612, 76, '#2a9d8f', '#e76f51'),
    prop('crateL', 'crate', 232, 624, 76, '#b5651d', '#ffd60a'),
    prop('crateR', 'crate', 372, 624, 76, '#9d4edd', '#ffd60a'),
    prop('plantR', 'plant', 436, 612, 76, '#38b000', '#ffd60a'),
    prop('statueR', 'statue', 520, 586, 92, '#e9c46a', '#b45309'),
    prop('boneDecoy', 'bone', 300, 624, 66, '#fff3d6', '#e9c46a', { rot: 8 }),
    prop('plantSL', 'plant', 44, 500, 56, '#2a9d8f', '#b45309'),
    prop('plantSR', 'plant', 556, 500, 56, '#38b000', '#7c2d12'),
    prop('starM', 'star', 300, 584, 38, '#ffd60a', '#ff8500'),
  ];
  const diffs = makeDiffs(props, [
    { t: 'color', id: 'scarab2', c: '#ffd60a' },                  // one scarab in the row
    { t: 'missing', id: 'jar1' },                                 // canopic jar stolen
    { t: 'extra', add: prop('butterflyX', 'butterfly', 300, 306, 52, '#06d6a0', '#ffd60a', { z: 70 }) },
    { t: 'moved', id: 'ankhL', dx: 0, dy: 58 },                   // ankh knocked down
    { t: 'flip', id: 'paintR' },                                  // painting hung mirrored
    { t: 'text', id: 'signNum', text: '17' },                     // hall number changed
    { t: 'color', id: 'lampR', c: '#4361ee' },                    // lamp shade repainted
    { t: 'missing', id: 'vase3' },                                // vase taken
    { t: 'color', id: 'crateR', c: '#06d6a0' },                   // crate repainted
    { t: 'moved', id: 'sun', dx: -64, dy: 0 },                    // sun disc shifted
    { t: 'missing', id: 'artifact', artifact: true },             // GOLDEN artifact gone
  ]);
  return {
    id: 'egypt', name: 'EGYPT HALL', time: 78,
    palette: { wall: '#92400e', wall2: '#451a03', arch: '#d97706', trim: '#ffd60a', floor: '#78350f', floor2: '#92400e', rug: '#7c2d12' },
    props, diffs,
  };
}

export function buildGemVault() {
  const gemColors = ['#ef476f', '#06d6a0', '#118ab2', '#ffd60a', '#9d4edd', '#ff8500'];
  const props = [
    prop('lampL', 'lamp', 112, 82, 62, '#f0abfc', '#fae8ff'),
    prop('lampR', 'lamp', 488, 82, 62, '#f0abfc', '#fae8ff'),
    prop('banner', 'banner', 300, 98, 140, '#581c87', '#f0abfc', { t: 'VAULT' }),
    prop('paintL', 'painting', 94, 194, 90, '#312e81', '#f0abfc'),
    prop('paintR', 'painting', 506, 194, 90, '#86198f', '#ffd60a'),
    prop('signNum', 'sign', 196, 196, 56, '#ffd60a', '#581c87', { t: '12' }),
    prop('clock', 'clock', 404, 196, 58, '#ef476f', '#ffd60a'),
    // hero vault door
    prop('vault', 'vault', 300, 368, 302, '#64748b', '#334155'),
    prop('artifact', 'artifact', 300, 368, 76, '#ffd60a', '#ff8500', { z: 60 }),
    prop('crownL', 'crown', 108, 300, 84, '#ffd60a', '#ff8500'),
    prop('crownR', 'crown', 492, 300, 84, '#ffd60a', '#ff8500'),
    prop('keyL', 'key', 108, 396, 78, '#ffd60a'),
    prop('keyR', 'key', 492, 396, 78, '#c0c8d4', null, { flip: true }),
    // gem trays: three rows of six, changes hide inside
    prop('trayTop', 'shelf', 300, 550, 430, '#581c87'),
    ...row('gemA', 'gem', 128, 514, 6, 69, 52, gemColors, '#ffffff'),
    prop('trayMid', 'shelf', 118, 478, 168, '#581c87'),
    ...row('gemB', 'gem', 58, 442, 3, 60, 48, ['#06d6a0', '#ffd60a', '#ef476f'], '#ffffff'),
    prop('trayMidR', 'shelf', 482, 478, 168, '#581c87'),
    ...row('gemC', 'gem', 422, 442, 3, 60, 48, ['#118ab2', '#ff8500', '#9d4edd'], '#ffffff'),
    prop('diamondS1', 'diamond', 196, 300, 44, '#06d6a0', '#e0f2fe'),
    prop('diamondS2', 'diamond', 404, 300, 44, '#ef476f', '#ffe5ec'),
    prop('diamondS3', 'diamond', 52, 196, 42, '#ffd60a', '#fff3b0'),
    prop('diamondS4', 'diamond', 548, 196, 42, '#06d6a0', '#e0f2fe'),
    ...row('starS', 'star', 150, 148, 4, 100, 34,
      ['#f0abfc', '#ffd60a', '#ffd60a', '#f0abfc'], '#ffffff'),
    // crystal clusters + foreground
    prop('crystalL', 'diamond', 66, 566, 84, '#22d3ee', '#e0f2fe'),
    prop('crystalR', 'diamond', 534, 566, 84, '#f0abfc', '#fae8ff'),
    prop('crateL', 'crate', 158, 622, 82, '#6d28d9', '#ffd60a'),
    prop('crateR', 'crate', 444, 622, 82, '#0f766e', '#ffd60a'),
    prop('ringL', 'rope', 244, 618, 62, '#ffd60a', '#ff8500'),
    prop('ringR', 'rope', 360, 618, 62, '#e2e8f0', '#94a3b8'),
    prop('starDecoy', 'star', 300, 622, 54, '#f0abfc', '#ffd60a'),
    prop('plantL', 'plant', 42, 452, 62, '#2a9d8f', '#581c87'),
    prop('plantR', 'plant', 558, 452, 62, '#2a9d8f', '#581c87'),
  ];
  const diffs = makeDiffs(props, [
    { t: 'color', id: 'gemA3', c: '#111827' },                    // one gem in the tray goes black
    { t: 'missing', id: 'gemB2' },                                // gem lifted from tray
    { t: 'extra', add: prop('gemX', 'gem', 300, 196, 50, '#ef476f', '#ffffff', { z: 70 }) },
    { t: 'moved', id: 'keyL', dx: 56, dy: 34 },                   // key dragged
    { t: 'flip', id: 'keyR' },                                    // silver key turned around
    { t: 'text', id: 'signNum', text: '21' },                     // vault number changed
    { t: 'color', id: 'crownR', c: '#c0c8d4' },                   // gold crown swapped for silver
    { t: 'missing', id: 'ringR' },                                // ring taken
    { t: 'color', id: 'lampL', c: '#06d6a0' },                    // lamp repainted
    { t: 'color', id: 'gemC1', c: '#ffd60a' },                    // blue gem turns gold
    { t: 'moved', id: 'starDecoy', dx: -58, dy: -8 },             // star ornament shifted
    { t: 'missing', id: 'artifact', artifact: true },             // GOLDEN artifact gone
  ]);
  return {
    id: 'gems', name: 'GEM VAULT', time: 72,
    palette: { wall: '#312e81', wall2: '#170f3d', arch: '#4338ca', trim: '#f0abfc', floor: '#3730a3', floor2: '#312e81', rug: '#86198f' },
    props, diffs,
  };
}
