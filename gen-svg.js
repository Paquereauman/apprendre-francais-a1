// Génère la bannière et les 17 illustrations de chapitre en SVG (style flat, mascotte baguette).
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'svg');

const C = {
  bread: '#ffb347', breadDark: '#f29a32', breadLight: '#ffd28a', score: '#ffd994', arm: '#e8892c',
  blue: '#1f5fd1', blueDark: '#174ba8', red: '#ff4b4b', redDark: '#d93636', navy: '#22304a',
  ink: '#2d2d2d', white: '#ffffff', green: '#58cc02', greenDark: '#46a302', gold: '#ffc800',
  goldDark: '#e6a800', sky: '#dff1ff', pink: '#ff7f8f', grey: '#e8e8e8', wood: '#a0673a',
};

let uid = 0;

// ---------- mascotte ----------
const ARMS = {
  L: {
    down: 'M-82 30 Q-116 60 -108 100',
    up: 'M-82 20 Q-130 -10 -128 -70',
    out: 'M-82 30 Q-130 40 -142 10',
  },
  R: {
    down: 'M82 30 Q116 60 108 100',
    wave: 'M84 20 Q130 -6 132 -64',
    out: 'M84 30 Q130 40 142 10',
  },
};
const HAND = { L: { down: [-108, 100], up: [-128, -70], out: [-142, 10] }, R: { down: [108, 100], wave: [132, -64], out: [142, 10] } };

function mascot({ x = 300, y = 345, s = 1, rot = -6, L = 'down', R = 'wave', scarf = C.red, scarfDark = C.redDark,
  hat = true, shirt = true, eyes = 'open', mouth = 'smile', holdR = '', holdL = '', glasses = false, extra = '' } = {}) {
  const id = 'b' + (uid++);
  const arm = (side, pose) => `<path d="${ARMS[side][pose]}" fill="none" stroke="${C.arm}" stroke-width="28" stroke-linecap="round"/>`;
  const hand = (side, pose, item) => {
    if (!item) return '';
    const [hx, hy] = HAND[side][pose];
    return `<g transform="translate(${hx} ${hy})">${item}</g><circle cx="${hx}" cy="${hy}" r="15" fill="${C.arm}"/>`;
  };
  const eyeBlock = eyes === 'happy'
    ? `<path d="M-60 -74 Q-32 -104 -4 -74" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
       <path d="M6 -74 Q34 -104 62 -74" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>`
    : `<ellipse cx="-32" cy="-78" rx="34" ry="40" fill="${C.white}"/><ellipse cx="34" cy="-78" rx="34" ry="40" fill="${C.white}"/>
       <circle cx="-26" cy="-70" r="20" fill="${C.ink}"/><circle cx="40" cy="-70" r="20" fill="${C.ink}"/>
       <circle cx="-19" cy="-79" r="7" fill="${C.white}"/><circle cx="47" cy="-79" r="7" fill="${C.white}"/>
       <circle cx="-32" cy="-62" r="3" fill="${C.white}"/><circle cx="34" cy="-62" r="3" fill="${C.white}"/>`;
  const mouthBlock = mouth === 'open'
    ? `<path d="M-14 -34 Q4 -2 22 -34 Z" fill="#8a2a1a"/><path d="M-6 -20 Q4 -11 14 -20 Q4 -27 -6 -20 Z" fill="#ff7a7a"/>`
    : mouth === 'o'
      ? `<ellipse cx="4" cy="-24" rx="9" ry="11" fill="#8a2a1a"/>`
      : `<path d="M-8 -30 Q4 -14 16 -30 Z" fill="#8a2a1a"/><path d="M-2 -22 Q4 -17 10 -22 Q4 -26 -2 -22 Z" fill="#ff7a7a"/>`;
  const glassesBlock = glasses
    ? `<g fill="none" stroke="${C.ink}" stroke-width="7"><circle cx="-32" cy="-76" r="36" fill="${C.ink}" fill-opacity=".85"/><circle cx="34" cy="-76" r="36" fill="${C.ink}" fill-opacity=".85"/><path d="M4 -78 H-2"/></g>
       <path d="M-48 -92 l14 -8" stroke="${C.white}" stroke-width="6" stroke-linecap="round"/><path d="M18 -92 l14 -8" stroke="${C.white}" stroke-width="6" stroke-linecap="round"/>`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">
  <defs><clipPath id="${id}"><rect x="-92" y="-170" width="184" height="350" rx="92"/></clipPath></defs>
  <rect x="-60" y="160" width="50" height="36" rx="18" fill="${C.navy}"/><rect x="10" y="160" width="50" height="36" rx="18" fill="${C.navy}"/>
  ${arm('L', L)}
  <g clip-path="url(#${id})">
    <rect x="-92" y="-170" width="184" height="350" fill="${C.bread}"/>
    <rect x="44" y="-170" width="60" height="350" fill="${C.breadDark}"/>
    <rect x="-72" y="-130" width="18" height="90" rx="9" fill="${C.breadLight}"/>
    ${shirt ? `<rect x="-92" y="10" width="184" height="104" fill="${C.white}"/>
    <rect x="-92" y="28" width="184" height="12" fill="${C.blue}"/><rect x="-92" y="56" width="184" height="12" fill="${C.blue}"/><rect x="-92" y="84" width="184" height="12" fill="${C.blue}"/>
    <rect x="44" y="10" width="60" height="104" fill="#000" opacity=".07"/>` : `<rect x="-40" y="60" width="80" height="18" rx="9" fill="${C.score}" transform="rotate(-20 0 69)"/>`}
    <rect x="-40" y="128" width="80" height="18" rx="9" fill="${C.score}" transform="rotate(-20 0 137)"/>
  </g>
  ${eyeBlock}
  <ellipse cx="-62" cy="-28" rx="16" ry="10" fill="${C.pink}" opacity=".75"/><ellipse cx="66" cy="-28" rx="16" ry="10" fill="${C.pink}" opacity=".75"/>
  ${mouthBlock}
  ${glassesBlock}
  <path d="M-94 -6 Q0 16 94 -6 V20 Q0 42 -94 20 Z" fill="${scarf}"/>
  <path d="M-94 14 Q0 36 94 14 V20 Q0 42 -94 20 Z" fill="${scarfDark}"/>
  <circle cx="-30" cy="22" r="12" fill="${scarf}"/>
  <path d="M-36 30 L-56 74 L-34 74 L-26 34 Z" fill="${scarf}"/><path d="M-24 30 L-14 70 L4 62 L-18 30 Z" fill="${scarfDark}"/>
  ${hat ? `<path d="M-100 -150 Q-92 -226 0 -226 Q98 -226 104 -154 Q0 -128 -100 -150 Z" fill="${C.blue}"/>
  <path d="M-100 -150 Q0 -128 104 -154 Q104 -142 100 -136 Q0 -114 -96 -134 Q-102 -140 -100 -150 Z" fill="${C.blueDark}"/>
  <path d="M-2 -226 Q4 -250 22 -250" fill="none" stroke="${C.blue}" stroke-width="12" stroke-linecap="round"/>` : ''}
  ${extra}
  ${arm('R', R)}
  ${hand('R', R, holdR)}${hand('L', L, holdL)}
</g>`;
}

// ---------- accessoires ----------
const P = {
  flag: `<g transform="rotate(14)"><rect x="-3" y="-100" width="7" height="110" rx="3.5" fill="${C.wood}"/><rect x="4" y="-98" width="24" height="44" fill="${C.blue}"/><rect x="28" y="-98" width="24" height="44" fill="${C.white}" stroke="${C.grey}"/><rect x="52" y="-98" width="24" height="44" fill="${C.red}"/></g>`,
  pencil: `<g transform="rotate(-35)"><rect x="-8" y="-80" width="16" height="80" fill="${C.gold}"/><rect x="-8" y="-92" width="16" height="14" fill="${C.pink}"/><path d="M-8 0 L8 0 L0 20 Z" fill="#f3d3a3"/><path d="M-3 12 L3 12 L0 20 Z" fill="${C.ink}"/></g>`,
  umbrella: `<g><rect x="-4" y="-150" width="8" height="160" fill="${C.ink}"/><path d="M-120 -140 Q0 -260 120 -140 Q90 -160 60 -140 Q30 -160 0 -140 Q-30 -160 -60 -140 Q-90 -160 -120 -140 Z" fill="${C.red}"/><path d="M-60 -140 Q0 -250 60 -140 Q30 -160 0 -140 Q-30 -160 -60 -140 Z" fill="${C.redDark}" opacity=".35"/></g>`,
  tray: `<g><ellipse cx="0" cy="-6" rx="70" ry="14" fill="#c9ced6"/><ellipse cx="0" cy="-10" rx="70" ry="14" fill="#e3e7ee"/><path d="M-26 -14 Q-6 -60 30 -18 Z" fill="${C.bread}"/><path d="M-10 -24 L4 -48 M8 -22 L18 -40" stroke="${C.breadDark}" stroke-width="6" stroke-linecap="round"/></g>`,
  map: `<g transform="rotate(-8)"><path d="M-10 -70 L30 -60 L70 -70 L70 20 L30 30 L-10 20 Z" fill="#fff5d6"/><path d="M30 -60 V30" stroke="#e5d39a" stroke-width="4"/><path d="M-4 -30 Q20 -50 40 -20 T66 -30" fill="none" stroke="${C.red}" stroke-width="5" stroke-dasharray="8 6"/><circle cx="56" cy="-2" r="7" fill="${C.green}"/></g>`,
  suitcase: `<g transform="translate(-20 30)"><rect x="-10" y="-120" width="8" height="70" fill="${C.ink}"/><rect x="-60" y="-56" width="100" height="120" rx="16" fill="${C.gold}"/><rect x="-60" y="-56" width="100" height="22" rx="10" fill="${C.goldDark}"/><rect x="-40" y="-20" width="12" height="70" rx="6" fill="${C.goldDark}"/><rect x="2" y="-20" width="12" height="70" rx="6" fill="${C.goldDark}"/><circle cx="-36" cy="76" r="9" fill="${C.ink}"/><circle cx="16" cy="76" r="9" fill="${C.ink}"/></g>`,
  racket: `<g transform="rotate(30)"><rect x="-5" y="-40" width="10" height="60" rx="5" fill="${C.ink}"/><ellipse cx="0" cy="-80" rx="34" ry="44" fill="none" stroke="${C.red}" stroke-width="10"/><path d="M-20 -110 V-50 M0 -122 V-38 M20 -110 V-50 M-30 -96 H30 M-34 -80 H34 M-30 -64 H30" stroke="#ddd" stroke-width="3"/></g>`,
  book: `<g transform="rotate(-10)"><path d="M-60 -50 Q-30 -64 0 -50 V20 Q-30 6 -60 20 Z" fill="${C.white}"/><path d="M0 -50 Q30 -64 60 -50 V20 Q30 6 0 20 Z" fill="#f1f1f1"/><path d="M-60 20 Q-30 6 0 20 Q30 6 60 20 V30 Q30 16 0 30 Q-30 16 -60 30 Z" fill="${C.blue}"/><path d="M-48 -34 H-14 M-48 -20 H-14 M-48 -6 H-20 M12 -34 H46 M12 -20 H46" stroke="#c8c8c8" stroke-width="5" stroke-linecap="round"/></g>`,
  thermo: `<g transform="rotate(-60)"><rect x="-6" y="-60" width="12" height="60" rx="6" fill="${C.white}" stroke="#cfd6e0" stroke-width="3"/><rect x="-2" y="-30" width="4" height="30" fill="${C.red}"/><circle cx="0" cy="4" r="10" fill="${C.red}"/></g>`,
  ball: (cx, cy, r = 34) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.white}"/><path d="M${cx} ${cy - r * 0.35} l${r * 0.33} ${r * 0.24} l-${r * 0.13} ${r * 0.4} h-${r * 0.4} l-${r * 0.13} -${r * 0.4} Z" fill="${C.ink}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#d9d9d9" stroke-width="4"/></g>`,
};

// ---------- décor ----------
const sparkle = (x, y, s = 1, c = C.gold) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -18 Q3 -3 18 0 Q3 3 0 18 Q-3 3 -18 0 Q-3 -3 0 -18 Z" fill="${c}"/>`;
const heart = (x, y, s = 1, c = C.red) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 14 C-30 -6 -20 -30 0 -16 C20 -30 30 -6 0 14 Z" fill="${c}"/>`;
const cloud = (x, y, s = 1, c = C.white) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-40" cy="10" r="30"/><circle cx="0" cy="-8" r="40"/><circle cx="42" cy="10" r="28"/><rect x="-70" y="10" width="140" height="30" rx="15"/></g>`;
const bubble = (x, y, inner, c = C.white) => `<g transform="translate(${x} ${y})"><rect x="-50" y="-40" width="100" height="80" rx="24" fill="${c}"/><path d="M-20 36 L-34 62 L0 38 Z" fill="${c}"/>${inner}</g>`;
const floor = (c = '#000') => `<ellipse cx="300" cy="548" rx="150" ry="16" fill="${c}" opacity=".08"/>`;
const bgCircle = (c) => `<circle cx="300" cy="300" r="250" fill="${c}"/>`;
const square = (body, bg = '#ffffff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><rect width="600" height="600" fill="${bg}"/>${body}</svg>\n`;

// ---------- scènes ----------
const S = {};

S['00-banniere'] = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" width="1200" height="500">
<rect width="1200" height="500" fill="${C.sky}"/>
${cloud(230, 90, 1)}${cloud(980, 70, 0.8)}${cloud(620, 60, 0.6)}
<rect y="400" width="1200" height="100" fill="${C.green}"/><rect y="400" width="1200" height="14" fill="${C.greenDark}"/>
<g transform="translate(200 400)">
  <path d="M-90 0 L-14 -300 H14 L90 0 H50 Q0 -90 -50 0 Z" fill="${C.navy}"/>
  <rect x="-70" y="-130" width="140" height="18" rx="6" fill="${C.navy}"/><rect x="-44" y="-220" width="88" height="14" rx="6" fill="${C.navy}"/>
  <rect x="-4" y="-340" width="8" height="44" fill="${C.navy}"/>
</g>
<g transform="translate(1000 400)">
  <rect x="-60" y="-110" width="120" height="110" fill="${C.red}"/><rect x="-24" y="-60" width="48" height="60" rx="24" fill="${C.redDark}"/>
  <path d="M-110 -110 Q0 -90 110 -110 L70 -150 H-70 Z" fill="${C.green}"/>
  <rect x="-44" y="-200" width="88" height="50" fill="${C.red}"/>
  <path d="M-90 -200 Q0 -184 90 -200 L56 -236 H-56 Z" fill="${C.green}"/>
  <rect x="-4" y="-270" width="8" height="40" fill="${C.goldDark}"/><circle cx="0" cy="-272" r="9" fill="${C.gold}"/>
  <g fill="${C.red}"><ellipse cx="-80" cy="-80" rx="14" ry="18"/><ellipse cx="80" cy="-80" rx="14" ry="18"/></g>
  <g fill="${C.gold}"><rect x="-84" y="-100" width="8" height="6"/><rect x="76" y="-100" width="8" height="6"/></g>
</g>
${heart(470, 150, 1.2)}${sparkle(760, 130, 1.3)}${sparkle(420, 300, 0.8, C.blue)}${sparkle(830, 300, 0.9, C.red)}
${mascot({ x: 600, y: 270, s: 0.62, R: 'wave', holdR: P.flag, mouth: 'open' })}
</svg>\n`;

S['01-salutations'] = () => square(`${bgCircle('#fff1d6')}${floor()}
${mascot({ x: 230, y: 330, s: 0.78, R: 'wave', mouth: 'open' })}
<g transform="translate(440 390) scale(1.15)">
  <path d="M-80 60 Q-90 -40 0 -60 Q90 -40 80 60 Z" fill="#fff8ec"/><path d="M-30 -56 Q0 -90 30 -56" fill="#fff8ec"/>
  <path d="M-30 -50 Q-20 -30 -26 -10 M0 -58 V-24 M30 -50 Q20 -30 26 -10" stroke="#ecdcc0" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="-24" cy="6" r="9" fill="${C.ink}"/><circle cx="24" cy="6" r="9" fill="${C.ink}"/><circle cx="-21" cy="3" r="3" fill="#fff"/><circle cx="27" cy="3" r="3" fill="#fff"/>
  <ellipse cx="-44" cy="26" rx="11" ry="7" fill="${C.pink}" opacity=".7"/><ellipse cx="44" cy="26" rx="11" ry="7" fill="${C.pink}" opacity=".7"/>
  <path d="M-8 22 Q0 32 8 22" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
</g>
${bubble(180, 90, heart(0, 0, 1.3))}${bubble(450, 200, sparkle(0, 0, 1.4))}`);

S['02-classe'] = () => square(`${bgCircle('#e3f2ff')}
<rect x="60" y="70" width="480" height="230" rx="18" fill="#2f7d55"/><rect x="60" y="70" width="480" height="230" rx="18" fill="none" stroke="${C.wood}" stroke-width="14"/>
<g stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9">
  <path d="M110 140 q30 -30 60 0 t60 0"/><path d="M110 200 h120"/><circle cx="420" cy="160" r="40"/><path d="M380 250 l40 -30 l40 30"/>
</g>
<rect x="60" y="440" width="480" height="30" rx="10" fill="${C.wood}"/><rect x="90" y="470" width="24" height="80" fill="#8a5530"/><rect x="486" y="470" width="24" height="80" fill="#8a5530"/>
${mascot({ x: 300, y: 330, s: 0.62, L: 'down', R: 'out', holdR: P.pencil, mouth: 'smile' })}
<g transform="translate(410 430)">${P.book}</g>`);

S['03-age-questions'] = () => square(`${bgCircle('#ffe8ec')}${floor()}
<g transform="translate(180 470)">
  <rect x="-80" y="-60" width="160" height="70" rx="14" fill="${C.pink}"/><rect x="-80" y="-60" width="160" height="22" rx="10" fill="#fff"/>
  <rect x="-60" y="-120" width="120" height="64" rx="12" fill="#ffd1dc"/><rect x="-60" y="-120" width="120" height="18" rx="9" fill="#fff"/>
  <g><rect x="-36" y="-160" width="10" height="40" rx="4" fill="${C.blue}"/><rect x="-5" y="-166" width="10" height="46" rx="4" fill="${C.green}"/><rect x="26" y="-160" width="10" height="40" rx="4" fill="${C.red}"/></g>
  <g fill="${C.gold}"><ellipse cx="-31" cy="-170" rx="7" ry="11"/><ellipse cx="0" cy="-176" rx="7" ry="11"/><ellipse cx="31" cy="-170" rx="7" ry="11"/></g>
</g>
<g><path d="M470 300 V420" stroke="#999" stroke-width="3"/><ellipse cx="470" cy="250" rx="42" ry="52" fill="${C.blue}"/>
<path d="M455 228 q15 -20 30 0 q0 18 -15 24 v12" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="470" cy="282" r="6" fill="#fff"/></g>
<g><path d="M540 200 V320" stroke="#999" stroke-width="3"/><ellipse cx="540" cy="160" rx="34" ry="42" fill="${C.red}"/>
<path d="M528 142 q12 -16 24 0 q0 14 -12 19 v10" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="540" cy="186" r="5" fill="#fff"/></g>
${mascot({ x: 340, y: 340, s: 0.66, L: 'up', R: 'down', mouth: 'open' })}
${sparkle(90, 120)}${sparkle(260, 80, 0.7, C.blue)}`);

S['04-famille'] = () => square(`${bgCircle('#e9f8e0')}${floor()}
<path d="M90 300 L190 220 L290 300 V430 H90 Z" fill="#fff" opacity=".9"/><path d="M70 310 L190 200 L310 310" fill="none" stroke="${C.red}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="165" y="350" width="50" height="80" rx="8" fill="${C.wood}"/>
${mascot({ x: 210, y: 380, s: 0.6, R: 'down', L: 'down', scarf: '#9b59ff', scarfDark: '#7b3fe0', hat: false, shirt: false })}
${mascot({ x: 400, y: 360, s: 0.66, R: 'down', L: 'down', mouth: 'open' })}
${mascot({ x: 300, y: 450, s: 0.36, R: 'wave', L: 'up', scarf: C.gold, scarfDark: C.goldDark, hat: false, mouth: 'open' })}
<g transform="translate(500 500)">
  <ellipse cx="0" cy="0" rx="40" ry="26" fill="#d9a066"/><circle cx="36" cy="-24" r="22" fill="#d9a066"/>
  <ellipse cx="48" cy="-44" rx="9" ry="16" fill="#b97d44" transform="rotate(30 48 -44)"/><circle cx="42" cy="-26" r="4" fill="${C.ink}"/><circle cx="56" cy="-20" r="4" fill="${C.ink}"/>
  <path d="M-38 -6 q-20 -20 -10 -30" stroke="#d9a066" stroke-width="9" fill="none" stroke-linecap="round"/>
  <rect x="-30" y="16" width="10" height="18" rx="5" fill="#b97d44"/><rect x="18" y="16" width="10" height="18" rx="5" fill="#b97d44"/>
</g>
${heart(300, 110, 1.4)}`);

S['05-jours-mois'] = () => square(`${bgCircle('#fff4cc')}${floor()}
<g transform="translate(400 280)">
  <rect x="-150" y="-170" width="300" height="300" rx="24" fill="#fff"/><rect x="-150" y="-170" width="300" height="70" rx="24" fill="${C.red}"/><rect x="-150" y="-120" width="300" height="20" fill="${C.red}"/>
  <rect x="-90" y="-190" width="16" height="44" rx="8" fill="${C.navy}"/><rect x="74" y="-190" width="16" height="44" rx="8" fill="${C.navy}"/>
  ${Array.from({ length: 20 }, (_, i) => { const cx = -116 + (i % 5) * 58, cy = -70 + Math.floor(i / 5) * 50; const c = i === 12 ? C.gold : i % 7 === 5 ? '#ffd1d1' : '#eef1f6'; return `<rect x="${cx - 20}" y="${cy - 18}" width="44" height="38" rx="10" fill="${c}"/>`; }).join('')}
  <circle cx="18" cy="54" r="30" fill="none" stroke="${C.red}" stroke-width="7"/>
</g>
${mascot({ x: 170, y: 360, s: 0.66, R: 'out', L: 'down', mouth: 'open' })}
<g transform="translate(90 110)"><circle r="34" fill="${C.gold}"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-60" width="10" height="16" rx="5" fill="${C.gold}" transform="rotate(${i * 45})"/>`).join('')}</g>`);

S['06-heure'] = () => square(`${bgCircle('#e3f2ff')}${floor()}
<g transform="translate(400 230)">
  <circle r="140" fill="${C.blue}"/><circle r="118" fill="#fff"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="-5" y="-108" width="10" height="${i % 3 === 0 ? 24 : 14}" rx="5" fill="${C.navy}" transform="rotate(${i * 30})"/>`).join('')}
  <rect x="-7" y="-70" width="14" height="78" rx="7" fill="${C.navy}" transform="rotate(-60)"/><rect x="-5" y="-96" width="10" height="104" rx="5" fill="${C.red}" transform="rotate(40)"/>
  <circle r="12" fill="${C.navy}"/>
  <circle cx="-110" cy="-110" r="30" fill="${C.red}"/><circle cx="110" cy="-110" r="30" fill="${C.red}"/>
</g>
${mascot({ x: 170, y: 370, s: 0.64, R: 'out', L: 'down', mouth: 'o' })}`);

S['07-meteo'] = () => square(`${bgCircle('#dff1ff')}${floor()}
<g transform="translate(450 140)"><circle r="54" fill="${C.gold}"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-6" y="-88" width="12" height="22" rx="6" fill="${C.gold}" transform="rotate(${i * 45})"/>`).join('')}</g>
${cloud(380, 180, 1.1, '#fff')}${cloud(150, 110, 0.8, '#cfe3f5')}
${Array.from({ length: 10 }, (_, i) => { const x = 100 + (i * 47) % 420, y = 260 + (i * 61) % 160; return `<path d="M${x} ${y} q8 14 0 22 q-8 -8 0 -22 Z" fill="${C.blue}" opacity=".7"/>`; }).join('')}
${mascot({ x: 300, y: 380, s: 0.6, R: 'out', L: 'down', holdR: `<g transform="translate(-60 0)">${P.umbrella}</g>`, mouth: 'open' })}
<ellipse cx="190" cy="540" rx="60" ry="10" fill="${C.blue}" opacity=".35"/>`);

S['08-vetements'] = () => square(`${bgCircle('#f1e8ff')}${floor()}
<rect x="330" y="120" width="12" height="400" fill="${C.navy}"/><rect x="330" y="120" width="230" height="12" rx="6" fill="${C.navy}"/><rect x="548" y="120" width="12" height="400" fill="${C.navy}"/>
<g transform="translate(400 140)"><path d="M0 0 v14 M-36 30 L0 14 L36 30" stroke="#888" stroke-width="5" fill="none"/><path d="M-50 30 H50 L60 70 L40 74 V160 H-40 V74 L-60 70 Z" fill="${C.red}"/></g>
<g transform="translate(492 140)"><path d="M0 0 v14 M-30 30 L0 14 L30 30" stroke="#888" stroke-width="5" fill="none"/><path d="M-30 30 H30 L60 200 H-60 Z" fill="${C.gold}"/><path d="M-30 30 H30 L34 60 H-34 Z" fill="${C.goldDark}"/></g>
<g transform="translate(440 490)"><path d="M-80 0 h50 q10 -30 0 -50 h-30 q-30 30 -20 50 Z" fill="${C.ink}"/><path d="M10 0 h50 q10 -30 0 -50 h-30 q-30 30 -20 50 Z" fill="${C.ink}"/></g>
${mascot({ x: 190, y: 350, s: 0.68, R: 'wave', L: 'down', mouth: 'open' })}
${sparkle(110, 120)}${sparkle(290, 90, 0.7, C.blue)}`);

S['09-description'] = () => square(`${bgCircle('#e9f8e0')}${floor()}
<g transform="translate(420 300)">
  <ellipse rx="110" ry="160" fill="${C.wood}"/><ellipse rx="92" ry="142" fill="#d7ecff"/>
  <path d="M-60 -80 L40 -120 M-70 -30 L60 -90" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>
  <g transform="scale(0.5) translate(0 40)" opacity=".85">${mascot({ x: 0, y: 0, s: 1, rot: 6, R: 'down', L: 'down', mouth: 'smile' })}</g>
  <rect x="-10" y="150" width="20" height="60" fill="${C.wood}"/><rect x="-60" y="200" width="120" height="16" rx="8" fill="${C.wood}"/>
</g>
${mascot({ x: 190, y: 350, s: 0.66, R: 'out', L: 'down', mouth: 'open' })}`);

S['10-maison'] = () => square(`${bgCircle('#fff1d6')}${floor()}
<g transform="translate(380 300)">
  <rect x="-150" y="-60" width="300" height="230" fill="#fff"/><path d="M-180 -50 L0 -190 L180 -50 Z" fill="${C.red}"/><path d="M-180 -50 L0 -190 L180 -50" fill="none" stroke="${C.redDark}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>
  <rect x="80" y="-170" width="40" height="70" fill="${C.wood}"/>
  <rect x="-120" y="-20" width="80" height="70" rx="8" fill="#bde3ff"/><path d="M-80 -20 V50 M-120 15 H-40" stroke="#fff" stroke-width="7"/>
  <rect x="40" y="-20" width="80" height="70" rx="8" fill="#bde3ff"/><path d="M80 -20 V50 M40 15 H120" stroke="#fff" stroke-width="7"/>
  <rect x="-35" y="70" width="70" height="100" rx="10" fill="${C.blue}"/><circle cx="20" cy="124" r="6" fill="${C.gold}"/>
  <rect x="-150" y="160" width="300" height="12" fill="#ddd"/>
</g>
<g transform="translate(560 470)"><rect x="-6" y="0" width="12" height="70" fill="${C.wood}"/><circle cx="0" cy="-10" r="40" fill="${C.green}"/></g>
${mascot({ x: 150, y: 380, s: 0.6, R: 'wave', L: 'down', mouth: 'open' })}`);

S['11-restaurant'] = () => square(`${bgCircle('#ffe8ec')}${floor()}
<g transform="translate(410 430)">
  <rect x="-150" y="-20" width="300" height="24" rx="10" fill="${C.red}"/>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${-150 + i * 50}" y="-20" width="25" height="24" fill="#fff"/>`).join('')}
  <rect x="-130" y="4" width="18" height="110" fill="${C.wood}"/><rect x="112" y="4" width="18" height="110" fill="${C.wood}"/>
  <ellipse cx="-50" cy="-30" rx="60" ry="14" fill="#fff"/><path d="M-80 -36 L-30 -36 L-40 -76 Z" fill="${C.gold}"/><circle cx="-56" cy="-50" r="5" fill="${C.goldDark}"/><circle cx="-44" cy="-62" r="4" fill="${C.goldDark}"/>
  <rect x="50" y="-90" width="40" height="64" rx="10" fill="#d7ecff" opacity=".9"/><rect x="50" y="-60" width="40" height="34" rx="8" fill="${C.gold}" opacity=".8"/>
  <circle cx="130" cy="-44" r="14" fill="${C.red}"/><circle cx="104" cy="-40" r="12" fill="${C.green}"/>
</g>
${mascot({ x: 190, y: 330, s: 0.64, R: 'out', L: 'down', holdR: `<g transform="scale(1.6)">${P.tray}</g>`, mouth: 'open' })}
${sparkle(520, 120)}${heart(80, 150, 1)}`);

S['12-courses'] = () => square(`${bgCircle('#e9f8e0')}${floor()}
<g transform="translate(300 90)">
  <rect x="-260" y="0" width="520" height="70" fill="#fff"/>
  ${Array.from({ length: 8 }, (_, i) => `<rect x="${-260 + i * 65}" y="0" width="33" height="70" fill="${C.green}"/>`).join('')}
  ${Array.from({ length: 8 }, (_, i) => `<path d="M${-260 + i * 65} 70 q16 26 33 0 q16 26 32 0" fill="${i % 2 ? '#fff' : C.green}"/>`).join('')}
</g>
<rect x="320" y="330" width="240" height="40" rx="8" fill="${C.wood}"/>
<g><circle cx="360" cy="310" r="26" fill="${C.red}"/><circle cx="410" cy="306" r="26" fill="#ff8a1f"/><circle cx="460" cy="310" r="26" fill="${C.red}"/><circle cx="510" cy="306" r="26" fill="${C.gold}"/>
<path d="M360 284 q4 -14 14 -16 M460 284 q4 -14 14 -16" stroke="${C.greenDark}" stroke-width="5" fill="none"/></g>
<g transform="translate(470 470)"><path d="M-80 -40 H80 L64 50 H-64 Z" fill="#d9a066"/><path d="M-60 -40 Q0 -120 60 -40" fill="none" stroke="#b97d44" stroke-width="10"/>
<path d="M-70 -10 H70 M-66 20 H66" stroke="#b97d44" stroke-width="6"/><circle cx="-30" cy="-50" r="20" fill="${C.green}"/><path d="M10 -40 q20 -50 40 -10" fill="#ff8a1f"/></g>
${mascot({ x: 190, y: 360, s: 0.64, R: 'down', L: 'down', mouth: 'open' })}`);

S['13-medecin'] = () => square(`${bgCircle('#e3f2ff')}${floor()}
<g transform="translate(440 220)"><circle r="90" fill="#fff"/><rect x="-22" y="-62" width="44" height="124" rx="10" fill="${C.red}"/><rect x="-62" y="-22" width="124" height="44" rx="10" fill="${C.red}"/></g>
<g transform="translate(450 460)"><rect x="-80" y="-50" width="160" height="110" rx="20" fill="${C.red}"/><rect x="-36" y="-76" width="72" height="34" rx="14" fill="none" stroke="${C.redDark}" stroke-width="12"/>
<rect x="-10" y="-26" width="20" height="60" rx="5" fill="#fff"/><rect x="-30" y="-6" width="60" height="20" rx="5" fill="#fff"/></g>
${mascot({ x: 200, y: 360, s: 0.66, R: 'down', L: 'down', mouth: 'o', extra: `<g transform="translate(14 -30)">${P.thermo}</g><rect x="40" y="-120" width="50" height="20" rx="8" fill="#fff" transform="rotate(20 65 -110)"/>` })}`);

S['14-sports'] = () => square(`${bgCircle('#fff4cc')}${floor()}
<rect x="40" y="470" width="520" height="90" rx="20" fill="${C.green}" opacity=".9"/><path d="M300 470 V560" stroke="#fff" stroke-width="6"/><circle cx="300" cy="515" r="30" fill="none" stroke="#fff" stroke-width="6"/>
${mascot({ x: 250, y: 330, s: 0.62, rot: -14, R: 'out', L: 'up', holdR: P.racket, mouth: 'open' })}
${P.ball(430, 470, 38)}
<path d="M480 420 l40 -10 M486 450 l46 0 M480 480 l40 10" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" opacity=".5"/>
${sparkle(500, 150)}${sparkle(110, 140, 0.8, C.red)}`);

S['15-ville'] = () => square(`${bgCircle('#e3f2ff')}
<g fill="#b9cde6"><rect x="70" y="200" width="90" height="300"/><rect x="170" y="140" width="80" height="360"/><rect x="420" y="170" width="110" height="330"/></g>
<g fill="#fff" opacity=".8">${Array.from({ length: 18 }, (_, i) => { const cols = [[85, 200], [185, 140], [435, 170]][i % 3]; return `<rect x="${cols[0] + (i % 2) * 34}" y="${cols[1] + 30 + Math.floor(i / 3) * 44}" width="22" height="26" rx="4"/>`; }).join('')}</g>
<rect x="0" y="500" width="600" height="100" fill="#8b95a5"/><path d="M0 550 H600" stroke="#fff" stroke-width="8" stroke-dasharray="40 30"/>
<g transform="translate(470 470)"><rect x="-110" y="-70" width="220" height="90" rx="20" fill="${C.green}"/><rect x="-96" y="-56" width="190" height="36" rx="8" fill="#d7ecff"/><circle cx="-60" cy="22" r="18" fill="${C.ink}"/><circle cx="60" cy="22" r="18" fill="${C.ink}"/></g>
<g transform="translate(390 290)"><rect x="-6" y="0" width="12" height="210" fill="${C.navy}"/><path d="M0 10 H90 L110 30 L90 50 H0 Z" fill="${C.blue}"/><path d="M0 64 H-90 L-110 84 L-90 104 H0 Z" fill="${C.red}"/></g>
${mascot({ x: 180, y: 380, s: 0.6, R: 'out', L: 'out', holdR: P.map, mouth: 'o' })}`);

S['16-voyage'] = () => square(`${bgCircle('#dff1ff')}${floor()}
${cloud(150, 120, 0.7)}${cloud(470, 220, 0.6)}
<g transform="translate(420 120) rotate(-14)"><rect x="-100" y="-18" width="200" height="36" rx="18" fill="#fff"/><path d="M-20 -14 L-60 -80 H-30 L30 -14 Z" fill="${C.blue}"/><path d="M-20 14 L-60 80 H-30 L30 14 Z" fill="${C.blue}"/><path d="M-100 -10 L-130 -50 H-108 L-80 -14 Z" fill="${C.red}"/>
${Array.from({ length: 5 }, (_, i) => `<circle cx="${-50 + i * 26}" cy="-2" r="6" fill="#bde3ff"/>`).join('')}</g>
${mascot({ x: 230, y: 360, s: 0.64, R: 'out', L: 'down', glasses: true, mouth: 'open', holdR: P.suitcase })}`);

S['17-verbes'] = () => square(`${bgCircle('#fff1d6')}${floor()}
<path d="M90 360 h70 M70 400 h80 M100 440 h60" stroke="${C.ink}" stroke-width="10" stroke-linecap="round" opacity=".25"/>
${mascot({ x: 300, y: 340, s: 0.66, rot: 8, R: 'wave', L: 'out', eyes: 'happy', mouth: 'open' })}
<g transform="translate(480 150)"><circle r="44" fill="${C.blue}"/><path d="M-18 -10 h36 v26 h-36 Z M-10 -10 v-8 h20 v8" fill="#fff"/></g>
<g transform="translate(110 150)"><circle r="44" fill="${C.green}"/><path d="M-6 -26 L16 -26 L2 0 L18 0 L-10 30 L-2 6 L-18 6 Z" fill="#fff"/></g>
<g transform="translate(500 330)"><circle r="38" fill="${C.red}"/>${heart(0, 2, 0.9, '#fff')}</g>
<g transform="translate(300 80)"><circle r="38" fill="${C.gold}"/>${sparkle(0, 0, 1.1, '#fff')}</g>`);

// mascotte seule, pour réutilisation
S['00-mascotte'] = () => square(`${floor()}${mascot({ R: 'out', holdR: P.flag })}`);

fs.mkdirSync(OUT, { recursive: true });
for (const [name, fn] of Object.entries(S)) {
  fs.writeFileSync(path.join(OUT, name + '.svg'), fn());
}
console.log(Object.keys(S).length + ' SVG écrits');
