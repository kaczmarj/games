'use strict';
/* The cats from Cat-doku: one drawing, eight coats, and faces for each mood.
   Copied from cat-doku/index.html so both games look the same. */
// Every cat is drawn from one template. Coats change the colors and markings;
// faces are parts (data-part) that a mood switches on and off.
const COATS = {
  ginger:    { name: 'Ginger', fur: '#f4a259', stripe: '#d9762f', paw: '#ffd6a6', pawLine: '#d9762f', ear: '#ffb4b4', iris: '#3b2416',
               lid: '#3b2416', mouth: '#5a3522', brow: '#a85a22', nose: '#e86a7a', whisker: '#8a5535', blush: '#ff8f8f' },
  midnight:  { name: 'Midnight', fur: '#36313d', paw: '#4b4554', pawLine: '#211d27', ear: '#d97f90', iris: '#d6e65a', slit: '#16131a',
               lid: '#d9d2e3', mouth: '#e9e1ee', brow: '#e9e1ee', nose: '#e98a9a', whisker: '#cfc8d8', blush: '#ff8fa8' },
  smokey:    { name: 'Smokey', fur: '#a7afb9', stripe: '#7d8691', paw: '#e8ecf0', pawLine: '#7d8691', ear: '#f3a9b5', iris: '#7cc46a', slit: '#243028',
               lid: '#2f3640', mouth: '#3c434c', brow: '#555e69', nose: '#e98a9a', whisker: '#555e69', blush: '#ff9aa8' },
  siamese:   { name: 'Siamese', fur: '#f6ecdd', mask: '#6b4a3a', earFur: '#6b4a3a', ear: '#c98f84', paw: '#6b4a3a', pawLine: '#4a3226', tail: '#6b4a3a',
               iris: '#5aa9e6', slit: '#1d2a38', lid: '#f6ecdd', lidFur: '#6b4a3a', mouth: '#f6ecdd', brow: '#6b4a3a', nose: '#3a2418', whisker: '#8a6a58', blush: '#ff9aa8' },
  calico:    { name: 'Calico', fur: '#fffaf2', outline: '#e6d2bf', patchA: '#f4a259', patchB: '#3a3232', earL: '#f4a259', earR: '#3a3232', ear: '#ffb4b4',
               paw: '#fffaf2', pawLine: '#d9b89c', tail: '#f4a259', iris: '#d99a2b', slit: '#2a1d12', lid: '#3b2416', mouth: '#5a3522', brow: '#8a6a58',
               nose: '#e86a7a', whisker: '#b49580', blush: '#ff8f8f' },
  tuxedo:    { name: 'Tuxedo', fur: '#2f2c33', bib: '#fffaf5', paw: '#fffaf5', pawLine: '#cfc6be', ear: '#e98a9a', iris: '#9ad46a', slit: '#16131a',
               lid: '#e9e1ee', mouth: '#5a3a3a', brow: '#e9e1ee', nose: '#e98a9a', whisker: '#d9d2e3', blush: '#ff8fa8' },
  snowball:  { name: 'Snowball', fur: '#fffdf9', outline: '#e6d8cc', tail: '#eee2d6', paw: '#ffffff', pawLine: '#dccbbd', ear: '#ffbfc8', iris: '#6fb4e8', iris2: '#e8b04a', slit: '#2a2a35',
               lid: '#6b5a50', mouth: '#6b5a50', brow: '#b8a89c', nose: '#ff9aae', whisker: '#c8b8ac', blush: '#ffa0b4' },
  bubblegum: { name: 'Bubblegum', fur: '#f8b9cf', stripe: '#ee93b5', paw: '#ffe3ee', pawLine: '#e27aa2', ear: '#fff0f6', iris: '#4b2a5a',
               lid: '#6a2f4f', mouth: '#7a3456', brow: '#c4588a', nose: '#e2557f', whisker: '#c4588a', blush: '#ff6f9a' },
  // Four more coats, for the cats that teach medical Polish.
  cocoa:     { name: 'Cocoa', fur: '#8a5a44', stripe: '#6b4231', paw: '#c99a80', pawLine: '#6b4231', ear: '#eba9a4', iris: '#f0c14b', slit: '#2a1a12',
               lid: '#2f1b12', mouth: '#2f1b12', brow: '#4a2c1f', nose: '#f0a0a4', whisker: '#e0c3b2', blush: '#ff9a8f' },
  tabby:     { name: 'Tabby', fur: '#c7a77d', stripe: '#7a5b3c', paw: '#f3e3c8', pawLine: '#8f6e4b', ear: '#f3aeb0', iris: '#5fae6b', slit: '#1f2a1c',
               lid: '#4a3522', mouth: '#4a3522', brow: '#6d4f33', nose: '#d9707c', whisker: '#7d6144', blush: '#ff9a8f' },
  cream:     { name: 'Cream', fur: '#fbe3bd', stripe: '#efc993', outline: '#e3bf8c', paw: '#fff6e6', pawLine: '#d9b078', ear: '#ffb9b4', iris: '#4fb39a', slit: '#17332c',
               lid: '#6b4a2c', mouth: '#6b4a2c', brow: '#b98a55', nose: '#e9828c', whisker: '#c39a6b', blush: '#ff9d96' },
  lilac:     { name: 'Lilac', fur: '#c9bbdc', stripe: '#a593c2', paw: '#efe8f7', pawLine: '#9a87b8', ear: '#f7b3c4', iris: '#e0a63a', slit: '#2a2036',
               lid: '#4a3d5e', mouth: '#4a3d5e', brow: '#7c6a9c', nose: '#e0708c', whisker: '#7c6a9c', blush: '#ff92b0' },
  // The cat that teaches the names of the cases.
  apple:     { name: 'Apple', fur: '#b9d99a', stripe: '#8fbb6d', paw: '#eaf5dc', pawLine: '#7ea75d', ear: '#f7b7b0', iris: '#e8a13c', slit: '#22301a',
               lid: '#3c5230', mouth: '#3c5230', brow: '#66894c', nose: '#e2707a', whisker: '#66894c', blush: '#ff9f9a' },
  // The cat that teaches numbers.
  sky:       { name: 'Sky', fur: '#9ccbe6', stripe: '#6ba6c9', paw: '#e3f3fb', pawLine: '#5f9abd', ear: '#f7b3bf', iris: '#f0b840', slit: '#1c2c38',
               lid: '#2b4a5e', mouth: '#2b4a5e', brow: '#4b7f9f', nose: '#e5707f', whisker: '#4b7f9f', blush: '#ff97a6' },
  // The cat that teaches months and seasons.
  sunny:     { name: 'Sunny', fur: '#f8d94f', stripe: '#e3b124', paw: '#fff3b8', pawLine: '#cf9f1e', ear: '#ffb9a3', iris: '#3f9b6c', slit: '#1c2e22',
               lid: '#5e4710', mouth: '#5e4710', brow: '#a67c14', nose: '#e8707a', whisker: '#a67c14', blush: '#ff9a80' },
  // The cats that teach food words. The snowball and calico cats help them.
  berry:     { name: 'Berry', fur: '#e98aa8', stripe: '#c95f86', paw: '#ffdce6', pawLine: '#bb5279', ear: '#ffd0da', iris: '#5b8f3e', slit: '#2a1a24',
               lid: '#6e2744', mouth: '#6e2744', brow: '#a8406a', nose: '#b52f58', whisker: '#a8406a', blush: '#ff5f8a' },
  pea:       { name: 'Pea', fur: '#6fb07a', stripe: '#4b8a58', paw: '#d3ecd2', pawLine: '#447f50', ear: '#f5b9b0', iris: '#ffd35c', slit: '#16281b',
               lid: '#1f4229', mouth: '#1f4229', brow: '#356b41', nose: '#e8747e', whisker: '#356b41', blush: '#ff9f9a' },
  brick:     { name: 'Brick', fur: '#c4614a', stripe: '#994231', paw: '#f0b9a5', pawLine: '#8f3d2d', ear: '#f7b7a8', iris: '#ffd873', slit: '#2c140e',
               lid: '#4d1c12', mouth: '#4d1c12', brow: '#7c3021', nose: '#f39a94', whisker: '#7c3021', blush: '#ff8b7c' },
  crust:     { name: 'Crust', fur: '#dba765', stripe: '#a8692f', earFur: '#a8692f', tail: '#a8692f', paw: '#f9e3bd', pawLine: '#a8692f', ear: '#f7bfa8', iris: '#5a86c4', slit: '#1d2433',
               lid: '#5a3515', mouth: '#5a3515', brow: '#8a5523', nose: '#d9626c', whisker: '#8a5523', blush: '#ff9a80' },
  cinnamon:  { name: 'Cinnamon', fur: '#a8714b', bib: '#f6e6d2', paw: '#f6e6d2', pawLine: '#85553a', ear: '#eeb3a4', iris: '#8fcf8a', slit: '#1f2a1c',
               lid: '#3f2415', mouth: '#5a3522', brow: '#5f3a24', nose: '#d9707c', whisker: '#d8bda4', blush: '#ff9a8f' },
  mint:      { name: 'Mint', fur: '#a5e0d0', stripe: '#6fbfab', paw: '#e6f8f3', pawLine: '#5dab98', ear: '#ffc0d2', iris: '#c0588f', slit: '#2f1a2a',
               lid: '#23564a', mouth: '#23564a', brow: '#438f7e', nose: '#ee7fa0', whisker: '#438f7e', blush: '#ff9ab8' },
};

let catUid = 0;
function catSVG(key) {
  const c = COATS[key] || COATS.ginger, id = 'cat' + (++catUid);
  const line = c.outline ? ` stroke="${c.outline}" stroke-width="2"` : '';
  const ear = (side, color) => side < 0
    ? `<g class="earL"><path d="M26 50 L30 6 L62 30 Z" fill="${color}"${line}/><path d="M33 40 L35 16 L53 31 Z" fill="${c.ear}"/></g>`
    : `<g class="earR"><path d="M114 50 L110 6 L78 30 Z" fill="${color}"${line}/><path d="M107 40 L105 16 L87 31 Z" fill="${c.ear}"/></g>`;
  const eye = (x, iris) => `<g class="blink"><ellipse cx="${x}" cy="56" rx="6.5" ry="8.5" fill="${iris}"/>`
    + (c.slit ? `<ellipse cx="${x}" cy="56.5" rx="2.6" ry="6.4" fill="${c.slit}"/>` : '')
    + `<circle cx="${x + 2.5}" cy="52.5" r="2.4" fill="#fff"/></g>`;
  const lid = x => `<path d="M${x - 7.6} 56.5 A7.6 9.6 0 0 1 ${x + 7.6} 56.5 Z" fill="${c.lidFur || c.fur}"/><path d="M${x - 7} 56.5 H${x + 7}" stroke="${c.lid}" stroke-width="3" stroke-linecap="round"/>`;
  const wide = (x, iris) => `<circle cx="${x}" cy="55" r="10" fill="#fff" stroke="${c.lid}" stroke-width="2.5"/><circle cx="${x}" cy="56" r="5.5" fill="${iris}"/><circle cx="${x}" cy="56" r="3" fill="${c.slit || '#3b2416'}"/>`;
  const heart = x => `<path d="M${x} 65 C${x - 8} 59 ${x - 10} 55 ${x - 10} 52 A4.8 4.8 0 0 1 ${x} 50 A4.8 4.8 0 0 1 ${x + 10} 52 C${x + 10} 55 ${x + 8} 59 ${x} 65Z" fill="#ff5a7a"/>`;
  const markings = [
    c.stripe ? `<path d="M70 21 v11 M59 23 l3 9 M81 23 l-3 9 M20 56 l11 2 M20 63 l10 0 M120 56 l-11 2 M120 63 l-10 0" stroke="${c.stripe}" stroke-width="4" stroke-linecap="round"/>` : '',
    c.patchA ? `<path d="M14 40 Q22 16 54 19 Q58 31 51 40 Q36 47 14 49Z" fill="${c.patchA}"/><path d="M88 22 Q112 20 124 46 Q110 52 97 46 Q86 37 88 22Z" fill="${c.patchB}"/>` : '',
    c.mask ? `<ellipse cx="70" cy="68" rx="27" ry="23" fill="${c.mask}" opacity=".9"/><ellipse cx="70" cy="69" rx="33" ry="28" fill="${c.mask}" opacity=".25"/>` : '',
    c.bib ? `<ellipse cx="70" cy="84" rx="27" ry="20" fill="${c.bib}"/><path d="M70 44 Q63 60 64 70 L76 70 Q77 60 70 44Z" fill="${c.bib}"/>` : '',
  ].join('');
  return `
  <defs><clipPath id="${id}"><ellipse cx="70" cy="58" rx="50" ry="38"/></clipPath></defs>
  <g class="body">
  <g class="tail"><path d="M116 88 q24 -4 18 -30 q-3 -12 7 -16" fill="none" stroke="${c.tail || c.fur}" stroke-width="10" stroke-linecap="round"/></g>
  ${ear(-1, c.earL || c.earFur || c.fur)}${ear(1, c.earR || c.earFur || c.fur)}
  <ellipse cx="70" cy="58" rx="50" ry="38" fill="${c.fur}"${line}/>
  <g clip-path="url(#${id})">${markings}</g>
  <circle cx="38" cy="71" r="8" fill="${c.blush}" opacity=".42"/><circle cx="102" cy="71" r="8" fill="${c.blush}" opacity=".42"/>
  <g data-part="bf" fill="none" stroke="${c.brow}" stroke-width="3.4" stroke-linecap="round"><path d="M40 41 l15 5 M100 41 l-15 5"/></g>
  <g data-part="bt" fill="none" stroke="${c.brow}" stroke-width="3.4" stroke-linecap="round"><path d="M41 42 q8 -7 16 -3 M84 44 h14"/></g>
  <g class="look">
    <g data-part="eo">${eye(50, c.iris)}${eye(90, c.iris2 || c.iris)}</g>
    <g data-part="lid">${lid(50)}${lid(90)}</g>
    <g data-part="ew">${wide(50, c.iris)}${wide(90, c.iris2 || c.iris)}</g>
  </g>
  <g data-part="eh" fill="none" stroke="${c.lid}" stroke-width="4" stroke-linecap="round"><path d="M42 59 q8 -11 16 0 M82 59 q8 -11 16 0"/></g>
  <g data-part="es" fill="none" stroke="${c.lid}" stroke-width="4" stroke-linecap="round"><path d="M42 56 q8 7 16 0 M82 56 q8 7 16 0"/></g>
  <g data-part="heart">${heart(50)}${heart(90)}</g>
  <path d="M64.5 65 h11 l-5.5 6.5 z" fill="${c.nose}" stroke="${c.nose}" stroke-width="2" stroke-linejoin="round"/>
  <g data-part="mn" fill="none" stroke="${c.mouth}" stroke-width="2.6" stroke-linecap="round"><path d="M70 72 q-4 7 -10 3 M70 72 q4 7 10 3"/></g>
  <g data-part="mh"><path d="M70 72 v1.5" stroke="${c.mouth}" stroke-width="2.6"/><path d="M60 74 Q70 90 80 74 Z" fill="#8a3434" stroke="${c.mouth}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="70" cy="81" rx="4.5" ry="2.6" fill="#ff8fa0"/></g>
  <g data-part="mf" fill="none" stroke="${c.mouth}" stroke-width="2.6" stroke-linecap="round"><path d="M70 72 v3 M61 81 q9 -8 18 0"/></g>
  <g data-part="mo"><path d="M70 72 v2" stroke="${c.mouth}" stroke-width="2.6"/><ellipse cx="70" cy="80" rx="5.5" ry="6" fill="#8a3434"/></g>
  <g data-part="my"><ellipse cx="70" cy="81" rx="9" ry="11" fill="#8a3434" stroke="${c.mouth}" stroke-width="2"/><ellipse cx="70" cy="87" rx="5.5" ry="3.5" fill="#ff8fa0"/></g>
  <g data-part="mt" fill="none" stroke="${c.mouth}" stroke-width="2.6" stroke-linecap="round"><path d="M70 72 v3 M63 78 q3.5 -3 7 0 t7 0"/></g>
  <g stroke="${c.whisker}" stroke-width="1.8" stroke-linecap="round" opacity=".6"><path d="M30 68 l-24 -5 M30 74 l-24 2 M110 68 l24 -5 M110 74 l24 2"/></g>
  </g>
  <g fill="${c.paw}" stroke="${c.pawLine}" stroke-width="2.2"><ellipse cx="43" cy="93" rx="15" ry="8.5"/><ellipse cx="97" cy="93" rx="15" ry="8.5"/></g>
  <path d="M37 89 v6 M43 88 v7 M49 89 v6 M91 89 v6 M97 88 v7 M103 89 v6" stroke="${c.pawLine}" stroke-width="2" stroke-linecap="round"/>
  <g data-part="zzz" class="zzz" font-weight="900" fill="#8a7bc0"><text x="112" y="26" font-size="13">z</text><text x="122" y="14" font-size="16">z</text><text x="134" y="0" font-size="20">Z</text></g>
  <g data-part="dots" class="dots" fill="#fff" stroke="#d8c7bb" stroke-width="1.5"><circle cx="27" cy="27" r="2.6"/><circle cx="17" cy="17" r="3.8"/>
    <path d="M-14 4 a8 8 0 0 1 8 -10 a9 9 0 0 1 16 -2 a8 8 0 0 1 12 10 a7 7 0 0 1 -6 10 h-24 a7 7 0 0 1 -6 -8z"/><text x="3" y="9" font-size="13" font-weight="900" fill="#8a7bc0" stroke="none" text-anchor="middle">?</text></g>
  <g data-part="hearts" class="hearts" fill="#ff5a7a"><path d="M14 30 c-5 -4 -6 -6 -6 -8 a3 3 0 0 1 6 -1 a3 3 0 0 1 6 1 c0 2 -1 4 -6 8z"/><path d="M126 24 c-5 -4 -6 -6 -6 -8 a3 3 0 0 1 6 -1 a3 3 0 0 1 6 1 c0 2 -1 4 -6 8z"/></g>`;
}

// Which face parts each mood shows.
const MOODS = {
  idle: 'eo mn', smile: 'eo mh', happy: 'eh mh', love: 'heart mh hearts', frown: 'eo bf mf', shock: 'ew mo',
  yawn: 'es my', sleep: 'es mn zzz', drowsy: 'eo lid mn', think: 'eo bt mt dots', smug: 'eo lid mh',
};
function setMood(svg, mood) {
  if (svg.dataset.mood === mood) return;
  svg.dataset.mood = mood;
  const on = new Set(MOODS[mood].split(' '));
  svg.querySelectorAll('[data-part]').forEach(el => el.classList.toggle('on', on.has(el.dataset.part)));
}
function drawCat(svg, key = svg.dataset.coat || 'ginger') {
  const mood = svg.dataset.mood || svg.dataset.start || 'idle';
  svg.innerHTML = catSVG(key); delete svg.dataset.mood; setMood(svg, mood);
}
// Points a cat's eyes at a spot on the screen, or straight ahead when there is none.
function gaze(svg, x, y) {
  const look = svg.querySelector('.look'); if (!look) return;
  let dx = 0, dy = 0;
  if (x != null) {
    const r = svg.getBoundingClientRect();
    const vx = x - (r.left + r.width / 2), vy = y - (r.top + r.height * .56), d = Math.hypot(vx, vy) || 1;
    const k = Math.min(1, d / (r.width * 1.2));
    dx = vx / d * 3.6 * k; dy = vy / d * 2.8 * k;
  }
  look.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
}
