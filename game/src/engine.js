// engine.js — renders the two museum panels from prop data, applies the
// thief's changes to the AFTER panel, draws found markers / hint / wrong-X
// overlays, and converts clicks back into scene coordinates for checking.

export const VIEW_W = 600;
export const VIEW_H = 680;
const INK = '#160a2e';

// ---------------------------------------------------------------- shapes
// Every prop is drawn centred on (0,0); `s` is its rough width in scene px.
// Bold ink outlines + flat saturated fills keep both panels readable at a
// glance and make a single changed prop pop inside a cluster.
function shape(p) {
  const s = p.s, c = p.c, c2 = p.c2 || '#ffffff', h = s / 2;
  const st = `stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`;
  switch (p.k) {
    case 'rect': return `<rect x="${-h}" y="${-(p.h || s * .78) / 2}" width="${s}" height="${p.h || s * .78}" rx="7" fill="${c}" ${st}/><rect x="${-h + 7}" y="${-(p.h || s * .78) / 2 + 7}" width="${s - 14}" height="${(p.h || s * .78) - 14}" rx="5" fill="none" stroke="${c2}" stroke-width="3.5"/>`;
    case 'panel': return `<rect x="${-h}" y="${-s * .68}" width="${s}" height="${s * 1.36}" rx="9" fill="${c}" ${st}/><rect x="${-h + 8}" y="${-s * .68 + 8}" width="${s - 16}" height="${s * 1.36 - 16}" rx="6" fill="${c2}" opacity=".55"/>`;
    case 'painting': return `<rect x="${-h}" y="${-s * .42}" width="${s}" height="${s * .84}" rx="6" fill="#8a5a2b" ${st}/><rect x="${-h + 8}" y="${-s * .42 + 8}" width="${s - 16}" height="${s * .84 - 16}" fill="${c}"/><circle cx="${-s * .16}" cy="${-s * .14}" r="${s * .13}" fill="${c2}"/><path d="M${-h + 8} ${s * .34} L${-s * .1} ${-s * .02} L${s * .12} ${s * .18} L${s * .3} ${s * .02} L${h - 8} ${s * .34} Z" fill="${INK}" opacity=".45"/>`;
    case 'circle': return `<circle r="${h}" fill="${c}" ${st}/><circle cx="${-s * .16}" cy="${-s * .16}" r="${s * .14}" fill="${c2}" opacity=".8"/>`;
    case 'egg': return `<ellipse rx="${h * .8}" ry="${h}" fill="${c}" ${st}/><circle cx="${-s * .14}" cy="${-s * .1}" r="${s * .1}" fill="${c2}"/><circle cx="${s * .16}" cy="${s * .14}" r="${s * .08}" fill="${c2}"/><circle cx="${s * .05}" cy="${-s * .3}" r="${s * .07}" fill="${c2}"/>`;
    case 'tri': return `<path d="M0 ${-h} L${h} ${h * .82} L${-h} ${h * .82} Z" fill="${c}" ${st}/><path d="M0 ${-h} L${h * .45} ${h * .82} L0 ${h * .82} Z" fill="${c2}" opacity=".5"/>`;
    case 'diamond': return `<path d="M0 ${-h} L${h * .72} 0 L0 ${h} L${-h * .72} 0 Z" fill="${c}" ${st}/><path d="M0 ${-h} L${h * .72} 0 L0 0 Z" fill="${c2}" opacity=".75"/><path d="M${-h * .72} 0 L${h * .72} 0" stroke="${INK}" stroke-width="3"/>`;
    case 'gem': return `<path d="M${-h * .8} ${-h * .45} L${-h * .35} ${-h} L${h * .35} ${-h} L${h * .8} ${-h * .45} L0 ${h} Z" fill="${c}" ${st}/><path d="M${-h * .8} ${-h * .45} L${h * .8} ${-h * .45} M${-h * .35} ${-h} L0 ${-h * .45} L${h * .35} ${-h} M0 ${-h * .45} L0 ${h}" fill="none" stroke="${c2}" stroke-width="3.5"/><circle cx="${-s * .18}" cy="${-s * .3}" r="${s * .07}" fill="#fff"/>`;
    case 'star': return `<path d="${starPath(s)}" fill="${c}" ${st}/><circle r="${s * .13}" fill="${c2}"/>`;
    case 'artifact': return `<circle r="${h}" fill="rgba(255,214,10,.25)" stroke="#ffd60a" stroke-width="5" stroke-dasharray="9 7"/><path d="${starPath(s * .78)}" fill="#ffd60a" ${st}/><circle r="${s * .11}" fill="#ff8500" stroke="${INK}" stroke-width="3"/>`;
    case 'fish': return `<path d="M${-h} 0 Q${-h * .2} ${-h * .85} ${h * .45} ${-h * .3} L${h} ${-h * .8} L${h * .82} 0 L${h} ${h * .8} L${h * .45} ${h * .3} Q${-h * .2} ${h * .85} ${-h} 0 Z" fill="${c}" ${st}/><path d="M${-h * .25} ${-h * .55} Q0 0 ${-h * .25} ${h * .55}" fill="none" stroke="${c2}" stroke-width="5"/><circle cx="${-h * .62}" cy="${-h * .18}" r="${s * .075}" fill="${INK}"/><circle cx="${-h * .65}" cy="${-h * .22}" r="${s * .028}" fill="#fff"/>`;
    case 'whale': return `<path d="M${-h} ${h * .1} Q${-h * .7} ${-h * .75} ${h * .15} ${-h * .62} Q${h * .75} ${-h * .5} ${h * .8} ${-h * .95} L${h} ${-h * .35} Q${h * .72} ${h * .25} ${h * .1} ${h * .48} Q${-h * .55} ${h * .72} ${-h} ${h * .1} Z" fill="${c}" ${st}/><path d="M${-h * .92} ${h * .22} Q0 ${h * .62} ${h * .55} ${h * .3}" fill="none" stroke="${c2}" stroke-width="6"/><circle cx="${-h * .68}" cy="${-h * .12}" r="${s * .045}" fill="${INK}"/><path d="M${-h * .2} ${-h * .66} q4 ${-s * .14} ${-s * .06} ${-s * .2} M${-h * .05} ${-h * .64} q8 ${-s * .12} ${s * .02} ${-s * .22}" fill="none" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>`;
    case 'dino': return `<path d="M${-h} ${h * .75} L${-h * .92} ${-h * .1} Q${-h * .55} ${-h * .95} ${h * .05} ${-h * .9} L${h * .62} ${-h * .72} L${h} ${-h * .38} L${h * .66} ${-h * .18} L${h * .3} ${-h * .28} L${h * .42} ${h * .75} L${h * .08} ${h * .75} L${-h * .02} ${h * .18} L${-h * .42} ${h * .75} Z" fill="${c}" ${st}/><path d="M${-h * .7} ${-h * .55} l${s * .1} ${-s * .16} l${s * .1} ${s * .14} M${-h * .25} ${-h * .82} l${s * .1} ${-s * .15} l${s * .1} ${s * .13} M${h * .2} ${-h * .8} l${s * .1} ${-s * .13} l${s * .09} ${s * .12}" fill="${c2}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${h * .62}" cy="${-h * .52}" r="${s * .062}" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="${h * .64}" cy="${-h * .52}" r="${s * .032}" fill="${INK}"/><circle cx="${h * .88}" cy="${-h * .44}" r="${s * .028}" fill="${INK}"/><path d="M${h * .7} ${-h * .3} l${s * .07} ${s * .07} l${s * .07} ${-s * .07} l${s * .07} ${s * .07}" fill="none" stroke="#fff" stroke-width="4.5"/><ellipse cx="${-h * .08}" cy="${h * .18}" rx="${s * .17}" ry="${s * .22}" fill="${c2}" opacity=".5"/><circle cx="${-h * .55}" cy="${-h * .18}" r="${s * .07}" fill="${c2}" opacity=".75"/><circle cx="${-h * .28}" cy="${-h * .42}" r="${s * .055}" fill="${c2}" opacity=".75"/><circle cx="${h * .18}" cy="${-h * .3}" r="${s * .06}" fill="${c2}" opacity=".75"/><circle cx="${-h * .62}" cy="${h * .3}" r="${s * .05}" fill="${c2}" opacity=".75"/><path d="M${h * .34} ${h * .75} v${-s * .2} M${-h * .34} ${h * .75} v${-s * .18}" stroke="${INK}" stroke-width="4.5"/>`;
    case 'bone': return `<g fill="${c}" ${st}><rect x="${-h * .72}" y="${-s * .11}" width="${s * .72}" height="${s * .22}" rx="${s * .1}"/><circle cx="${-h * .78}" cy="${-s * .16}" r="${s * .17}"/><circle cx="${-h * .78}" cy="${s * .16}" r="${s * .17}"/><circle cx="${h * .78}" cy="${-s * .16}" r="${s * .17}"/><circle cx="${h * .78}" cy="${s * .16}" r="${s * .17}"/></g>`;
    case 'skull': return `<path d="M${-h * .8} ${h * .25} Q${-h * .95} ${-h * .85} 0 ${-h * .9} Q${h * .95} ${-h * .85} ${h * .8} ${h * .25} L${h * .45} ${h * .25} L${h * .45} ${h * .8} L${-h * .45} ${h * .8} L${-h * .45} ${h * .25} Z" fill="${c}" ${st}/><circle cx="${-s * .19}" cy="${-s * .05}" r="${s * .14}" fill="${INK}"/><circle cx="${s * .19}" cy="${-s * .05}" r="${s * .14}" fill="${INK}"/><path d="M0 ${s * .12} l${s * .09} ${s * .16} h${-s * .18} Z" fill="${INK}"/><path d="M${-s * .24} ${h * .8} v${-s * .2} M0 ${h * .8} v${-s * .2} M${s * .24} ${h * .8} v${-s * .2}" stroke="${INK}" stroke-width="4"/>`;
    case 'leaf': return `<path d="M0 ${-h} Q${h} ${-h * .3} ${h * .55} ${h * .55} Q${h * .2} ${h} 0 ${h} Q${-h * .2} ${h} ${-h * .55} ${h * .55} Q${-h} ${-h * .3} 0 ${-h} Z" fill="${c}" ${st}/><path d="M0 ${-h * .85} L0 ${h * .9} M0 ${-h * .3} L${h * .5} ${-h * .55} M0 ${h * .15} L${-h * .5} ${-h * .1}" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'plant': return `<path d="M${-h * .55} ${h * .25} h${s * .55} l${-s * .09} ${h * .72} h${-s * .37} Z" fill="${c2}" ${st}/><path d="M0 ${h * .3} Q${-h * .85} ${-h * .2} ${-h * .7} ${-h * .85} Q${-h * .15} ${-h * .55} 0 ${h * .1} Q${h * .15} ${-h * .95} ${h * .55} ${-h} Q${h * .8} ${-h * .25} 0 ${h * .3} Q${h * .95} ${-h * .05} ${h * .95} ${-h * .6} Q${h * .4} ${-h * .35} 0 ${h * .3}" fill="${c}" ${st}/>`;
    case 'tree': return `<rect x="${-s * .09}" y="${h * .1}" width="${s * .18}" height="${h * .9}" rx="6" fill="#7a4a21" ${st}/><circle cx="${-h * .45}" cy="${-h * .25}" r="${s * .3}" fill="${c}" ${st}/><circle cx="${h * .45}" cy="${-h * .25}" r="${s * .3}" fill="${c}" ${st}/><circle cx="0" cy="${-h * .62}" r="${s * .36}" fill="${c}" ${st}/><circle cx="${-s * .22}" cy="${-s * .3}" r="${s * .07}" fill="${c2}"/><circle cx="${s * .26}" cy="${-s * .42}" r="${s * .07}" fill="${c2}"/><circle cx="${s * .05}" cy="${-s * .12}" r="${s * .07}" fill="${c2}"/><circle cx="${-s * .38}" cy="${-s * .08}" r="${s * .09}" fill="#000" opacity=".14"/><circle cx="${s * .34}" cy="${-s * .16}" r="${s * .1}" fill="#000" opacity=".14"/><circle cx="${-s * .1}" cy="${-s * .52}" r="${s * .09}" fill="#fff" opacity=".16"/><circle cx="${s * .14}" cy="${-s * .3}" r="${s * .08}" fill="#fff" opacity=".16"/><circle cx="${-s * .3}" cy="${-s * .44}" r="${s * .06}" fill="${c2}"/><circle cx="${s * .4}" cy="${-s * .34}" r="${s * .06}" fill="${c2}"/>`;
    case 'vase': return `<path d="M${-h * .42} ${-h} h${s * .42} l${-s * .08} ${s * .22} Q${h * .85} ${-h * .1} ${h * .62} ${h * .55} Q${h * .45} ${h} 0 ${h} Q${-h * .45} ${h} ${-h * .62} ${h * .55} Q${-h * .85} ${-h * .1} ${-h * .34} ${-h * .78} Z" fill="${c}" ${st}/><path d="M${-h * .68} ${h * .05} Q0 ${h * .38} ${h * .68} ${h * .05}" fill="none" stroke="${c2}" stroke-width="6"/><circle cx="0" cy="${-h * .28}" r="${s * .11}" fill="${c2}"/>`;
    case 'jar': return `<rect x="${-h * .72}" y="${-h * .62}" width="${s * .72}" height="${s * .95}" rx="${s * .16}" fill="${c}" ${st}/><rect x="${-h * .5}" y="${-h}" width="${s * .5}" height="${s * .24}" rx="5" fill="${c2}" ${st}/><circle cx="0" cy="${h * .18}" r="${s * .17}" fill="${c2}" opacity=".85"/><path d="M${-h * .72} ${-h * .05} h${s * .72}" stroke="${INK}" stroke-width="3.5"/>`;
    case 'bottle': return `<path d="M${-h * .22} ${-h} h${s * .22} v${s * .3} Q${h * .62} ${-h * .25} ${h * .62} ${h * .35} Q${h * .62} ${h} 0 ${h} Q${-h * .62} ${h} ${-h * .62} ${h * .35} Q${-h * .62} ${-h * .25} ${-h * .22} ${-h * .4} Z" fill="${c}" ${st}/><rect x="${-h * .45}" y="${h * .02}" width="${s * .45}" height="${s * .34}" rx="4" fill="${c2}"/><rect x="${-h * .26}" y="${-h * 1.08}" width="${s * .26}" height="${s * .14}" rx="3" fill="#8a5a2b" ${st}/>`;
    case 'book': return `<rect x="${-h * .68}" y="${-h}" width="${s * .68}" height="${s}" rx="5" fill="${c}" ${st}/><rect x="${-h * .68}" y="${-h}" width="${s * .16}" height="${s}" fill="${c2}"/><rect x="${-h * .28}" y="${-h * .62}" width="${s * .42}" height="${s * .3}" rx="3" fill="#fff7e6" opacity=".9"/>`;
    case 'column': return `<rect x="${-h * .62}" y="${-h}" width="${s * .62}" height="${s * .16}" rx="4" fill="${c2}" ${st}/><rect x="${-h * .45}" y="${-h * .84}" width="${s * .45}" height="${s * .72}" fill="${c}" ${st}/><path d="M${-h * .2} ${-h * .84} v${s * .72} M${h * .2} ${-h * .84} v${s * .72}" stroke="${INK}" stroke-width="3.5"/><rect x="${-h * .62}" y="${h * .84}" width="${s * .62}" height="${s * .16}" rx="4" fill="${c2}" ${st}/>`;
    case 'lamp': return `<path d="M0 ${-h * 1.15} v${s * .32}" stroke="${INK}" stroke-width="5"/><path d="M${-h * .38} ${-h * .83} h${s * .38} l${s * .2} ${s * .48} h${-s * .78} Z" fill="${c}" ${st}/><circle cx="0" cy="${h * .28}" r="${s * .3}" fill="${c2}" opacity=".45"/><circle cx="0" cy="${h * .12}" r="${s * .13}" fill="#fff3b0" ${st}/>`;
    case 'banner': return `<path d="M${-h * .72} ${-s * .3} L${-h * .3} ${-s * .58} M${h * .72} ${-s * .3} L${h * .3} ${-s * .58}" stroke="${INK}" stroke-width="4.5" stroke-dasharray="7 6" stroke-linecap="round"/><circle cx="${-h * .3}" cy="${-s * .58}" r="6" fill="${c2}" ${st}/><circle cx="${h * .3}" cy="${-s * .58}" r="6" fill="${c2}" ${st}/><rect x="${-h}" y="${-s * .3}" width="${s}" height="${s * .6}" rx="10" fill="${c}" ${st}/><rect x="${-h + 7}" y="${-s * .3 + 7}" width="${s - 14}" height="${s * .6 - 14}" rx="7" fill="none" stroke="${c2}" stroke-width="3.5" opacity=".65"/><circle cx="${-h + 14}" cy="${-s * .3 + 14}" r="4" fill="${c2}"/><circle cx="${h - 14}" cy="${-s * .3 + 14}" r="4" fill="${c2}"/><circle cx="${-h + 14}" cy="${s * .3 - 14}" r="4" fill="${c2}"/><circle cx="${h - 14}" cy="${s * .3 - 14}" r="4" fill="${c2}"/>${p.t ? `<text x="0" y="${s * .13}" text-anchor="middle" font-size="${Math.min(s * .34, s * 1.14 / p.t.length)}" font-weight="900" letter-spacing="1" fill="${c2}" font-family="Trebuchet MS, Verdana, sans-serif">${p.t}</text>` : ''}`;
    case 'sign': return `<circle r="${h}" fill="${c}" ${st}/><circle r="${h * .78}" fill="none" stroke="${c2}" stroke-width="4"/>${p.t ? `<text x="0" y="${s * .19}" text-anchor="middle" font-size="${s * .52}" font-weight="900" fill="${c2}" font-family="Trebuchet MS, Verdana, sans-serif">${p.t}</text>` : ''}`;
    case 'clock': return `<circle r="${h}" fill="${c}" ${st}/><circle r="${h * .8}" fill="#fff7e6"/><path d="M0 0 L0 ${-h * .58} M0 0 L${h * .45} ${h * .2}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle r="${s * .07}" fill="${c2}"/><path d="M0 ${-h * .8} v${s * .1} M0 ${h * .8} v${-s * .1} M${-h * .8} 0 h${s * .1} M${h * .8} 0 h${-s * .1}" stroke="${INK}" stroke-width="4"/>`;
    case 'shell': return `<path d="M0 ${h * .85} L${-h} ${-h * .25} Q${-h * .55} ${-h} 0 ${-h} Q${h * .55} ${-h} ${h} ${-h * .25} Z" fill="${c}" ${st}/><path d="M0 ${h * .85} L${-h * .55} ${-h * .72} M0 ${h * .85} L0 ${-h} M0 ${h * .85} L${h * .55} ${-h * .72}" stroke="${c2}" stroke-width="4.5" fill="none"/>`;
    case 'coral': return `<path d="M0 ${h} V${-h * .2} M0 ${h * .25} Q${-h * .8} ${h * .1} ${-h * .75} ${-h * .7} M0 ${-h * .05} Q${h * .85} ${-h * .2} ${h * .7} ${-h} M0 ${h * .55} Q${h * .7} ${h * .5} ${h * .85} ${-h * .05}" fill="none" stroke="${c}" stroke-width="${s * .17}" stroke-linecap="round"/><path d="M0 ${h} V${-h * .2} M0 ${h * .25} Q${-h * .8} ${h * .1} ${-h * .75} ${-h * .7} M0 ${-h * .05} Q${h * .85} ${-h * .2} ${h * .7} ${-h}" fill="none" stroke="${INK}" stroke-width="${s * .17 + 7}" stroke-linecap="round" opacity=".0"/><circle cx="${-h * .75}" cy="${-h * .7}" r="${s * .1}" fill="${c2}"/><circle cx="${h * .7}" cy="${-h}" r="${s * .1}" fill="${c2}"/><circle cx="0" cy="${-h * .2}" r="${s * .1}" fill="${c2}"/>`;
    case 'wave': return `<path d="M${-h} ${h * .45} Q${-h * .5} ${-h * .75} 0 ${h * .1} Q${h * .5} ${-h * .75} ${h} ${h * .45} L${h} ${h * .8} L${-h} ${h * .8} Z" fill="${c}" ${st}/><path d="M${-h * .6} ${h * .32} Q${-h * .3} ${-h * .2} 0 ${h * .28} Q${h * .3} ${-h * .2} ${h * .6} ${h * .32}" fill="none" stroke="${c2}" stroke-width="5"/>`;
    case 'bubble': return `<circle r="${h}" fill="${c}" opacity=".5" ${st}/><circle cx="${-s * .16}" cy="${-s * .18}" r="${s * .13}" fill="#fff" opacity=".9"/>`;
    case 'rock': return `<path d="M${-h} ${h * .7} L${-h * .65} ${-h * .35} L${-h * .1} ${-h * .8} L${h * .6} ${-h * .45} L${h} ${h * .7} Z" fill="${c}" ${st}/><path d="M${-h * .1} ${-h * .8} L${h * .05} ${h * .7} M${-h * .65} ${-h * .35} L${h * .6} ${-h * .45}" stroke="${c2}" stroke-width="4" fill="none"/>`;
    case 'pyramid': return `<path d="M0 ${-h} L${h} ${h * .85} L${-h} ${h * .85} Z" fill="${c}" ${st}/><path d="M0 ${-h} L${h} ${h * .85} L0 ${h * .85} Z" fill="${c2}" opacity=".45"/><path d="M${-h * .72} ${h * .52} h${s * .72} M${-h * .5} ${h * .12} h${s * .5} M${-h * .3} ${-h * .3} h${s * .3} M${-h * .58} ${h * .52} v${-s * .2} M${-h * .18} ${h * .12} v${-s * .21} M${h * .3} ${h * .52} v${-s * .2} M${h * .14} ${-h * .3} v${-s * .2}" stroke="${INK}" stroke-width="3.5" opacity=".4" fill="none"/><path d="M${-s * .09} ${h * .85} v${-s * .24} q0 ${-s * .1} ${s * .09} ${-s * .1} q${s * .09} 0 ${s * .09} ${s * .1} v${s * .24} Z" fill="#451a03" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="${h * .66}" r="${s * .035}" fill="#ffd60a"/>`;
    case 'scarab': return `<ellipse rx="${h * .62}" ry="${h * .8}" fill="${c}" ${st}/><path d="M0 ${-h * .8} V${h * .8} M${-h * .62} ${-h * .25} Q0 ${h * .05} ${h * .62} ${-h * .25}" fill="none" stroke="${c2}" stroke-width="4.5"/><path d="M${-h * .55} ${-h * .4} l${-h * .45} ${-h * .3} M${-h * .62} ${h * .1} h${-h * .42} M${-h * .5} ${h * .55} l${-h * .4} ${h * .35} M${h * .55} ${-h * .4} l${h * .45} ${-h * .3} M${h * .62} ${h * .1} h${h * .42} M${h * .5} ${h * .55} l${h * .4} ${h * .35}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="${-h * .92}" r="${s * .13}" fill="${c2}" ${st}/>`;
    case 'ankh': return `<ellipse cx="0" cy="${-h * .55}" rx="${h * .42}" ry="${h * .48}" fill="none" stroke="${c}" stroke-width="${s * .17}"/><path d="M0 ${-h * .1} V${h} M${-h * .72} ${h * .12} H${h * .72}" stroke="${c}" stroke-width="${s * .17}" stroke-linecap="round"/><ellipse cx="0" cy="${-h * .55}" rx="${h * .42}" ry="${h * .48}" fill="none" stroke="${INK}" stroke-width="3" opacity=".35"/>`;
    case 'eye': return `<path d="M${-h} 0 Q0 ${-h * 1.05} ${h} 0 Q0 ${h * 1.05} ${-h} 0 Z" fill="#fff7e6" ${st}/><circle r="${s * .24}" fill="${c}" ${st}/><circle r="${s * .11}" fill="${INK}"/><path d="M${-h * .7} ${-h * .55} Q0 ${-h * 1.15} ${h * .7} ${-h * .55}" fill="none" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>`;
    case 'crown': return `<path d="M${-h} ${h * .7} L${-h * .85} ${-h * .55} L${-h * .3} ${h * .05} L0 ${-h * .85} L${h * .3} ${h * .05} L${h * .85} ${-h * .55} L${h} ${h * .7} Z" fill="${c}" ${st}/><rect x="${-h}" y="${h * .55}" width="${s}" height="${s * .2}" rx="5" fill="${c2}" ${st}/><circle cx="0" cy="${h * .28}" r="${s * .11}" fill="#ef476f" stroke="${INK}" stroke-width="3"/><circle cx="${-h * .55}" cy="${h * .35}" r="${s * .08}" fill="#06d6a0"/><circle cx="${h * .55}" cy="${h * .35}" r="${s * .08}" fill="#118ab2"/>`;
    case 'key': return `<circle cx="${-h * .55}" cy="0" r="${h * .45}" fill="none" stroke="${c}" stroke-width="${s * .16}"/><path d="M${-h * .15} 0 H${h} M${h * .62} 0 v${h * .5} M${h} 0 v${h * .68}" stroke="${c}" stroke-width="${s * .16}" stroke-linecap="round"/><circle cx="${-h * .55}" cy="0" r="${h * .45}" fill="none" stroke="${INK}" stroke-width="3" opacity=".3"/>`;
    case 'vault': return `<circle r="${h}" fill="${c}" ${st}/><circle r="${h * .78}" fill="${c2}" ${st}/><circle r="${h * .34}" fill="${c}" ${st}/>${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<circle cx="${Math.cos(r) * h * .56}" cy="${Math.sin(r) * h * .56}" r="${s * .055}" fill="#ffd60a" stroke="${INK}" stroke-width="3"/>`; }).join('')}<path d="M${-h * .34} 0 H${h * .34} M0 ${-h * .34} V${h * .34}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    case 'cup': return `<path d="M${-h * .72} ${-h * .55} h${s * .72} l${-s * .1} ${s * .78} q${-s * .02} ${h * .45} ${-h * .52} ${h * .45} q${-h * .5} 0 ${-h * .52} ${-h * .45} Z" fill="${c}" ${st}/><path d="M${h * .72} ${-h * .35} q${h * .55} ${h * .12} 0 ${h * .72}" fill="none" stroke="${INK}" stroke-width="6"/><path d="M${-h * .72} ${-h * .55} h${s * .72}" stroke="${c2}" stroke-width="8"/><path d="M${-h * .25} ${-h * .85} q${s * .12} ${-s * .16} 0 ${-s * .3} M${h * .25} ${-h * .85} q${s * .12} ${-s * .16} 0 ${-s * .3}" fill="none" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>`;
    case 'table': return `<rect x="${-h}" y="${-h * .35}" width="${s}" height="${s * .14}" rx="6" fill="${c}" ${st}/><path d="M${-h * .78} ${-h * .2} L${-h * .62} ${h} M${h * .78} ${-h * .2} L${h * .62} ${h}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${-h} ${-h * .35} h${s}" stroke="${c2}" stroke-width="5"/>`;
    case 'chair': return `<rect x="${-h * .55}" y="${-h}" width="${s * .55}" height="${s * .72}" rx="8" fill="${c}" ${st}/><rect x="${-h * .68}" y="${-h * .22}" width="${s * .68}" height="${s * .15}" rx="5" fill="${c2}" ${st}/><path d="M${-h * .5} ${-h * .05} V${h} M${h * .5} ${-h * .05} V${h}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
    case 'umbrella': return `<path d="M${-h} ${h * .25} Q${-h * .6} ${-h} 0 ${-h} Q${h * .6} ${-h} ${h} ${h * .25} Q${h * .66} ${-h * .02} ${h * .33} ${h * .25} Q0 ${-h * .02} ${-h * .33} ${h * .25} Q${-h * .66} ${-h * .02} ${-h} ${h * .25} Z" fill="${c}" ${st}/><path d="M0 ${-h} L${-h * .33} ${h * .25} M0 ${-h} L${h * .33} ${h * .25}" stroke="${c2}" stroke-width="4.5" fill="none"/><path d="M0 ${h * .1} V${h * .85} q0 ${h * .3} ${-h * .3} ${h * .22}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    case 'sun': return `<g stroke="${c}" stroke-width="${s * .13}" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<line x1="${Math.cos(r) * h * .62}" y1="${Math.sin(r) * h * .62}" x2="${Math.cos(r) * h}" y2="${Math.sin(r) * h}"/>`; }).join('')}</g><circle r="${h * .58}" fill="${c}" ${st}/><circle cx="${-s * .13}" cy="${-s * .06}" r="${s * .05}" fill="${INK}"/><circle cx="${s * .13}" cy="${-s * .06}" r="${s * .05}" fill="${INK}"/><path d="M${-s * .15} ${s * .1} Q0 ${s * .24} ${s * .15} ${s * .1}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    case 'moon': return `<path d="M${h * .65} ${-h * .85} Q${-h * .55} ${-h * .35} ${-h * .55} ${h * .25} Q${-h * .55} ${h * .9} ${h * .65} ${h * .95} Q${-h * .05} ${h * .55} ${-h * .05} 0 Q${-h * .05} ${-h * .55} ${h * .65} ${-h * .85} Z" fill="${c}" ${st}/>`;
    case 'cloud': return `<path d="M${-h * .75} ${h * .55} Q${-h * 1.05} ${-h * .1} ${-h * .45} ${-h * .28} Q${-h * .3} ${-h * .9} ${h * .25} ${-h * .8} Q${h * .85} ${-h * .75} ${h * .8} ${-h * .1} Q${h * 1.05} ${h * .4} ${h * .6} ${h * .55} Z" fill="${c}" ${st}/>`;
    case 'flag': return `<path d="M${-h * .7} ${-h} V${h}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${-h * .7} ${-h} h${s * .95} l${-s * .28} ${s * .26} l${s * .28} ${s * .26} h${-s * .95} Z" fill="${c}" ${st}/><circle cx="${-h * .28}" cy="${-h * .48}" r="${s * .11}" fill="${c2}"/>`;
    case 'statue': return `<circle cx="0" cy="${-h * .72}" r="${s * .2}" fill="${c}" ${st}/><path d="M${-h * .42} ${h * .55} Q${-h * .5} ${-h * .3} 0 ${-h * .42} Q${h * .5} ${-h * .3} ${h * .42} ${h * .55} Z" fill="${c}" ${st}/><path d="M${-h * .3} ${-h * .15} Q0 ${h * .2} ${h * .3} ${-h * .15}" fill="none" stroke="${c2}" stroke-width="6"/><rect x="${-h * .62}" y="${h * .55}" width="${s * .62}" height="${s * .22}" rx="5" fill="${c2}" ${st}/>`;
    case 'butterfly': return `<ellipse cx="${-h * .52}" cy="${-h * .3}" rx="${h * .52}" ry="${h * .38}" fill="${c}" ${st} transform="rotate(-28 ${-h * .52} ${-h * .3})"/><ellipse cx="${h * .52}" cy="${-h * .3}" rx="${h * .52}" ry="${h * .38}" fill="${c}" ${st} transform="rotate(28 ${h * .52} ${-h * .3})"/><ellipse cx="${-h * .45}" cy="${h * .38}" rx="${h * .42}" ry="${h * .3}" fill="${c2}" ${st} transform="rotate(24 ${-h * .45} ${h * .38})"/><ellipse cx="${h * .45}" cy="${h * .38}" rx="${h * .42}" ry="${h * .3}" fill="${c2}" ${st} transform="rotate(-24 ${h * .45} ${h * .38})"/><ellipse rx="${s * .09}" ry="${h * .72}" fill="${INK}"/><circle cy="${-h * .78}" r="${s * .11}" fill="${INK}"/><path d="M0 ${-h * .85} q${-h * .4} ${-h * .35} ${-h * .62} ${-h * .3} M0 ${-h * .85} q${h * .4} ${-h * .35} ${h * .62} ${-h * .3}" fill="none" stroke="${INK}" stroke-width="4"/>`;
    case 'frog': return `<ellipse rx="${h * .85}" ry="${h * .62}" fill="${c}" ${st}/><circle cx="${-h * .45}" cy="${-h * .55}" r="${s * .17}" fill="${c}" ${st}/><circle cx="${h * .45}" cy="${-h * .55}" r="${s * .17}" fill="${c}" ${st}/><circle cx="${-h * .45}" cy="${-h * .58}" r="${s * .07}" fill="${INK}"/><circle cx="${h * .45}" cy="${-h * .58}" r="${s * .07}" fill="${INK}"/><path d="M${-h * .4} ${h * .12} Q0 ${h * .5} ${h * .4} ${h * .12}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="${-h * .62}" cy="${h * .18}" r="${s * .1}" fill="${c2}" opacity=".8"/><circle cx="${h * .62}" cy="${h * .18}" r="${s * .1}" fill="${c2}" opacity=".8"/>`;
    case 'parrot': return `<path d="M0 ${-h * .85} Q${h * .72} ${-h * .6} ${h * .6} ${h * .05} L${h * .3} ${h} L${-h * .05} ${h * .35} Q${-h * .65} ${h * .1} ${-h * .55} ${-h * .4} Q${-h * .45} ${-h * .85} 0 ${-h * .85} Z" fill="${c}" ${st}/><path d="M${-h * .3} ${-h * .25} Q${h * .25} ${-h * .35} ${h * .3} ${h * .3} Q${-h * .05} ${h * .45} ${-h * .3} ${h * .1} Z" fill="${c2}"/><path d="M${h * .42} ${-h * .62} q${h * .5} ${h * .1} ${h * .28} ${h * .48} q${-h * .35} ${-h * .05} ${-h * .42} ${-h * .3} Z" fill="#ffd60a" ${st}/><circle cx="${h * .28}" cy="${-h * .58}" r="${s * .07}" fill="${INK}"/>`;
    case 'snake': return `<path d="M${-h * .8} ${h * .7} Q${-h * .9} ${-h * .1} ${-h * .1} ${-h * .05} Q${h * .75} 0 ${h * .55} ${-h * .55}" fill="none" stroke="${c}" stroke-width="${s * .2}" stroke-linecap="round"/><path d="M${-h * .8} ${h * .7} Q${-h * .9} ${-h * .1} ${-h * .1} ${-h * .05} Q${h * .75} 0 ${h * .55} ${-h * .55}" fill="none" stroke="${c2}" stroke-width="${s * .07}" stroke-dasharray="${s * .14} ${s * .16}" stroke-linecap="round"/><circle cx="${h * .58}" cy="${-h * .6}" r="${s * .15}" fill="${c}" ${st}/><circle cx="${h * .62}" cy="${-h * .64}" r="${s * .045}" fill="${INK}"/><path d="M${h * .72} ${-h * .58} h${s * .18} m0 0 l${s * .08} ${-s * .07} m${-s * .08} ${s * .07} l${s * .08} ${s * .07}" stroke="#ef476f" stroke-width="4" fill="none"/>`;
    case 'shelf': return `<rect x="${-h}" y="${-s * .07}" width="${s}" height="${s * .14}" rx="5" fill="${c}" ${st}/><path d="M${-h * .8} ${s * .07} l${s * .1} ${s * .2} M${h * .8} ${s * .07} l${-s * .1} ${s * .2}" stroke="${INK}" stroke-width="6"/>`;
    case 'crate': return `<rect x="${-h}" y="${-h * .8}" width="${s}" height="${s * .8}" rx="6" fill="${c}" ${st}/><path d="M${-h} ${-h * .8} L${h} ${h * .8} M${h} ${-h * .8} L${-h} ${h * .8}" stroke="${c2}" stroke-width="5"/><rect x="${-h}" y="${-h * .8}" width="${s}" height="${s * .8}" rx="6" fill="none" ${st}/>`;
    case 'rope': return `<circle r="${h * .8}" fill="none" stroke="${c}" stroke-width="${s * .16}"/><circle r="${h * .45}" fill="none" stroke="${c2}" stroke-width="${s * .12}"/>`;
    case 'telescope': return `<g transform="rotate(-24)"><rect x="${-h}" y="${-s * .14}" width="${s * .92}" height="${s * .28}" rx="${s * .1}" fill="${c}" ${st}/><rect x="${h * .72}" y="${-s * .19}" width="${s * .2}" height="${s * .38}" rx="5" fill="${c2}" ${st}/><rect x="${-h * .35}" y="${-s * .18}" width="${s * .14}" height="${s * .36}" fill="${c2}"/></g><path d="M${-s * .05} ${s * .12} L${-h * .55} ${h} M${-s * .05} ${s * .12} L${h * .5} ${h} M${-s * .05} ${s * .12} V${h}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    default: return `<circle r="${h}" fill="${c}" ${st}/>`;
  }
}

function starPath(s) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? s / 2 : s / 4.4;
    const a = -Math.PI / 2 + i * Math.PI / 5;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}

// ------------------------------------------------------------- prop help
// Compact prop factory used by the scene files.
export function prop(id, k, x, y, s, c, c2, extra) {
  return Object.assign({ id, k, x, y, s, c, c2 }, extra || {});
}

// A row of small props (shelf jars, tray gems, books…) — the clusters that
// hide single changed items. Deterministic: colours cycle the given list.
export function row(prefix, k, x0, y, n, dx, s, colors, c2) {
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push(prop(`${prefix}${i + 1}`, k, x0 + i * dx, y, s, colors[i % colors.length], c2));
  }
  return out;
}

// ------------------------------------------------------- difference data
// Scene files declare diffs as short specs; this resolves each to a centre
// point + hit radius so engine/hud never need to know prop internals.
//   {t:'color', id, c}        prop recoloured in AFTER
//   {t:'missing', id}         prop gone in AFTER
//   {t:'extra', add:prop}     prop only exists in AFTER
//   {t:'moved', id, dx, dy}   prop shifted in AFTER
//   {t:'flip', id}            prop mirrored in AFTER
//   {t:'text', id, text}      number/word changed in AFTER
// Any spec may carry artifact:true for the room's golden artifact.
export function makeDiffs(props, specs) {
  const byId = new Map(props.map(p => [p.id, p]));
  return specs.map((spec, i) => {
    const target = spec.add || byId.get(spec.id);
    if (!target) throw new Error(`diff ${i}: unknown prop ${spec.id}`);
    const cx = spec.t === 'moved' ? target.x + spec.dx / 2 : target.x;
    const cy = spec.t === 'moved' ? target.y + spec.dy / 2 : target.y;
    return { ...spec, idx: i, x: cx, y: cy, r: Math.max(46, target.s * 0.85) };
  });
}

// Props for the AFTER panel: originals with every thief change applied.
export function afterProps(scene) {
  const byId = new Map(scene.props.map(p => [p.id, { ...p }]));
  for (const d of scene.diffs) {
    if (d.t === 'extra') { byId.set(d.add.id, { ...d.add }); continue; }
    const p = byId.get(d.id);
    if (!p) continue;
    if (d.t === 'missing') byId.delete(d.id);
    else if (d.t === 'color') { p.c = d.c; if (d.c2) p.c2 = d.c2; }
    else if (d.t === 'moved') { p.x += d.dx; p.y += d.dy; }
    else if (d.t === 'flip') { p.flip = !p.flip; }
    else if (d.t === 'text') { p.t = d.text; }
  }
  // keep original draw order, extras appended where their z hint says
  const order = new Map(scene.props.map((p, i) => [p.id, i]));
  return [...byId.values()].sort((a, b) =>
    (a.z ?? order.get(a.id) ?? 999) - (b.z ?? order.get(b.id) ?? 999));
}

// -------------------------------------------------------------- rendering
// Scenery is drawn under the props and is identical in both panels: each room
// gets its own architecture (pyramid + columns, round vault door, fossil hall,
// water + coral floor, canopy + trunks, awning + counter) plus the furniture
// the props actually sit on — shelf boards with brackets, cabinets, tables,
// ledges, rails and wall mounts — so nothing floats in icon soup.
const board = (x, y, w, c = '#8a5a2b', t = 16) =>
  `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="${t}" rx="5" fill="${c}" stroke="${INK}" stroke-width="4"/>` +
  `<rect x="${x - w / 2 + 5}" y="${y + 3}" width="${w - 10}" height="4" rx="2" fill="#ffffff" opacity=".35"/>` +
  `<path d="M${x - w / 2 + 16} ${y + t} v24 l22 -24 M${x + w / 2 - 16} ${y + t} v24 l-22 -24" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
const legs = (x, y, w, floorY, c = '#5b3a1a') =>
  `<rect x="${x - w / 2 + 12}" y="${y}" width="14" height="${floorY - y}" fill="${c}" stroke="${INK}" stroke-width="3.5"/>` +
  `<rect x="${x + w / 2 - 26}" y="${y}" width="14" height="${floorY - y}" fill="${c}" stroke="${INK}" stroke-width="3.5"/>`;
const cabinet = (x, y, w, h, c, fill) =>
  `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${c}" stroke-width="9"/>` +
  `<rect x="${x - w / 2 + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" rx="7" fill="none" stroke="${INK}" stroke-width="3" opacity=".45"/>`;
const disc = (x, y, r, fill, op = .3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="3.5" opacity=".4"/>`;
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="11" fill="#000000" opacity=".22"/>`;
const rail = (y, xs, c) =>
  `<path d="M28 ${y} H572" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` +
  xs.map(x => `<path d="M${x} ${y} v20" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('');
const bush = (x, y, r, c) =>
  [[0, 0, 1], [-.75, .25, .68], [.75, .25, .68], [-.35, -.45, .62], [.4, -.4, .58]]
    .map(([dx, dy, k]) => `<circle cx="${x + dx * r}" cy="${y + dy * r}" r="${r * k}" fill="${c}"/>`).join('');
const planks = (pal, y0 = 566) => {
  let s = `<rect y="${y0}" width="${VIEW_W}" height="${VIEW_H - y0}" fill="${pal.floor}"/>`;
  for (let i = 0; i < 8; i++) s += `<rect x="${i * 76 - 8}" y="${y0}" width="72" height="${VIEW_H - y0}" fill="${i % 2 ? pal.floor : pal.floor2}" opacity=".85"/>`;
  for (let y = y0 + 28; y < VIEW_H; y += 28) s += `<path d="M0 ${y} H${VIEW_W}" stroke="${INK}" stroke-width="3" opacity=".35"/>`;
  return s + `<rect y="${y0 - 10}" width="${VIEW_W}" height="14" fill="${pal.trim}" stroke="${INK}" stroke-width="3.5"/>`;
};
const rug = pal =>
  `<ellipse cx="300" cy="634" rx="198" ry="32" fill="${pal.rug}" stroke="${INK}" stroke-width="4"/>` +
  `<ellipse cx="300" cy="634" rx="148" ry="21" fill="none" stroke="${pal.trim}" stroke-width="4" stroke-dasharray="12 9"/>`;

function scenery(scene) {
  const pal = scene.palette;
  switch (scene.id) {
    case 'dino': return `
      <path d="M84 566 V224 Q84 84 300 84 Q516 84 516 224 V566" fill="${pal.arch}" opacity=".34"/>
      <path d="M84 566 V224 Q84 84 300 84 Q516 84 516 224 V566" fill="none" stroke="${pal.trim}" stroke-width="7" opacity=".8"/>
      ${[26, 574].map(x => `<rect x="${x - 15}" y="128" width="30" height="438" fill="#0b4f4a" stroke="${INK}" stroke-width="4"/><rect x="${x - 21}" y="112" width="42" height="22" rx="5" fill="${pal.trim}" stroke="${INK}" stroke-width="4"/>`).join('')}
      ${bush(28, 26, 52, '#065f46')}${bush(572, 26, 52, '#065f46')}${bush(110, 2, 40, '#047857')}${bush(490, 2, 40, '#047857')}
      <g fill="none" stroke="#fff3d6" stroke-width="11" opacity=".3" stroke-linecap="round">
        <path d="M138 316 Q300 196 462 316"/>
        ${[196, 248, 300, 352, 404].map(x => `<path d="M${x} ${252 - Math.abs(300 - x) * .28} q-26 66 0 128"/>`).join('')}
      </g>
      ${rail(140, [94, 196, 404, 506], pal.trim)}
      <path d="M168 236 Q300 282 432 236" fill="none" stroke="${INK}" stroke-width="4.5"/>
      ${disc(94, 292, 36, pal.trim, .35)}${disc(506, 292, 36, pal.trim, .35)}
      ${cabinet(102, 306, 192, 196, '#8a5a2b', 'rgba(4,47,46,.55)')}${cabinet(498, 306, 192, 196, '#8a5a2b', 'rgba(4,47,46,.55)')}
      ${board(102, 356, 184)}${board(102, 466, 184)}${board(498, 356, 184)}${board(498, 466, 184)}
      ${legs(102, 502, 184, 566)}${legs(498, 502, 184, 566)}
      <rect x="118" y="546" width="364" height="20" rx="6" fill="#4c1d95" stroke="${INK}" stroke-width="4"/>
      ${planks(pal)}${rug(pal)}
      ${shadow(66, 656, 52)}${shadow(300, 658, 120)}${shadow(540, 656, 52)}`;
    case 'ocean': return `
      ${[60, 210, 360, 500].map(x => `<polygon points="${x},0 ${x + 54},0 ${x - 44},470 ${x - 98},470" fill="#ffffff" opacity=".07"/>`).join('')}
      <path d="M0 34 Q50 6 100 34 T200 34 T300 34 T400 34 T500 34 T600 34 V0 H0 Z" fill="#7dd3fc" opacity=".8"/>
      ${[92, 508].map(x => `<circle cx="${x}" cy="188" r="54" fill="#082f49" stroke="#e9c46a" stroke-width="11"/><circle cx="${x}" cy="188" r="54" fill="none" stroke="${INK}" stroke-width="3.5"/>` +
        [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<circle cx="${x + Math.cos(r) * 54}" cy="${188 + Math.sin(r) * 54}" r="5" fill="${INK}"/>`; }).join('')).join('')}
      ${disc(300, 186, 38, '#ffd60a', .3)}
      ${[34, 566].map(x => `<path d="M${x} 566 q-24 -70 0 -140 q24 -70 0 -140" fill="none" stroke="#0f766e" stroke-width="16" stroke-linecap="round" opacity=".75"/>`).join('')}
      ${[[150, 150], [448, 140], [240, 96], [368, 104], [120, 470], [486, 466]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#e0f2fe" opacity=".55"/><circle cx="${x + 22}" cy="${y + 30}" r="5" fill="#e0f2fe" opacity=".45"/>`).join('')}
      <ellipse cx="300" cy="502" rx="196" ry="20" fill="#bae6fd" opacity=".14"/>
      ${board(300, 532, 316, '#64748b', 18)}${legs(300, 550, 300, 600, '#475569')}
      <path d="M0 592 Q110 556 230 588 T460 584 T600 592 V680 H0 Z" fill="#e9c46a"/>
      <path d="M0 592 Q110 556 230 588 T460 584 T600 592" fill="none" stroke="${INK}" stroke-width="4"/>
      ${[[70, 632], [180, 652], [300, 640], [420, 654], [530, 634], [240, 622], [368, 620]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#b45309" opacity=".55"/>`).join('')}
      ${shadow(104, 652, 40)}${shadow(300, 654, 86)}${shadow(500, 652, 40)}`;
    case 'egypt': return `
      <rect width="${VIEW_W}" height="46" fill="#451a03"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 50 + 8} 36 L${i * 50 + 25} 12 L${i * 50 + 42} 36 Z" fill="${i % 2 ? '#ffd60a' : '#d97706'}"/><circle cx="${i * 50 + 25}" cy="40" r="3.5" fill="#ffd60a"/>`).join('')}
      <path d="M-30 470 L130 250 L290 470 Z" fill="#b45309" opacity=".42"/>
      <path d="M310 470 L470 250 L630 470 Z" fill="#b45309" opacity=".42"/>
      ${[50, 550].map(x => `<rect x="${x - 27}" y="150" width="54" height="416" fill="#e9c46a" stroke="${INK}" stroke-width="4"/><path d="M${x - 12} 150 V566 M${x + 12} 150 V566" stroke="#b45309" stroke-width="5"/><rect x="${x - 36}" y="128" width="72" height="26" rx="6" fill="#b45309" stroke="${INK}" stroke-width="4"/><rect x="${x - 36}" y="540" width="72" height="26" rx="6" fill="#b45309" stroke="${INK}" stroke-width="4"/>`).join('')}
      ${disc(300, 196, 64, '#ffd60a', .38)}${disc(196, 196, 46, '#451a03', .35)}${disc(404, 196, 46, '#451a03', .35)}
      ${rail(142, [96, 504], pal.trim)}
      ${disc(140, 282, 38, pal.trim, .3)}${disc(460, 282, 38, pal.trim, .3)}${disc(44, 282, 27, pal.trim, .3)}${disc(556, 282, 27, pal.trim, .3)}
      ${disc(202, 336, 40, '#451a03', .28)}${disc(398, 336, 40, '#451a03', .28)}
      ${cabinet(150, 402, 196, 92, '#8a5a2b', 'rgba(69,26,3,.5)')}${cabinet(450, 402, 196, 92, '#8a5a2b', 'rgba(69,26,3,.5)')}
      ${board(150, 466, 188)}${board(450, 466, 188)}
      ${legs(150, 494, 188, 566, '#5b3a1a')}${legs(450, 494, 188, 566, '#5b3a1a')}
      ${board(300, 510, 312, '#b45309', 18)}
      <rect x="128" y="552" width="344" height="18" rx="6" fill="#7c2d12" stroke="${INK}" stroke-width="4"/>
      <path d="M0 596 Q120 562 260 592 T520 588 T600 596 V680 H0 Z" fill="#d97706"/>
      <path d="M0 596 Q120 562 260 592 T520 588 T600 596" fill="none" stroke="${INK}" stroke-width="4"/>
      ${[[80, 640], [210, 656], [330, 644], [460, 656], [545, 638]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="8" fill="#92400e" opacity=".6"/>`).join('')}
      ${shadow(84, 636, 48)}${shadow(300, 660, 110)}${shadow(520, 636, 48)}`;
    case 'gems': return `
      ${[100, 200, 400, 500].map(x => `<path d="M${x} 0 V566" stroke="#ffffff" stroke-width="4" opacity=".12"/>`).join('')}
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 52 + 26}" cy="24" r="5" fill="#94a3b8" opacity=".8"/><circle cx="${i * 52 + 26}" cy="542" r="5" fill="#94a3b8" opacity=".55"/>`).join('')}
      <circle cx="300" cy="368" r="182" fill="#1e293b" stroke="#94a3b8" stroke-width="15"/>
      <circle cx="300" cy="368" r="182" fill="none" stroke="${INK}" stroke-width="4"/>
      <circle cx="300" cy="368" r="162" fill="none" stroke="#ffd60a" stroke-width="5" stroke-dasharray="16 12" opacity=".85"/>
      ${[150, 210].map(y => `<rect x="104" y="${y + 120}" width="34" height="52" rx="8" fill="#64748b" stroke="${INK}" stroke-width="4"/>`).join('')}
      <path d="M28 138 Q300 176 572 138" fill="none" stroke="${INK}" stroke-width="4.5"/>
      ${disc(196, 196, 38, pal.trim, .3)}${disc(404, 196, 38, pal.trim, .3)}
      ${disc(196, 300, 32, pal.trim, .28)}${disc(404, 300, 32, pal.trim, .28)}
      ${board(108, 340, 156, '#581c87')}${board(492, 340, 156, '#581c87')}
      ${board(108, 430, 156, '#581c87')}${board(492, 430, 156, '#581c87')}
      ${cabinet(118, 408, 192, 74, '#581c87', 'rgba(23,15,61,.55)')}${cabinet(482, 408, 192, 74, '#581c87', 'rgba(23,15,61,.55)')}
      ${board(118, 468, 184, '#581c87')}${board(482, 468, 184, '#581c87')}
      ${legs(118, 482, 184, 566, '#3b0764')}${legs(482, 482, 184, 566, '#3b0764')}
      ${board(300, 542, 476, '#581c87', 20)}${legs(300, 562, 440, 612, '#3b0764')}
      ${planks(pal)}${rug(pal)}
      ${shadow(158, 660, 54)}${shadow(444, 660, 54)}`;
    case 'jungle': return `
      ${[20, 110, 205, 300, 395, 490, 580].map((x, i) => bush(x, -6, 62, i % 2 ? '#15803d' : '#16a34a')).join('')}
      ${[58, 168, 432, 542].map((x, i) => `<path d="M${x} 34 q${i % 2 ? 22 : -22} 90 0 180 q${i % 2 ? -18 : 18} 60 0 118" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>` +
        [90, 160, 235, 305].map(y => `<ellipse cx="${x + (i % 2 ? 14 : -14)}" cy="${y}" rx="17" ry="9" fill="#4ade80" transform="rotate(${i % 2 ? 32 : -32} ${x} ${y})"/>`).join('')).join('')}
      ${[26, 574].map(x => `<rect x="${x - 19}" y="70" width="38" height="496" fill="#713f12" stroke="${INK}" stroke-width="4"/><path d="M${x - 8} 90 V550 M${x + 9} 90 V550" stroke="#451a03" stroke-width="5"/>`).join('')}
      <rect x="266" y="372" width="60" height="230" fill="#713f12" stroke="${INK}" stroke-width="4"/>
      ${disc(96, 192, 50, '#ffd60a', .3)}
      ${[196, 404].map(x => `<rect x="${x - 8}" y="232" width="16" height="150" fill="#713f12" stroke="${INK}" stroke-width="3.5"/>`).join('')}
      <rect x="496" y="218" width="16" height="132" fill="#713f12" stroke="${INK}" stroke-width="3.5"/>
      <path d="M392 332 Q472 314 548 338" fill="none" stroke="#713f12" stroke-width="13" stroke-linecap="round"/>
      <path d="M52 340 Q120 322 188 342 M412 392 Q480 376 548 394" fill="none" stroke="#713f12" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="252" cy="284" rx="40" ry="14" fill="#713f12" stroke="${INK}" stroke-width="4"/>
      ${[108, 492].map(x => `<rect x="${x - 88}" y="392" width="176" height="92" rx="10" fill="rgba(4,21,10,.5)" stroke="#713f12" stroke-width="8"/>` +
        [-60, -20, 20, 60].map(d => `<path d="M${x + d - 34} 484 L${x + d + 34} 392 M${x + d - 34} 392 L${x + d + 34} 484" stroke="#a16207" stroke-width="4" opacity=".65"/>`).join('')).join('')}
      <rect x="262" y="500" width="76" height="82" rx="10" fill="#713f12" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="300" cy="504" rx="38" ry="11" fill="#e9c46a" stroke="${INK}" stroke-width="3.5"/>
      <ellipse cx="208" cy="508" rx="66" ry="18" fill="#166534"/><ellipse cx="430" cy="516" rx="72" ry="18" fill="#166534"/>
      ${planks(pal)}
      <rect x="26" y="580" width="548" height="28" rx="13" fill="#451a03" stroke="${INK}" stroke-width="4"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${48 + i * 40} 582 q4 -18 10 -22 M${56 + i * 40} 582 q-2 -16 -9 -21" stroke="#4ade80" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
      ${bush(52, 566, 40, '#14532d')}${bush(548, 566, 40, '#14532d')}
      ${shadow(66, 662, 52)}${shadow(300, 664, 96)}${shadow(536, 662, 52)}`;
    case 'cafe': return `
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 60}" y="0" width="60" height="58" fill="${i % 2 ? '#fff7e6' : '#ef476f'}"/><circle cx="${i * 60 + 30}" cy="58" r="30" fill="${i % 2 ? '#fff7e6' : '#ef476f'}"/>`).join('')}
      <path d="M0 58 ${Array.from({ length: 10 }, (_, i) => `a30 30 0 0 0 60 0`).join(' ')}" fill="none" stroke="${INK}" stroke-width="4"/>
      ${[196, 404].map(x => `<path d="M${x - 62} 316 V196 Q${x - 62} 138 ${x} 138 Q${x + 62} 138 ${x + 62} 196 V316 Z" fill="#1e3a5f" opacity=".62" stroke="#fbbf24" stroke-width="7"/><path d="M${x} 142 V316 M${x - 62} 228 H${x + 62}" stroke="#fbbf24" stroke-width="5" opacity=".8"/>`).join('')}
      ${disc(96, 210, 38, pal.trim, .3)}${disc(504, 210, 38, pal.trim, .3)}
      <path d="M36 260 Q300 312 564 260" fill="none" stroke="${INK}" stroke-width="5"/>
      ${board(300, 414, 580, '#8a5a2b', 15)}
      <path d="M24 452 H576 M24 492 H576" stroke="#fbbf24" stroke-width="7"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${44 + i * 40} 430 V512" stroke="${INK}" stroke-width="6" opacity=".75"/>`).join('')}
      ${planks(pal)}
      <ellipse cx="300" cy="640" rx="210" ry="30" fill="${pal.rug}" opacity=".55"/>
      ${[56, 548].map(x => `<rect x="${x - 42}" y="640" width="84" height="30" rx="8" fill="#581c87" stroke="${INK}" stroke-width="4"/>`).join('')}
      ${shadow(112, 566, 76)}${shadow(300, 574, 118)}${shadow(488, 566, 76)}`;
    default: return planks(pal) + rug(pal);
  }
}

function backdrop(scene) {
  const pal = scene.palette;
  const stripes = [];
  for (let i = 0; i < 10; i++) {
    stripes.push(`<rect x="${i * 64}" y="0" width="30" height="566" fill="#ffffff" opacity=".045"/>`);
  }
  return `
  <defs>
    <linearGradient id="wall-${scene.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${pal.wall}"/>
      <stop offset="1" stop-color="${pal.wall2}"/>
    </linearGradient>
  </defs>
  <rect width="${VIEW_W}" height="${VIEW_H}" fill="url(#wall-${scene.id})"/>
  ${stripes.join('')}
  ${scenery(scene)}`;
}

function propSVG(p) {
  const flip = p.flip ? ' scale(-1 1)' : '';
  const rot = p.rot ? ` rotate(${p.rot})` : '';
  return `<g transform="translate(${p.x} ${p.y})${rot}${flip}">${shape(p)}</g>`;
}

// state: {found:Set<idx>, newest:idx|null, toast:{idx,text,color}|null,
//         hintIdx:idx|null, wrong:{x,y}|null}
export function renderPanel(el, scene, side, state) {
  const props = side === 'after' ? afterProps(scene) : scene.props;
  let svg = `<svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
  svg += backdrop(scene);
  svg += props.map(propSVG).join('');

  // hint quadrant (thick pulsing yellow outline over one quarter)
  if (state.hintIdx != null) {
    const d = scene.diffs[state.hintIdx];
    const qx = d.x < VIEW_W / 2 ? 8 : VIEW_W / 2 + 4;
    const qy = d.y < VIEW_H / 2 ? 8 : VIEW_H / 2 + 4;
    svg += `<rect class="hint-quad" x="${qx}" y="${qy}" width="${VIEW_W / 2 - 12}" height="${VIEW_H / 2 - 12}" rx="18">
      <animate attributeName="opacity" values="1;.35;1" dur=".6s" repeatCount="indefinite"/></rect>`;
    if (side === 'after') {
      svg += `<text class="toast-text" x="${qx + 16}" y="${qy + 40}" font-size="29" fill="#ffd60a">HINT −5s</text>`;
    }
  }

  // found markers on BOTH panels
  for (const idx of state.found) {
    const d = scene.diffs[idx];
    const r = Math.max(34, Math.min(52, d.r - 6));
    svg += `<g>
      <circle class="marker-ring" cx="${d.x}" cy="${d.y}" r="${r}"/>
      <circle class="marker-ring-inner" cx="${d.x}" cy="${d.y}" r="${r - 8}"/>
      <circle class="marker-check" cx="${d.x + r * .72}" cy="${d.y - r * .72}" r="17"/>
      <path class="marker-check-path" d="M${d.x + r * .72 - 9} ${d.y - r * .72} l7 8 l12 -15"/>
    </g>`;
  }

  // floating score toast on the newest find
  if (state.toast && side === state.toast.side) {
    const d = scene.diffs[state.toast.idx];
    const ty = Math.max(56, d.y - 66);
    const tx = Math.max(84, Math.min(VIEW_W - 84, d.x));
    svg += `<text class="toast-text" x="${tx}" y="${ty}" text-anchor="middle" font-size="46" fill="${state.toast.color || '#06d6a0'}">${state.toast.text}</text>`;
  }

  // wrong-click red X + penalty
  if (state.wrong && side === state.wrong.side) {
    const { x, y } = state.wrong;
    svg += `<g>
      <path class="wrong-x" d="M${x - 26} ${y - 26} L${x + 26} ${y + 26} M${x + 26} ${y - 26} L${x - 26} ${y + 26}"/>
      <text class="toast-text" x="${x}" y="${Math.max(48, y - 44)}" text-anchor="middle" font-size="42" fill="#ff2e2e">−3s</text>
    </g>`;
  }

  svg += '</svg>';
  el.innerHTML = svg;
}

// Convert a mouse event on a panel element into scene coordinates,
// accounting for the slice-crop of preserveAspectRatio.
export function clickToScene(el, evt) {
  const rect = el.getBoundingClientRect();
  const scale = Math.max(rect.width / VIEW_W, rect.height / VIEW_H);
  const drawnW = VIEW_W * scale, drawnH = VIEW_H * scale;
  const offX = (rect.width - drawnW) / 2, offY = (rect.height - drawnH) / 2;
  return {
    x: (evt.clientX - rect.left - offX) / scale,
    y: (evt.clientY - rect.top - offY) / scale,
  };
}

// Nearest unfound difference within its generous hit radius, else null.
export function diffAt(scene, found, x, y) {
  let best = null, bestDist = Infinity;
  for (const d of scene.diffs) {
    if (found.has(d.idx)) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  return best;
}
