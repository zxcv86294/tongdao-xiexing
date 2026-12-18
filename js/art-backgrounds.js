// 場景背景（向量繪製，1600x900，裁切填滿）。可日後替換為正式插畫。
window.BG_ART = (function () {
  function rng(seed) { // mulberry32
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const wrap = (inner, defs = '') =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${inner}</svg>`;

  const cypress = (x, y, h, c = '#3e5a35') =>
    `<path d="M${x},${y} C${x - h * .22},${y - h * .45} ${x - h * .1},${y - h * .85} ${x},${y - h} C${x + h * .1},${y - h * .85} ${x + h * .22},${y - h * .45} ${x},${y}Z" fill="${c}"/>`;
  const olive = (x, y, s, c = '#7d8f5a') =>
    `<rect x="${x - 3 * s}" y="${y - 18 * s}" width="${6 * s}" height="${20 * s}" fill="#5a4630"/>` +
    `<circle cx="${x - 12 * s}" cy="${y - 26 * s}" r="${14 * s}" fill="${c}"/><circle cx="${x + 10 * s}" cy="${y - 28 * s}" r="${15 * s}" fill="${c}"/><circle cx="${x}" cy="${y - 40 * s}" r="${15 * s}" fill="${c}"/>`;

  // ---------- 耶路撒冷・黎明 ----------
  function jerusalem(dusk) {
    const r = rng(7);
    let city = '';
    for (let i = 0; i < 26; i++) {
      const x = 630 + i * 27 + r() * 8, w = 28 + r() * 26, h = 28 + r() * 70;
      const c = ['#ecd3a4', '#e6c995', '#f0dcb4'][i % 3];
      city += `<rect x="${x}" y="${585 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * .62}" y="${585 - h}" width="${w * .38}" height="${h}" fill="#c9a679" opacity=".6"/>`;
      if (r() > .4) city += `<rect x="${x + w * .25}" y="${585 - h + 12}" width="6" height="9" fill="#7a5a3c"/>`;
      if (r() > .75) city += `<path d="M${x},${585 - h} Q${x + w / 2},${585 - h - w * .6} ${x + w},${585 - h}Z" fill="#e9cf9a"/>`;
    }
    let wall = `<rect x="610" y="580" width="720" height="38" fill="#d8b984"/><rect x="610" y="606" width="720" height="12" fill="#b8955f"/>`;
    for (let x = 612; x < 1326; x += 18) wall += `<rect x="${x}" y="572" width="10" height="9" fill="#d8b984"/>`;
    [610, 790, 980, 1160, 1300].forEach(x => {
      wall += `<rect x="${x}" y="540" width="34" height="78" fill="#dcbf8c"/><rect x="${x + 22}" y="540" width="12" height="78" fill="#b8955f" opacity=".7"/>`;
      for (let k = 0; k < 3; k++) wall += `<rect x="${x + k * 13}" y="532" width="8" height="9" fill="#dcbf8c"/>`;
    });
    const temple = `
      <rect x="880" y="520" width="220" height="62" fill="#e2c896"/>
      <rect x="920" y="448" width="140" height="74" fill="#f2e2bd"/>
      <rect x="1030" y="448" width="30" height="74" fill="#d2b27c"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${930 + i * 20}" y="470" width="6" height="52" fill="#d9bf8e"/>`).join('')}
      <rect x="914" y="440" width="152" height="10" fill="#e8b84a"/>
      <rect x="914" y="440" width="152" height="10" fill="#fff3c4" opacity=".5" class="shine"/>`;
    const birds = [[420, 230], [455, 250], [480, 222], [1280, 200]].map(([x, y]) =>
      `<path d="M${x},${y} q8,-8 16,0 q8,-8 16,0" stroke="#5a4a40" stroke-width="2.5" fill="none"/>`).join('');
    let trees = '';
    [[540, 640, 110], [570, 650, 80], [1390, 630, 120], [1420, 640, 90], [300, 700, 140], [1500, 720, 160]].forEach(([x, y, h]) => trees += cypress(x, y, h));
    [[200, 760, 1.4], [420, 735, 1.1], [1250, 735, 1.2], [1100, 760, 1.5], [80, 800, 1.8]].forEach(([x, y, s]) => trees += olive(x, y, s));
    const defs = `
      <linearGradient id="jsky" x1="0" y1="0" x2="0" y2="1">${dusk
        ? '<stop offset="0" stop-color="#3b3f78"/><stop offset=".4" stop-color="#c0688a"/><stop offset=".68" stop-color="#f6a56a"/>'
        : '<stop offset="0" stop-color="#6f9fd3"/><stop offset=".42" stop-color="#f2c8a0"/><stop offset=".68" stop-color="#ffe4b6"/>'}</linearGradient>
      <radialGradient id="jsun" cx="${dusk ? .25 : .66}" cy=".6" r=".42"><stop offset="0" stop-color="${dusk ? '#ffd68a' : '#fff8dc'}"/><stop offset=".22" stop-color="#ffb070" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a6a" stop-opacity="0"/></radialGradient>`;
    return wrap(`
      <rect width="1600" height="900" fill="url(#jsky)"/>
      <rect width="1600" height="900" fill="url(#jsun)"/>
      <g fill="#fff" opacity=".45"><ellipse cx="300" cy="170" rx="160" ry="26"/><ellipse cx="380" cy="150" rx="90" ry="24"/><ellipse cx="1250" cy="120" rx="190" ry="24"/><ellipse cx="1350" cy="104" rx="90" ry="20"/></g>
      ${birds}
      <path d="M0,540 C200,480 420,510 620,480 C820,450 1020,500 1220,465 C1420,440 1520,465 1600,455 L1600,900 L0,900Z" fill="#c7a1a7" opacity=".55"/>
      <path d="M0,610 C250,560 460,600 700,575 C950,545 1200,585 1600,550 L1600,900 L0,900Z" fill="#b89c78"/>
      ${city}${temple}${wall}
      <path d="M0,700 C300,650 600,690 900,682 C1200,675 1400,645 1600,662 L1600,900 L0,900Z" fill="#9e8157"/>
      <path d="M0,790 C300,750 700,780 1000,770 C1300,760 1450,740 1600,750 L1600,900 L0,900Z" fill="#87703f"/>
      <path d="M560,900 C680,810 820,750 960,712 L1010,712 C900,770 830,840 820,900Z" fill="#dcc08f"/>
      ${trees}
      <g fill="#6d7c43">${Array.from({ length: 30 }, (_, i) => { const x = (i * 57) % 1600, y = 820 + (i * 37) % 70; return `<path d="M${x},${y} l4,-16 l4,16 l5,-12 l3,12Z"/>`; }).join('')}</g>`, defs);
  }

  // ---------- 信友家中・夜晚聚會（dim = 只剩一盞燈） ----------
  function house(dim) {
    const r = rng(11);
    let stones = '';
    for (let row = 0; row < 12; row++) {
      const y = 60 + row * 58, off = row % 2 ? 0 : -60;
      for (let x = off; x < 1600; x += 120) {
        const v = Math.floor(r() * 3);
        stones += `<rect x="${x + 3}" y="${y + 3}" width="114" height="52" rx="6" fill="${['#5b4636', '#56412f', '#614b39'][v]}"/>`;
      }
    }
    const lamp = (x, y, s = 1, on = true) => `
      ${on ? `<circle cx="${x}" cy="${y - 20 * s}" r="${90 * s}" fill="url(#glow)" class="flicker"/>` : ''}
      <path d="M${x - 30 * s},${y} C${x - 30 * s},${y - 20 * s} ${x + 30 * s},${y - 20 * s} ${x + 34 * s},${y - 6 * s} L${x + 46 * s},${y - 10 * s} L${x + 30 * s},${y + 4 * s} C${x + 10 * s},${y + 12 * s} ${x - 24 * s},${y + 12 * s} ${x - 30 * s},${y}Z" fill="#a5673f" stroke="#5a3520" stroke-width="3"/>
      ${on ? `<path d="M${x + 42 * s},${y - 10 * s} C${x + 34 * s},${y - 26 * s} ${x + 44 * s},${y - 40 * s} ${x + 44 * s},${y - 48 * s} C${x + 52 * s},${y - 36 * s} ${x + 54 * s},${y - 22 * s} ${x + 42 * s},${y - 10 * s}Z" fill="#ffd36b" class="flame"/>` : ''}`;
    const bread = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="48" ry="24" fill="#c98d4a" stroke="#6b4225" stroke-width="3"/><path d="M${x - 24},${y - 8} l10,14 M${x - 4},${y - 12} l10,16 M${x + 16},${y - 10} l10,14" stroke="#8a5a2e" stroke-width="3"/>`;
    const defs = `
      <radialGradient id="glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset=".4" stop-color="#ffb04a" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
      <radialGradient id="warm" cx=".5" cy=".78" r=".7"><stop offset="0" stop-color="#ffb860" stop-opacity=".35"/><stop offset="1" stop-color="#1a0f08" stop-opacity=".55"/></radialGradient>
      <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1736"/><stop offset="1" stop-color="#2c3d74"/></linearGradient>`;
    const stars = Array.from({ length: 22 }, () => `<circle cx="${200 + r() * 200}" cy="${170 + r() * 260}" r="${1 + r() * 2}" fill="#fff" opacity="${.5 + r() * .5}"/>`).join('');
    return wrap(`
      <rect width="1600" height="900" fill="#3d2e23"/>
      ${stones}
      <path d="M180,470 L180,270 A120,120 0 0 1 420,270 L420,470Z" fill="url(#night)" stroke="#2a1d14" stroke-width="18"/>
      ${stars}<path d="M360,230 a30,30 0 1 0 22,48 a24,24 0 1 1 -22,-48Z" fill="#f5ecc8"/>
      <path d="M180,470 L420,470 L440,496 L160,496Z" fill="#6b4a30"/>
      <rect x="0" y="0" width="1600" height="56" fill="#2a1d14"/>
      ${[100, 500, 900, 1300].map(x => `<rect x="${x}" y="0" width="60" height="90" fill="#3a2819"/>`).join('')}
      <path d="M1240,770 L1240,330 A110,110 0 0 1 1460,330 L1460,770Z" fill="#1d130c" stroke="#2a1d14" stroke-width="16"/>
      <path d="M1250,340 C1300,420 1290,600 1250,770 L1250,340Z M1450,340 C1400,420 1410,600 1450,770Z" fill="#7a2f25" opacity=".85"/>
      <rect x="560" y="300" width="300" height="14" fill="#4a3322"/>
      ${[590, 650, 720, 790].map((x, i) => `<path d="M${x},300 c-14,0 -18,-40 -10,-52 l20,0 c8,12 4,52 -10,52Z" fill="${['#b9774a', '#9c6a44', '#c48a58', '#a87048'][i]}" stroke="#4a2c18" stroke-width="2.5"/>`).join('')}
      <rect x="0" y="770" width="1600" height="130" fill="#2f2219"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M0,${790 + i * 24} L1600,${790 + i * 24}" stroke="#251a12" stroke-width="2"/>`).join('')}
      <path d="M300,760 L1300,760 L1380,830 L220,830Z" fill="#6b4a2f" stroke="#3f2a19" stroke-width="4"/>
      <path d="M220,830 L1380,830 L1380,860 L220,860Z" fill="#4d3420"/>
      ${bread(620, 772)}${bread(760, 790)}
      <path d="M880,744 L940,744 L930,770 C928,782 892,782 890,770Z" fill="#c79a3b" stroke="#6b4a1a" stroke-width="3"/><rect x="903" y="776" width="14" height="18" fill="#c79a3b"/><ellipse cx="910" cy="796" rx="24" ry="6" fill="#a87d2a"/>
      ${lamp(480, 800, 1, !dim)}${lamp(1080, 800, 1, true)}
      <path d="M800,56 L800,150" stroke="#2a1d14" stroke-width="4"/>
      ${lamp(800, 175, .9, !dim)}
      <rect width="1600" height="900" fill="url(#warm)"/>
      ${dim ? '<rect width="1600" height="900" fill="#0b0705" opacity=".38"/>' : ''}`, defs);
  }

  // ---------- 城市街道（tense = 緊張氣氛） ----------
  function street(tense) {
    const r = rng(23);
    const vp = [800, 470];
    let paving = '';
    for (let i = -10; i <= 10; i++) paving += `<path d="M${vp[0]},${vp[1]} L${800 + i * 170},900" stroke="#a88f66" stroke-width="2" opacity=".6"/>`;
    for (let k = 1; k < 9; k++) { const y = 470 + Math.pow(k / 9, 1.8) * 430; paving += `<path d="M0,${y} L1600,${y}" stroke="#a88f66" stroke-width="2" opacity=".5"/>`; }
    const column = (x, base, h, w) => `
      <rect x="${x - w * .7}" y="${base - h - w * .5}" width="${w * 1.4}" height="${w * .5}" fill="#efe2c6" stroke="#9c8660" stroke-width="2"/>
      <rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" fill="#e8d8b4"/>
      <rect x="${x + w * .18}" y="${base - h}" width="${w * .32}" height="${h}" fill="#c4ad82" opacity=".7"/>
      ${[-.25, 0, .25].map(f => `<path d="M${x + w * f},${base - h} L${x + w * f},${base}" stroke="#cbb68c" stroke-width="2"/>`).join('')}
      <rect x="${x - w * .65}" y="${base - w * .3}" width="${w * 1.3}" height="${w * .3}" fill="#efe2c6" stroke="#9c8660" stroke-width="2"/>`;
    const cols = [[60, 900, 640, 90], [230, 820, 520, 70], [360, 760, 420, 54], [460, 712, 340, 42], [540, 676, 280, 34]];
    let colonnade = `<path d="M0,${900 - 640 - 120} L620,${676 - 280 - 50} L620,${676 - 280 - 20} L0,${900 - 640 - 60}Z" fill="#e2d1aa" stroke="#9c8660" stroke-width="2"/>`;
    cols.forEach(c => colonnade += column(...c));
    let amph = `<path d="M700,470 L700,300 C800,270 1200,270 1300,300 L1300,470Z" fill="#dcc497"/>`;
    for (let row = 0; row < 3; row++) for (let i = 0; i < 12; i++) {
      const x = 712 + i * 49, y = 312 + row * 52;
      amph += `<path d="M${x},${y + 40} L${x},${y + 16} A14,14 0 0 1 ${x + 28},${y + 16} L${x + 28},${y + 40}Z" fill="#9c7f55"/>`;
    }
    amph += `<path d="M700,300 C800,270 1200,270 1300,300" stroke="#b89c6c" stroke-width="6" fill="none"/>`;
    let shops = '';
    [[1150, 520, 220], [1330, 480, 270]].forEach(([x, y, w], k) => {
      shops += `<rect x="${x}" y="${y}" width="${w}" height="${900 - y}" fill="${k ? '#e4cfa2' : '#ead8b0'}"/>`;
      for (let s = 0; s < 8; s++) shops += `<path d="M${x - 20 + s * (w + 40) / 8},${y + 40} L${x - 20 + (s + 1) * (w + 40) / 8},${y + 40} L${x - 30 + (s + 1) * (w + 40) / 8},${y + 100} L${x - 30 + s * (w + 40) / 8},${y + 100}Z" fill="${s % 2 ? '#f3ead8' : '#b84a3a'}"/>`;
      shops += `<rect x="${x + 20}" y="${y + 160}" width="${w - 40}" height="${740 - y - 160}" fill="#6b4a30" opacity=".85"/>`;
    });
    const crowd = Array.from({ length: 18 }, (_, i) => {
      const x = 640 + r() * 520, y = 520 + r() * 40, s = .7 + r() * .3;
      return `<ellipse cx="${x}" cy="${y}" rx="${8 * s}" ry="${9 * s}" fill="#5a4637"/><path d="M${x - 12 * s},${y + 50 * s} L${x - 9 * s},${y + 10 * s} L${x + 9 * s},${y + 10 * s} L${x + 12 * s},${y + 50 * s}Z" fill="${['#8a6a4a', '#7a5040', '#6b5a4a', '#9a7a5a'][i % 4]}"/>`;
    }).join('');
    const soldier = (x, y, s) => `
      <path d="M${x - 14 * s},${y - 60 * s} q14,-26 28,0" fill="#b0302a"/>
      <ellipse cx="${x}" cy="${y - 46 * s}" rx="${12 * s}" ry="${13 * s}" fill="#8c8c8c"/>
      <path d="M${x - 18 * s},${y + 40 * s} L${x - 14 * s},${y - 30 * s} L${x + 14 * s},${y - 30 * s} L${x + 18 * s},${y + 40 * s}Z" fill="#a33a2c"/>
      <rect x="${x - 13 * s}" y="${y - 30 * s}" width="${26 * s}" height="${30 * s}" fill="#9a8a6a"/>
      <path d="M${x + 22 * s},${y + 40 * s} L${x + 22 * s},${y - 90 * s}" stroke="#4a3a2a" stroke-width="${3 * s}"/><path d="M${x + 22 * s},${y - 100 * s} l-5,12 l10,0Z" fill="#888"/>`;
    const banner = `<path d="M1080,240 L1080,470" stroke="#5a4030" stroke-width="6"/><rect x="1080" y="250" width="70" height="110" fill="#a8322b"/><path d="M1100,290 q15,-14 30,0 q-15,-4 -15,20 q0,-24 -15,-20Z" fill="#e2b54a"/>`;
    const defs = `
      <linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tense ? '#8a8fa8' : '#8cc3ea'}"/><stop offset="1" stop-color="${tense ? '#e8b48a' : '#f6ead0'}"/></linearGradient>
      <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a0a05" stop-opacity=".6"/></radialGradient>`;
    return wrap(`
      <rect width="1600" height="900" fill="url(#ssky)"/>
      <g fill="#fff" opacity="${tense ? .2 : .55}"><ellipse cx="420" cy="120" rx="170" ry="26"/><ellipse cx="1200" cy="160" rx="200" ry="28"/></g>
      ${amph}
      <path d="M0,470 L1600,470 L1600,900 L0,900Z" fill="#d6be92"/>
      ${paving}
      ${crowd}
      ${soldier(980, 520, 1)}${soldier(1030, 528, 1.05)}
      ${banner}${shops}${colonnade}
      ${tense ? '<rect width="1600" height="900" fill="#b0461f" opacity=".12"/><rect width="1600" height="900" fill="url(#vig)"/>' : ''}`, defs);
  }

  // ---------- 地下墓窟 ----------
  function catacomb() {
    let arches = '';
    for (let i = 0; i < 8; i++) {
      const t = i / 8, w = 1500 * (1 - t * .82), h = 820 * (1 - t * .8), x = 800 - w / 2, y = 880 - h * .08 - (1 - t) * 0;
      const top = 470 - h * .55, rr = w / 2;
      arches += `<path d="M${x},900 L${x},${top + rr * .5} A${rr},${rr * .6} 0 0 1 ${x + w},${top + rr * .5} L${x + w},900Z" fill="${i % 2 ? '#33241a' : '#3e2c1f'}"/>`;
    }
    arches += `<path d="M720,900 L720,520 A80,60 0 0 1 880,520 L880,900Z" fill="#0d0805"/>`;
    let niches = '';
    [[80, 1], [1250, -1]].forEach(([bx]) => {
      for (let row = 0; row < 4; row++) for (let c = 0; c < 2; c++) {
        const x = bx + c * 140, y = 330 + row * 100;
        niches += `<rect x="${x}" y="${y}" width="120" height="62" rx="6" fill="#1e140d"/>`;
        if ((row + c) % 3 === 0) niches += `<rect x="${x + 4}" y="${y + 4}" width="112" height="54" rx="4" fill="#8f7a5e"/>`;
      }
    });
    const chirho = `<g stroke="#e8d6a8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85">
      <path d="M152,368 L152,410 M152,368 q22,0 22,12 q0,12 -22,12 M138,378 L166,402 M166,378 L138,402"/></g>`;
    const fish = `<path d="M1300,560 q30,-24 60,0 q-30,24 -60,0 M1360,560 l14,-12 M1360,560 l14,12" stroke="#e8d6a8" stroke-width="4" fill="none" opacity=".85"/>`;
    const defs = `<radialGradient id="cglow" cx=".43" cy=".85" r=".5"><stop offset="0" stop-color="#ffcf72" stop-opacity=".75"/><stop offset=".35" stop-color="#ff9e3a" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
    return wrap(`
      <rect width="1600" height="900" fill="#1b120c"/>
      ${arches}${niches}${chirho}${fish}
      <rect x="0" y="820" width="1600" height="80" fill="#21160f"/>
      <rect width="1600" height="900" fill="url(#cglow)" class="flicker"/>
      <rect x="676" y="770" width="20" height="54" fill="#efe3c4"/><path d="M686,770 c-8,-10 -2,-24 0,-30 c4,8 10,18 0,30Z" fill="#ffd36b" class="flame"/>`, defs);
  }

  // ---------- 四世紀大殿（dim = 夜晚；council = 會議中） ----------
  function basilica(mode) {
    const dim = mode === 'dim', council = mode === 'council';
    const r = rng(41);
    const vpx = 800, base = 820;
    // 兩側拱廊：由近到遠
    const cols = [[70, 1], [250, .74], [380, .56], [470, .43], [535, .34], [580, .27]];
    let arcade = '';
    [1, -1].forEach((side) => {
      cols.forEach(([x0, s], i) => {
        const x = side > 0 ? x0 : 1600 - x0, w = 46 * s, h = 520 * s, y = base - (base - 470) * (1 - s);
        arcade += `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="#efe4cc"/><rect x="${x + (side > 0 ? w * .1 : -w / 2)}" y="${y - h}" width="${w * .4}" height="${h}" fill="#cdbb95" opacity=".7"/>`;
        arcade += `<rect x="${x - w * .8}" y="${y - h - 14 * s}" width="${w * 1.6}" height="${16 * s}" fill="#d9b765"/>`;
        if (i < cols.length - 1) {
          const [nx0, ns] = cols[i + 1], nx = side > 0 ? nx0 : 1600 - nx0, ny = base - (base - 470) * (1 - ns), nh = 520 * ns;
          const top1 = y - h - 14 * s, top2 = ny - nh - 14 * ns, mid = (x + nx) / 2;
          arcade += `<path d="M${x},${top1} Q${mid},${Math.min(top1, top2) - 90 * s} ${nx},${top2}" stroke="#e8dcbf" stroke-width="${22 * s}" fill="none"/>`;
        }
      });
    });
    // 高側窗與光束
    let windows = '', beams = '';
    [[300, 150], [470, 230], [1130, 230], [1300, 150]].forEach(([x, y], i) => {
      windows += `<path d="M${x - 26},${y + 70} L${x - 26},${y + 18} A26,26 0 0 1 ${x + 26},${y + 18} L${x + 26},${y + 70}Z" fill="${dim ? '#1d2a52' : '#fff6d6'}"/>`;
      if (!dim) beams += `<path d="M${x - 26},${y + 40} L${x + 26},${y + 40} L${x + (i < 2 ? 260 : -160)},860 L${x + (i < 2 ? 80 : -340)},860Z" fill="#fff4cf" opacity=".16"/>`;
    });
    // 半圓後殿與金色鑲嵌
    const apse = `
      <path d="M620,560 L620,330 A180,170 0 0 1 980,330 L980,560Z" fill="url(#gold)"/>
      <path d="M620,330 A180,170 0 0 1 980,330" stroke="#a8862f" stroke-width="10" fill="none"/>
      <circle cx="800" cy="300" r="62" fill="#fff3c4" opacity=".85"/>
      <g stroke="#8a2b22" stroke-width="9" stroke-linecap="round" fill="none"><path d="M800,252 L800,350 M800,252 q34,0 34,22 q0,22 -34,22 M772,282 L828,330 M828,282 L772,330"/></g>
      ${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${640 + k * 56}" y="420" width="36" height="120" rx="6" fill="#efe0b8" opacity=".55"/>`).join('')}
      <rect x="700" y="520" width="200" height="40" fill="#d4c29a"/><rect x="760" y="470" width="80" height="54" fill="#f6efdc" stroke="#b8a070" stroke-width="3"/>`;
    // 地板
    let floor = `<path d="M0,560 L1600,560 L1600,900 L0,900Z" fill="#d9c7a2"/>`;
    for (let i = -8; i <= 8; i++) floor += `<path d="M${vpx},520 L${800 + i * 200},900" stroke="#b9a47c" stroke-width="2" opacity=".55"/>`;
    for (let k = 1; k < 7; k++) { const y = 560 + Math.pow(k / 7, 1.7) * 340; floor += `<path d="M0,${y} L1600,${y}" stroke="#b9a47c" stroke-width="2" opacity=".5"/>`; }
    floor += `<path d="M700,560 L900,560 L1180,900 L420,900Z" fill="#a8322b" opacity=".55"/>`;
    // 吊燈
    const lamps = [[560, 210], [800, 170], [1040, 210]].map(([x, y]) => `
      <path d="M${x},0 L${x},${y}" stroke="#6b5530" stroke-width="3"/>
      <circle cx="${x}" cy="${y + 10}" r="70" fill="url(#bglow)" class="flicker"/>
      <ellipse cx="${x}" cy="${y + 10}" rx="34" ry="9" fill="#b8913c"/>${[-22, 0, 22].map((d) => `<path d="M${x + d},${y + 4} c-5,-8 -1,-16 0,-20 c3,6 6,12 0,20Z" fill="#ffd36b" class="flame"/>`).join('')}`).join('');
    // 會議：中央寶座上的福音書、兩側長椅與與會者
    let meeting = '';
    if (council) {
      meeting += `<rect x="740" y="560" width="120" height="90" fill="#8a5a2e" stroke="#4a2c18" stroke-width="4"/><path d="M748,560 L800,540 L852,560Z" fill="#f4e7c4" stroke="#a8862f" stroke-width="3"/><path d="M800,542 L800,560" stroke="#a8862f" stroke-width="2"/>`;
      const robes = ['#f0e6d0', '#7a2f25', '#e8dcc4', '#4a5a7a', '#efe4cc', '#6b4a30'];
      const figure = (x, y, s, i) => `<path d="M${x - 26 * s},${y} C${x - 26 * s},${y - 56 * s} ${x + 26 * s},${y - 56 * s} ${x + 26 * s},${y}Z" fill="${robes[i % robes.length]}" stroke="#3a2a1a" stroke-width="${1.5 * s}"/><circle cx="${x}" cy="${y - 62 * s}" r="${13 * s}" fill="#c99b72"/><path d="M${x - 13 * s},${y - 66 * s} q13,-14 26,0 q-2,-12 -13,-14 q-11,2 -13,14Z" fill="${r() > .5 ? '#d8d2c8' : '#4a3a2a'}"/>`;
      [[1, 230, 720, 1.25], [1, 330, 660, .95], [1, 410, 620, .78], [-1, 230, 720, 1.25], [-1, 330, 660, .95], [-1, 410, 620, .78]].forEach(([side, x0, y, s], row) => {
        const bx = side > 0 ? x0 : 1600 - x0;
        meeting += `<rect x="${bx - 170 * s}" y="${y}" width="${340 * s}" height="${26 * s}" fill="#6b4a2f"/>`;
        for (let k = 0; k < 4; k++) meeting += figure(bx - 120 * s + k * 80 * s, y + 4, s, row * 4 + k);
      });
    }
    const defs = `
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d77a"/><stop offset=".6" stop-color="#d9a73a"/><stop offset="1" stop-color="#a8762a"/></linearGradient>
      <linearGradient id="bwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c6a2"/><stop offset="1" stop-color="#efe3c8"/></linearGradient>
      <radialGradient id="bglow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
      <radialGradient id="bvig" cx=".5" cy=".5" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0f05" stop-opacity=".55"/></radialGradient>`;
    return wrap(`
      <rect width="1600" height="900" fill="url(#bwall)"/>
      <rect x="0" y="0" width="1600" height="60" fill="#7a5a34"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${k * 220}" y="60" width="120" height="16" fill="#5a4024"/>`).join('')}
      ${windows}${apse}${floor}${arcade}${beams}
      ${dim ? '<rect width="1600" height="900" fill="#0d0c1e" opacity=".72"/>' : ''}
      ${lamps}${meeting}
      <rect width="1600" height="900" fill="url(#bvig)"/>`, defs);
  }

  // ---------- 時代之間（油燈的光） ----------
  function between() {
    const r = rng(77);
    const stars = Array.from({ length: 140 }, () => `<circle cx="${r() * 1600}" cy="${r() * 900}" r="${.6 + r() * 2.2}" fill="#fff" opacity="${.3 + r() * .7}"/>`).join('');
    const rings = [120, 220, 340, 480].map((rr, i) => `<ellipse cx="800" cy="520" rx="${rr * 1.6}" ry="${rr * .5}" fill="none" stroke="#ffd98a" stroke-width="${3 - i * .5}" opacity="${.5 - i * .1}" class="flicker"/>`).join('');
    const defs = `<radialGradient id="bsky" cx=".5" cy=".58" r=".75"><stop offset="0" stop-color="#3a3a6e"/><stop offset=".6" stop-color="#141a3a"/><stop offset="1" stop-color="#070914"/></radialGradient>
      <radialGradient id="lglow"><stop offset="0" stop-color="#fff2c0" stop-opacity="1"/><stop offset=".25" stop-color="#ffc864" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>`;
    return wrap(`<rect width="1600" height="900" fill="url(#bsky)"/>${stars}${rings}
      <circle cx="800" cy="500" r="300" fill="url(#lglow)" class="flicker"/>
      <path d="M740,560 C740,530 860,530 868,552 L892,544 L862,570 C830,586 760,586 740,560Z" fill="#a5673f" stroke="#5a3520" stroke-width="4"/>
      <path d="M884,546 C872,520 888,498 888,484 C902,504 906,528 884,546Z" fill="#fff0b0" class="flame"/>`, defs);
  }

  const SCENES = {
    basilica: () => basilica(''),
    basilica_dim: () => basilica('dim'),
    council: () => basilica('council'),
    between: () => between(),
    jerusalem: () => jerusalem(false),
    jerusalem_dusk: () => jerusalem(true) + '',
    house: () => house(false),
    house_dim: () => house(true),
    street: () => street(false),
    street_tense: () => street(true),
    catacomb: () => catacomb(),
  };
  const cache = {};
  // 每個場景的漸層 id 加上後綴，避免兩張背景交叉淡入時 id 衝突
  // 正式背景圖（WebP，1920x1080）。有圖的場景用圖，沒有的沿用上面的向量圖。
  // pos：手機直式畫面只看得到中間一段時，要保留畫面的哪個位置（CSS object-position）
  const PHOTOS = {
    jerusalem: { pos: '68% 50%' },       // 聖殿在畫面右側
    jerusalem_dusk: { pos: '72% 50%' },
    house: { pos: '62% 50%' },           // 保留右邊的窗
    house_dim: { pos: '62% 50%' },
    street: { pos: '50% 50%' },
    street_tense: { pos: '50% 50%' },
    catacomb: { pos: '66% 50%' },        // 隧道深處在畫面右側
    basilica: { pos: '50% 50%' },
    basilica_dim: { pos: '50% 50%' },
    council: { pos: '50% 50%' },
    between: { pos: '50% 50%' },
  };
  Object.keys(PHOTOS).forEach((id) => { const i = new Image(); i.src = `assets/bg/${id}.webp`; });
  function render(id) {
    if (PHOTOS[id]) return `<img class="bg-img" src="assets/bg/${id}.webp" alt="" style="object-position:${PHOTOS[id].pos}">`;
    return cache[id] || (cache[id] = SCENES[id]()
      .replace(/id="([^"]+)"/g, `id="$1-${id}"`)
      .replace(/url\(#([^)]+)\)/g, `url(#$1-${id})`));
  }

  // ---------- 簡易地中海地圖 ----------
  const P = (pts) => 'M' + pts.map(p => p.join(',')).join(' L') + 'Z';
  const MED = [[117, 504], [200, 470], [280, 396], [347, 288], [373, 238], [467, 227], [507, 202], [547, 252], [600, 302], [648, 331], [685, 360], [683, 436], [710, 414], [726, 396], [710, 349], [733, 346], [760, 356], [720, 324], [693, 292], [640, 270], [627, 230], [595, 194], [595, 166], [632, 158], [653, 180], [691, 234], [733, 252], [773, 288], [787, 324], [784, 360], [805, 378], [827, 421], [843, 468], [867, 490], [880, 486], [885, 457], [880, 436], [907, 443], [907, 425], [880, 396], [891, 360], [875, 338], [907, 360], [920, 328], [960, 331], [971, 353], [965, 378], [981, 407], [992, 432], [995, 461], [1013, 479], [1053, 493], [1083, 475], [1107, 479], [1141, 500], [1173, 493], [1213, 482], [1229, 479], [1221, 508], [1224, 540], [1213, 576], [1202, 612], [1197, 630], [1187, 662], [1179, 673], [1128, 677], [1093, 662], [1064, 677], [1013, 684], [933, 662], [880, 626], [800, 648], [773, 702], [693, 673], [613, 616], [560, 601], [547, 540], [560, 472], [533, 457], [480, 472], [347, 475], [267, 511], [213, 536], [125, 511]];
  const BLACK = [[1013, 317], [1013, 252], [1029, 198], [1067, 151], [1133, 137], [1160, 198], [1200, 180], [1267, 162], [1280, 198], [1373, 302], [1333, 324], [1227, 299], [1173, 288], [1107, 317], [1040, 317]];
  const ISLANDS = [
    [[597, 432], [683, 425], [669, 479], [600, 446]],
    [[491, 324], [528, 324], [523, 392], [491, 400]],
    [[517, 252], [520, 310], [499, 302], [496, 266]],
    [[893, 522], [968, 529], [960, 540], [896, 533]],
    [[1128, 536], [1189, 518], [1170, 544], [1136, 551]],
  ];
  const ATLANTIC = [[0, 0], [150, 0], [130, 120], [60, 200], [40, 300], [70, 400], [117, 504], [125, 511], [107, 522], [0, 720]];
  const CITIES = [
    { n: '耶路撒冷', x: 1205, y: 655, main: true },
    { n: '安提約基雅', x: 1232, y: 497 },
    { n: '厄弗所', x: 995, y: 436 },
    { n: '格林多', x: 877, y: 436 },
    { n: '羅馬', x: 600, y: 292 },
  ];
  const LABELS = [['羅馬帝國', 760, 120, 34, '#8a2b22'], ['高盧', 330, 140], ['西班牙', 170, 380], ['義大利', 640, 230], ['希臘', 820, 330], ['小亞細亞', 1125, 404], ['敘利亞', 1320, 470], ['猶太地', 1300, 712], ['埃及', 1060, 790], ['北非', 400, 700], ['地中海', 780, 560, 40, '#2d5b7a'], ['黑海', 1190, 240, 26, '#2d5b7a'], ['波斯帝國', 1470, 580]];
  // 第二時代：教會中心與大公會議地點（★ = 大公會議；dir:'l' = 標籤放左邊）
  const CITIES2 = [
    { n: '羅馬', x: 600, y: 292 },
    { n: '君士坦丁堡', x: 990, y: 318, council: true, dir: 'l', dy: -14 },
    { n: '加采東', x: 1020, y: 346, council: true, dir: 'l', dy: 22 },
    { n: '尼西亞', x: 1058, y: 362, council: true },
    { n: '厄弗所', x: 995, y: 436, council: true },
    { n: '安提約基雅', x: 1232, y: 497 },
    { n: '亞歷山大里亞', x: 1075, y: 678, dir: 'l' },
    { n: '耶路撒冷', x: 1205, y: 655 },
  ];
  function map(variant) {
    if (variant === 'era02') return mapBase(CITIES2, '', '<g transform="translate(1290,820)"><rect x="-16" y="-30" width="290" height="48" rx="10" fill="#fff8e8" stroke="#8a6a3a" stroke-width="2"/><path d="M8,-6 l5,-14 l5,14 l-13,-9 h16Z" fill="#c79a3b" stroke="#7a5a24" stroke-width="2"/><text x="34" y="2" font-size="22" fill="#3a2a1a" font-family="Noto Serif TC, serif" font-weight="700">大公會議召開地點</text></g>');
    return mapBase(CITIES, 'M1205,655 C1250,600 1250,540 1232,497 C1150,440 1060,440 995,436 C950,420 910,420 877,436 C800,380 680,320 600,292', '');
  }
  function mapBase(CITIES, route, extra) {
    const empire = 'M60,240 C200,120 500,60 800,80 C1050,90 1300,150 1380,320 C1400,420 1330,600 1250,700 C1050,760 700,760 420,700 C250,660 120,600 60,520Z';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" class="map-svg">
      <defs><pattern id="paper" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#efdfb6"/><circle cx="10" cy="12" r="1" fill="#d8c08c"/><circle cx="30" cy="28" r="1.2" fill="#d8c08c"/></pattern></defs>
      <rect width="1600" height="900" fill="url(#paper)"/>
      <path d="${empire}" fill="#d98b6e" opacity=".22"/>
      <path d="${P(ATLANTIC)}" fill="#9ec7cf"/>
      <path d="${P(MED)}" fill="#9ec7cf" stroke="#6d9aa3" stroke-width="3" stroke-linejoin="round"/>
      <path d="${P(BLACK)}" fill="#9ec7cf" stroke="#6d9aa3" stroke-width="3" stroke-linejoin="round"/>
      ${ISLANDS.map(i => `<path d="${P(i)}" fill="#efdfb6" stroke="#6d9aa3" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}
      ${LABELS.map(([t, x, y, s = 24, c = '#6b4a2a']) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-family="Noto Serif TC, serif" font-weight="700" opacity=".85">${t}</text>`).join('')}
      ${route ? `<path d="${route}" stroke="#a8322b" stroke-width="7" fill="none" stroke-linecap="round" class="route"/>` : ''}
      ${CITIES.map(c => {
        const w = c.n.length * 26 + 14, lx = c.dir === 'l' ? c.x - 14 - w : c.x + 14, ly = c.y + (c.dy || 0);
        const mark = c.council
          ? `<path d="M${c.x},${c.y - 16} l5,11 l12,1 l-9,8 l3,12 l-11,-6 l-11,6 l3,-12 l-9,-8 l12,-1Z" fill="#e0b040" stroke="#7a5a24" stroke-width="2.5"/>`
          : `<circle cx="${c.x}" cy="${c.y}" r="${c.main ? 13 : 10}" fill="#a8322b" stroke="#fff" stroke-width="4"/>`;
        return `<g class="city">${mark}
        <rect x="${lx}" y="${ly - 18}" width="${w}" height="34" rx="8" fill="#fff8e8" stroke="${c.council ? '#b8862b' : '#a8322b'}" stroke-width="2"/>
        <text x="${lx + 7}" y="${ly + 8}" font-size="24" font-weight="700" fill="#3a2a1a" font-family="Noto Serif TC, serif">${c.n}</text></g>`;
      }).join('')}
      ${extra}
      <g transform="translate(150,780)" opacity=".8"><circle r="54" fill="#f6e8c4" stroke="#8a6a3a" stroke-width="3"/><path d="M0,-48 L10,0 L0,48 L-10,0Z" fill="#8a6a3a"/><path d="M-48,0 L0,-10 L48,0 L0,10Z" fill="#b89a62"/><text y="-56" text-anchor="middle" font-size="20" fill="#6b4a2a">N</text></g>
    </svg>`;
  }

  return { render, map };
})();
