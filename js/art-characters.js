// 角色立繪 v2（向量繪製・動畫風；可日後替換成正式插畫 PNG）
// CHAR_ART.render(id, face, viewBox) 回傳 SVG 字串；viewBox 預設 400x900（頭到膝）
window.CHAR_ART = (function () {
  let U = 0; // 每次繪製用唯一 id，避免多張 SVG 的漸層 id 衝突

  const CHARS = {
    jonathan: {
      name: '約拿單', age: 17, color: '#2f5fa8', stat: 'faith',
      intro: '在會堂長大的少年，能背出大半部聖經。安靜、認真，說話前總會先想一下。',
      skin: '#f4d2b4', skinShade: '#dca88a', line: '#3b2619',
      eye: '#7a4a26', eyeDark: '#3a2010', eyeLight: '#d89a5a',
      hair: '#3a2618', hairDark: '#1f130b', hairLight: '#6b4a33', brow: '#2a1a10',
    },
    miriam: {
      name: '米莉安', age: 16, color: '#b5443a', stat: 'communion',
      intro: '總是第一個發現誰沒吃飯的女孩。愛笑、閒不下來，家裡的門永遠為大家開著。',
      skin: '#f7dcc4', skinShade: '#e5b296', line: '#4a2a1e',
      eye: '#b07a2a', eyeDark: '#5c3510', eyeLight: '#f0c470',
      hair: '#5a3524', hairDark: '#331b10', hairLight: '#8a5a3e', brow: '#4a2a1a', lashes: true,
    },
    lucius: {
      name: '盧克烏斯', age: 17, color: '#3d7d4a', stat: 'mission',
      intro: '跟著父親的商隊從羅馬來的少年。嗓門大、行動派，夢想沿著羅馬大道把福音帶到天涯海角。',
      skin: '#f5d6ba', skinShade: '#dfab8a', line: '#3e2a1c',
      eye: '#3f8a56', eyeDark: '#1e4a2a', eyeLight: '#9ad08a',
      hair: '#9a6436', hairDark: '#5e3a1c', hairLight: '#d49a5e', brow: '#6a4222',
    },
    stephen: {
      name: '聖斯德望', color: '#a8322b',
      skin: '#f2cfb0', skinShade: '#d9a685', line: '#3b2619',
      eye: '#5a3a22', eyeDark: '#2f1d10', eyeLight: '#b88050',
      hair: '#3b2618', hairDark: '#22150c', hairLight: '#6a4a30', brow: '#2b1a10',
    },
  };

  // ---------- 臉部 ----------
  const FACE = 'M120,175 C120,250 156,300 200,310 C244,300 280,250 280,175 C280,108 246,86 200,86 C154,86 120,108 120,175Z';

  function eye(cx, s, o, face, u) {
    // s = +1 右眼（外側在右）, -1 左眼
    const X = (dx) => cx + s * dx;
    const L = o.line;
    if (face === 'happy') {
      return `<path d="M${X(-19)},214 Q${cx},188 ${X(21)},212" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M${X(21)},212 l${s * 6},-4" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`;
    }
    const sur = face === 'surprised';
    const irx = sur ? 11 : 15, iry = sur ? 15 : 20;
    let lid = '';
    if (face === 'sad' || face === 'worried') {
      lid = `<path d="M${X(-24)},176 L${X(26)},176 L${X(26)},193 Q${cx},${face === 'sad' ? 196 : 190} ${X(-24)},${face === 'sad' ? 190 : 195} Z" fill="${o.skin}"/>`;
    } else if (face === 'determined') {
      lid = `<path d="M${X(-24)},176 L${X(26)},176 L${X(26)},186 L${X(-24)},197 Z" fill="${o.skin}"/>`;
    }
    const lashY = (face === 'sad' || face === 'worried') ? 8 : (face === 'determined' ? 5 : 0);
    return `<g class="eye">
      <path d="M${X(-21)},205 Q${X(-20)},180 ${cx},179 Q${X(20)},180 ${X(22)},204 Q${X(19)},229 ${cx},230 Q${X(-19)},229 ${X(-21)},205Z" fill="#fff"/>
      <ellipse cx="${cx}" cy="207" rx="${irx}" ry="${iry}" fill="url(#iris${u})"/>
      <ellipse cx="${cx}" cy="207" rx="${irx}" ry="${iry}" fill="none" stroke="${o.eyeDark}" stroke-width="2"/>
      <ellipse cx="${cx}" cy="209" rx="${sur ? 5 : 7}" ry="${sur ? 7 : 10}" fill="#140b06"/>
      <ellipse cx="${cx}" cy="${sur ? 216 : 219}" rx="${irx * .62}" ry="${iry * .25}" fill="${o.eyeLight}" opacity=".55"/>
      <path d="M${X(-20)},200 Q${cx},183 ${X(21)},199 L${X(21)},192 Q${cx},178 ${X(-20)},194Z" fill="${o.eyeDark}" opacity=".22"/>
      <ellipse cx="${cx - 6}" cy="199" rx="${sur ? 4 : 5.5}" ry="${sur ? 5 : 6.5}" fill="#fff"/>
      <circle cx="${cx + 6}" cy="217" r="2.4" fill="#fff"/>
      ${lid}
      <path d="M${X(-23)},${201 + lashY * .5} Q${X(-14)},${180 + lashY} ${X(3)},${179 + lashY} Q${X(18)},${180 + lashY} ${X(24)},${193 + lashY * .5}" stroke="${L}" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      ${o.lashes ? `<path d="M${X(23)},${193 + lashY * .5} q${s * 7},-3 ${s * 10},-10 M${X(24)},${198 + lashY * .5} q${s * 6},0 ${s * 10},-4" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : ''}
      <path d="M${X(-13)},228 Q${cx},232 ${X(15)},227" stroke="${L}" stroke-width="1.8" fill="none" opacity=".55" stroke-linecap="round"/>
      <path d="M${X(-15)},${173 + lashY * .6} Q${cx},${167 + lashY * .6} ${X(18)},${174 + lashY * .6}" stroke="${L}" stroke-width="1.6" fill="none" opacity=".45" stroke-linecap="round"/>
      ${face === 'sad' ? `<path d="M${X(14)},233 q4,10 0,14 q-4,-4 0,-14Z" fill="#bfe3ff" opacity=".9"/>` : ''}
    </g>`;
  }

  function brows(face, o) {
    const set = {
      normal: ['M138,163 Q156,152 180,158', 'M220,158 Q244,152 262,163'],
      worried: ['M138,164 Q158,162 182,148', 'M218,148 Q242,162 262,164'],
      surprised: ['M138,152 Q158,138 182,146', 'M218,146 Q242,138 262,152'],
      determined: ['M138,152 Q160,154 184,166', 'M216,166 Q240,154 262,152'],
    };
    const k = { sad: 'worried', smile: 'normal', happy: 'normal' }[face] || face;
    return (set[k] || set.normal).map((d) => `<path d="${d}" stroke="${o.brow}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
  }

  function mouth(face, o) {
    const L = o.line;
    switch (face) {
      case 'smile': return `<path d="M185,259 Q200,272 215,259" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      case 'happy': return `<path d="M181,255 Q200,258 219,255 Q214,282 200,284 Q186,282 181,255Z" fill="#8e2e2a" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M188,273 Q200,286 212,273 Q200,268 188,273Z" fill="#e8807a"/><path d="M184,257 Q200,262 216,257 L215,261 Q200,265 185,261Z" fill="#fff"/>`;
      case 'worried': return `<path d="M189,266 Q195,260 200,263 Q206,267 211,262" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      case 'sad': return `<path d="M189,268 Q200,259 211,268" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      case 'surprised': return `<ellipse cx="200" cy="266" rx="7" ry="9" fill="#8a2b2b" stroke="${L}" stroke-width="3"/>`;
      case 'determined': return `<path d="M188,264 Q200,260 212,263" stroke="${L}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      default: return `<path d="M191,262 Q200,267 209,262" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    }
  }

  function face(o, f, u, bangsPath) {
    const blush = ['smile', 'happy', 'surprised'].includes(f) || o.lashes;
    return `
      <path d="M174,276 L174,344 Q200,354 226,344 L226,276 Z" fill="${o.skin}"/>
      <path d="M174,290 Q200,318 226,290 L226,312 Q200,330 174,312Z" fill="${o.skinShade}" opacity=".8"/>
      <ellipse cx="121" cy="212" rx="13" ry="21" fill="${o.skin}" stroke="${o.line}" stroke-width="3"/>
      <ellipse cx="279" cy="212" rx="13" ry="21" fill="${o.skin}" stroke="${o.line}" stroke-width="3"/>
      <path d="M118,206 q6,8 4,16 M282,206 q-6,8 -4,16" stroke="${o.skinShade}" stroke-width="3" fill="none"/>
      <path d="${FACE}" fill="${o.skin}" stroke="${o.line}" stroke-width="3.2"/>
      <g clip-path="url(#fc${u})">
        <path d="${bangsPath}" transform="translate(0,14)" fill="${o.skinShade}" opacity=".55"/>
        <path d="M120,240 C140,290 170,306 200,310 C230,306 260,290 280,240 L280,330 L120,330Z" fill="${o.skinShade}" opacity=".18"/>
      </g>
      ${blush ? `<ellipse cx="147" cy="244" rx="19" ry="9" fill="url(#blush${u})"/><ellipse cx="253" cy="244" rx="19" ry="9" fill="url(#blush${u})"/>
        <path d="M140,246 l5,-7 M148,247 l5,-7 M156,246 l5,-7 M244,246 l5,-7 M252,247 l5,-7 M260,246 l5,-7" stroke="#e07a74" stroke-width="1.6" opacity=".6"/>` : ''}
      <path d="M202,232 q-3,7 1,10" stroke="${o.skinShade}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${eye(158, -1, o, f, u)}${eye(242, 1, o, f, u)}
      ${brows(f, o)}
      ${mouth(f, o)}`;
  }

  function defs(o, u, extra = '') {
    return `<defs>
      <clipPath id="fc${u}"><path d="${FACE}"/></clipPath>
      <linearGradient id="iris${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.eyeDark}"/><stop offset=".55" stop-color="${o.eye}"/><stop offset="1" stop-color="${o.eyeLight}"/></linearGradient>
      <linearGradient id="hair${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.hairLight}"/><stop offset=".35" stop-color="${o.hair}"/><stop offset="1" stop-color="${o.hairDark}"/></linearGradient>
      <radialGradient id="blush${u}"><stop offset="0" stop-color="#f29a92" stop-opacity=".7"/><stop offset="1" stop-color="#f29a92" stop-opacity="0"/></radialGradient>
      ${extra}</defs>`;
  }
  const cloth = (id, light, base, dark) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`;
  const TORSO = 'M200,334 C160,335 112,344 88,370 C68,394 64,430 62,470 L52,900 L348,900 L338,470 C336,430 332,394 312,370 C288,344 240,335 200,334Z';
  const ring = (o, paths) => paths.map((d) => `<path d="${d}" stroke="${o.hairLight}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>`).join('');
  const strands = (o, paths) => paths.map((d) => `<path d="${d}" stroke="${o.hairDark}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>`).join('');

  // ---------- 約拿單：信仰 ----------
  function jonathan(o, f, u) {
    const bangs = 'M110,200 C100,130 136,66 202,62 C262,62 300,110 292,196 C286,176 280,162 270,152 C272,168 268,180 262,188 C256,160 240,140 222,132 C222,150 214,164 204,172 C204,150 196,136 186,128 C176,150 160,164 138,172 C148,158 150,146 148,138 C132,150 118,172 110,200Z';
    return `${defs(o, u, cloth('tun' + u, '#fbf6ea', '#ece2cc', '#c9bc9e') + cloth('sh' + u, '#ffffff', '#f6f1e6', '#d8d0bf'))}
      <path d="M104,230 C88,150 112,62 200,54 C288,62 312,150 296,230 C300,262 288,290 276,302 C280,272 276,252 270,242 L130,242 C124,252 120,272 124,302 C112,290 100,262 104,230Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="${TORSO}" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M180,336 L200,380 L220,336" fill="${o.skinShade}" stroke="${o.line}" stroke-width="2.5"/>
      <path d="M160,420 C165,520 170,640 160,900 M240,420 C235,520 230,640 240,900" stroke="#c9bc9e" stroke-width="3" fill="none"/>
      <path d="M120,348 C104,420 98,600 106,900 L172,900 C164,640 168,440 180,348Z" fill="url(#sh${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M280,348 C296,420 302,600 294,900 L228,900 C236,640 232,440 220,348Z" fill="url(#sh${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M104,690 L170,690 M296,690 L230,690" stroke="#2f5fa8" stroke-width="12"/>
      <path d="M104,714 L170,714 M296,714 L230,714" stroke="#2f5fa8" stroke-width="5"/>
      <path d="M104,730 L170,730 M296,730 L230,730" stroke="#2f5fa8" stroke-width="3"/>
      <path d="M96,398 C78,470 96,546 140,582 L170,562 C142,522 130,462 134,398Z" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M304,398 C322,470 304,546 260,582 L230,562 C258,522 270,462 266,398Z" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M110,470 q10,30 30,50 M290,470 q-10,30 -30,50" stroke="#c9bc9e" stroke-width="3" fill="none"/>
      <rect x="134" y="548" width="132" height="36" rx="5" fill="#f1dfb2" stroke="${o.line}" stroke-width="2.8"/>
      <path d="M148,560 L252,560 M148,570 L238,570" stroke="#b89a62" stroke-width="2.2"/>
      <rect x="120" y="540" width="18" height="52" rx="7" fill="#8a5a33" stroke="${o.line}" stroke-width="2.5"/><rect x="124" y="544" width="5" height="44" rx="2" fill="#b07a4a"/>
      <rect x="262" y="540" width="18" height="52" rx="7" fill="#8a5a33" stroke="${o.line}" stroke-width="2.5"/><rect x="266" y="544" width="5" height="44" rx="2" fill="#b07a4a"/>
      <path d="M134,580 C130,566 146,566 160,570 C176,574 178,592 160,594 C148,596 138,592 134,580Z" fill="${o.skin}" stroke="${o.line}" stroke-width="2.6"/>
      <path d="M266,580 C270,566 254,566 240,570 C224,574 222,592 240,594 C252,596 262,592 266,580Z" fill="${o.skin}" stroke="${o.line}" stroke-width="2.6"/>
      ${face(o, f, u, bangs)}
      <path d="M112,190 C104,226 108,262 120,286 C122,262 122,236 128,214Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.6"/>
      <path d="M288,190 C296,226 292,262 280,286 C278,262 278,236 272,214Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.6"/>
      <path d="${bangs}" fill="url(#hair${u})" stroke="${o.line}" stroke-width="3" stroke-linejoin="round"/>
      ${ring(o, ['M142,98 Q168,82 196,80', 'M214,80 Q242,84 262,100'])}
      ${strands(o, ['M200,70 Q190,100 186,126', 'M226,76 Q232,104 222,130', 'M170,80 Q160,110 148,136', 'M256,96 Q270,124 268,150'])}`;
  }

  // ---------- 米莉安：共融 ----------
  function miriam(o, f, u) {
    const scarf = '#b5473a', scarfD = '#83301f', gold = '#e6b84f';
    const bangs = 'M128,180 C130,132 165,110 200,114 C235,110 270,132 272,180 C262,156 244,140 214,140 C210,152 204,160 200,150 C196,160 190,152 186,140 C156,140 138,156 128,180Z';
    const braid = Array.from({ length: 7 }, (_, i) => `<ellipse cx="${132 + i * 3}" cy="${318 + i * 30}" rx="${17 - i}" ry="19" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.4"/>`).join('');
    return `${defs(o, u, cloth('tun' + u, '#fff8ea', '#f2e4c8', '#d2bf98') + cloth('sc' + u, '#d0604e', scarf, scarfD) + cloth('mt' + u, '#c45a44', '#a84232', '#7a2c1e'))}
      <path d="M98,222 C78,110 130,46 200,44 C272,46 324,110 302,222 C320,302 334,400 324,482 L76,482 C66,400 80,302 98,222Z" fill="${scarfD}" stroke="${o.line}" stroke-width="3"/>
      <path d="${TORSO}" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M182,336 L200,368 L218,336" fill="${o.skinShade}" stroke="${o.line}" stroke-width="2.5"/>
      <path d="M182,336 L200,368 L218,336" fill="none" stroke="${gold}" stroke-width="3" transform="translate(0,6)"/>
      <path d="M64,612 L336,612 L337,642 L63,642Z" fill="#c99a4a" stroke="${o.line}" stroke-width="2.6"/>
      <path d="M70,627 L330,627" stroke="#83301f" stroke-width="3" stroke-dasharray="9 7"/>
      <path d="M88,366 C150,420 232,520 346,600 L350,724 C230,644 140,544 66,442 C70,402 76,384 88,366Z" fill="url(#mt${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M110,420 C170,480 240,560 340,640 M90,450 C150,520 220,600 340,690" stroke="#7a2c1e" stroke-width="2.5" fill="none" opacity=".6"/>
      ${braid}
      <path d="M140,520 l-10,22 l18,-6 l6,20 l6,-26Z" fill="${gold}" stroke="${o.line}" stroke-width="2"/>
      <path d="M92,392 C74,470 104,540 178,572 L204,550 C152,524 130,462 132,398Z" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M308,392 C326,470 296,540 222,572 L196,550 C248,524 270,462 268,398Z" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M176,560 C170,540 196,534 210,544 C226,556 222,578 204,582 C188,586 180,576 176,560Z" fill="${o.skin}" stroke="${o.line}" stroke-width="2.6"/>
      <path d="M224,560 C230,540 204,534 190,544 C176,554 180,576 196,580" fill="${o.skin}" stroke="${o.line}" stroke-width="2.6"/>
      <path d="M196,548 l6,22 M206,548 l4,20" stroke="${o.skinShade}" stroke-width="2"/>
      ${face(o, f, u, bangs)}
      <path d="${bangs}" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.6"/>
      <path d="M124,174 C112,224 118,274 134,304 C138,272 134,224 142,184Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.4"/>
      <path d="M276,174 C288,224 282,274 266,304 C262,272 266,224 258,184Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.4"/>
      ${ring(o, ['M156,128 Q176,118 194,120', 'M208,120 Q228,118 246,128'])}
      <path d="M108,208 C100,110 150,66 200,66 C250,66 300,110 292,208 C286,142 250,100 200,100 C150,100 114,142 108,208Z" fill="url(#sc${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M116,190 C116,130 154,104 200,104 C246,104 284,130 284,190" stroke="${gold}" stroke-width="4" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>
      <path d="M108,208 C104,264 120,320 156,350 L96,384 C82,320 90,254 108,208Z" fill="url(#sc${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M292,208 C296,264 280,320 244,350 L304,384 C318,320 310,254 292,208Z" fill="url(#sc${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M150,82 C176,72 224,72 250,82" stroke="#e8806a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
  }

  // ---------- 盧克烏斯：使命 ----------
  function lucius(o, f, u) {
    const bangs = 'M108,196 C104,150 118,110 140,92 C136,108 138,118 144,124 C150,96 172,74 200,70 C190,86 190,98 194,106 C210,80 240,74 262,86 C254,94 252,102 254,110 C276,108 292,130 294,150 C286,146 278,146 272,150 C284,166 292,182 292,198 C282,180 268,166 252,160 C250,172 244,180 236,184 C236,168 230,154 220,146 C214,162 204,172 190,176 C194,162 192,150 186,142 C176,158 160,168 142,170 C146,160 146,152 142,146 C128,158 116,176 108,196Z';
    return `${defs(o, u, cloth('tun' + u, '#f4e4c2', '#e3cfa8', '#bfa77c') + cloth('cl' + u, '#57955f', '#3f7a4a', '#24502d'))}
      <path d="M110,212 C98,130 138,60 200,56 C264,58 304,130 290,212Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="${TORSO}" fill="url(#tun${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M176,336 Q200,374 224,336" fill="${o.skinShade}" stroke="#9c3d2f" stroke-width="7"/>
      <path d="M118,372 L306,704" stroke="#5a391f" stroke-width="20" stroke-linecap="round"/>
      <path d="M118,372 L306,704" stroke="#8a5d37" stroke-width="12" stroke-linecap="round"/>
      <path d="M118,372 L306,704" stroke="#b07f50" stroke-width="2" stroke-dasharray="6 8"/>
      <path d="M200,344 C140,344 90,354 70,390 C55,420 48,520 44,900 L122,900 C120,700 132,520 160,432 L176,392 C150,380 140,370 200,360 C260,370 250,380 224,392 L240,432 C268,520 280,700 278,900 L356,900 C352,520 345,420 330,390 C310,354 260,344 200,344Z" fill="url(#cl${u})" stroke="${o.line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M90,470 C96,600 92,760 86,900 M318,470 C312,600 318,760 324,900" stroke="#24502d" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M72,392 C100,372 140,364 176,372" stroke="#7ab884" stroke-width="4" fill="none" opacity=".6"/>
      <path d="M308,404 C328,462 306,504 266,506 L252,482 C278,474 290,446 280,408Z" fill="url(#cl${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M240,480 C236,464 256,458 270,466 C282,474 278,496 262,498 C250,500 242,494 240,480Z" fill="${o.skin}" stroke="${o.line}" stroke-width="2.6"/>
      <circle cx="262" cy="392" r="15" fill="#d9a83a" stroke="${o.line}" stroke-width="3"/>
      <circle cx="262" cy="392" r="8" fill="#f3d27a"/><circle cx="258" cy="388" r="3" fill="#fff8d8"/>
      ${face(o, f, u, bangs)}
      <path d="${bangs}" fill="url(#hair${u})" stroke="${o.line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M196,70 C188,48 200,32 218,28 C208,42 208,56 212,70Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="2.6"/>
      ${ring(o, ['M150,104 Q172,86 194,84', 'M212,84 Q238,84 256,98'])}
      ${strands(o, ['M174,96 Q170,128 160,160', 'M224,92 Q230,124 228,150', 'M200,90 Q200,130 194,170', 'M256,118 Q266,140 268,160'])}`;
  }

  // ---------- 聖斯德望（人物卡） ----------
  function stephen(o, f, u) {
    const bangs = 'M114,186 C106,128 146,80 200,78 C256,80 296,128 286,186 C270,156 246,140 200,140 C156,140 130,156 114,186Z';
    return `${defs(o, u, cloth('dal' + u, '#c8463c', '#a8322b', '#7a1f1a') + '<radialGradient id="halo' + u + '"><stop offset=".7" stop-color="#fff2b8"/><stop offset="1" stop-color="#e8b84a"/></radialGradient>')}
      <circle cx="200" cy="175" r="132" fill="url(#halo${u})" stroke="#c79a3b" stroke-width="5"/>
      <path d="M112,200 C100,130 140,70 200,66 C262,70 300,130 288,200Z" fill="url(#hair${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="${TORSO}" fill="url(#dal${u})" stroke="${o.line}" stroke-width="3"/>
      <path d="M180,336 L200,372 L220,336" fill="#f4ecdc" stroke="${o.line}" stroke-width="2.5"/>
      <path d="M150,345 L150,900 M250,345 L250,900" stroke="#e2b54a" stroke-width="10"/>
      <path d="M300,330 C330,420 320,560 290,700" stroke="#4d7a3a" stroke-width="7" fill="none"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${304 - i * 3},${360 + i * 45} q30,-6 40,-30 M${300 - i * 3},${372 + i * 45} q-28,-10 -34,-36" stroke="#5f9446" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
      ${face(o, f, u, bangs)}
      <path d="${bangs}" fill="url(#hair${u})" stroke="${o.line}" stroke-width="3"/>
      ${ring(o, ['M150,100 Q176,88 198,88'])}`;
  }

  const DRAW = { jonathan, miriam, lucius, stephen };
  // 有正式立繪 PNG 時改用圖檔；viewBox 用來判斷要全身、半身或臉部特寫
  function renderSprite(sp, f, viewBox) {
    const face = sp.faces.includes(f) ? f : 'normal';
    const href = sp.file.replace('{face}', face);
    const [W, H] = sp.size;
    let vb = (sp.frame || [0, 0, W, H]).join(' '), par = 'xMidYMax meet';
    if (viewBox !== '0 0 400 900') {
      const [, , vw, vh] = viewBox.split(' ').map(Number);
      const crop = (vw === vh && vw <= 220) ? sp.face : sp.bust;
      vb = crop.join(' '); par = 'xMidYMin slice';
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="${par}"><image href="${href}" x="0" y="0" width="${W}" height="${H}"/></svg>`;
  }

  function render(id, f = 'normal', viewBox = '0 0 400 900') {
    const sp = window.SPRITES && window.SPRITES[id];
    if (sp) return renderSprite(sp, f, viewBox);
    const u = '_' + id + (++U);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMax meet">${DRAW[id](CHARS[id], f, u)}</svg>`;
  }
  return { CHARS, render };
})();
