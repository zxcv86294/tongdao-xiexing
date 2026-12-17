// 世紀天國・同道偕行 —— 視覺小說引擎
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICON = {
    faith: '<svg viewBox="0 0 24 24"><path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z" fill="#fff"/></svg>',
    communion: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#fff"/></svg>',
    mission: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  };
  const STATS = {
    faith: { name: '信仰', color: '#2f5fa8', char: 'jonathan', desc: '在基督內合一：因共同的信仰而聚集' },
    communion: { name: '共融', color: '#b5443a', char: 'miriam', desc: '活出福音的見證：在愛中彼此扶持' },
    mission: { name: '使命', color: '#3d7d4a', char: 'lucius', desc: '團體共同受派遣：一起服務、傳揚福音' },
  };
  const KEYS = ['faith', 'communion', 'mission'];
  const START = 7;
  const SAVE_KEY = 'sjtg-save-v2';
  const META_KEY = 'sjtg-meta-v2';
  const COMPANIONS = ['jonathan', 'miriam', 'lucius'];
  const BOND_MAX = 8;

  const SCRIPT = window.STORY.era01;
  const LABELS = {};
  SCRIPT.forEach((c, i) => { if (c.label) LABELS[c.label] = i; });

  // ---------- 狀態 ----------
  let S = fresh();
  let meta = Object.assign({ unlocked: [], quotes: [], bondCards: [] }, loadJSON(META_KEY) || {});
  let waiting = null; // 'say' | 'panel'
  let typing = null;
  let auto = false, autoTimer = null;

  function fresh() { return { pc: 0, stats: { faith: START, communion: START, mission: START }, bonds: { jonathan: 0, miriam: 0, lucius: 0 }, bg: null, chars: {}, choices: {}, log: [], resume: 0 }; }
  function loadJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 無痕模式等情況下忽略 */ } }
  function save() { S.resume = S.pc - 1; saveJSON(SAVE_KEY, S); }
  function unlock(id) { if (id && !meta.unlocked.includes(id)) { meta.unlocked.push(id); saveJSON(META_KEY, meta); } }

  // ---------- 背景 ----------
  let bgFront = null;
  function setBg(id, instant) {
    S.bg = id;
    const layer = document.createElement('div');
    layer.className = 'bg-layer';
    layer.innerHTML = BG_ART.render(id);
    if (!instant) layer.style.opacity = 0;
    $('#bg').appendChild(layer);
    const old = bgFront; bgFront = layer;
    requestAnimationFrame(() => requestAnimationFrame(() => { layer.style.opacity = 1; }));
    if (old) setTimeout(() => old.remove(), instant ? 0 : 950);
  }

  // ---------- 角色 ----------
  const charEls = {};
  function renderChars() {
    Object.keys(charEls).forEach((id) => {
      if (!S.chars[id]) {
        const el = charEls[id]; delete charEls[id];
        el.classList.add('leave'); setTimeout(() => el.remove(), 450);
      }
    });
    Object.entries(S.chars).forEach(([id, st]) => {
      let el = charEls[id];
      if (!el) {
        el = document.createElement('div');
        el.className = 'char enter ' + st.at;
        el.dataset.id = id;
        $('#chars').appendChild(el);
        charEls[id] = el;
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('enter')));
      }
      el.classList.remove('left', 'center', 'right');
      el.classList.add(st.at);
      if (el.dataset.face !== st.face) { el.innerHTML = CHAR_ART.render(id, st.face); el.dataset.face = st.face; }
    });
  }
  function setSpeaker(id) {
    Object.entries(charEls).forEach(([cid, el]) => {
      el.classList.toggle('speaking', cid === id);
      el.classList.toggle('dim', !!id && cid !== id);
    });
  }

  // ---------- HUD ----------
  function buildHud() {
    $('#hud').innerHTML = KEYS.map((k) => `<div class="stat" id="st-${k}" style="--c:${STATS[k].color}"><span class="ic">${ICON[k]}</span><span class="nm">${STATS[k].name}</span><span class="val">${S.stats[k]}</span></div>`).join('');
  }
  function applyStats(eff) {
    let i = 0;
    KEYS.forEach((k) => {
      const d = eff[k]; if (!d) return;
      setTimeout(() => {
        S.stats[k] += d;
        const el = $('#st-' + k);
        el.querySelector('.val').textContent = S.stats[k];
        el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
        const dl = document.createElement('span');
        dl.className = 'delta'; dl.style.color = d > 0 ? STATS[k].color : '#666';
        dl.textContent = (d > 0 ? '+' : '') + d;
        el.appendChild(dl); setTimeout(() => dl.remove(), 1600);
        reactParticle(STATS[k].char, d > 0, STATS[k].color);
        if (d > 0) S.bonds[STATS[k].char] = Math.min(BOND_MAX, S.bonds[STATS[k].char] + 1); // 符合同伴在乎的價值 → 羈絆 +1
      }, 250 + i * 380);
      i++;
    });
  }
  function addBond(bond) {
    if (!bond) return;
    Object.entries(bond).forEach(([id, n], i) => {
      S.bonds[id] = Math.max(0, Math.min(BOND_MAX, (S.bonds[id] || 0) + n));
      setTimeout(() => reactParticle(id, n > 0, '#e8638a', n > 1 ? '♥♥' : '♥'), i * 300);
    });
  }
  function hearts(n) {
    return `<span class="hearts">${'<i class="on">♥</i>'.repeat(n)}${'<i>♥</i>'.repeat(BOND_MAX - n)}</span>`;
  }
  function reactParticle(cid, up, color, glyph) {
    const el = charEls[cid]; if (!el) return;
    const r = el.getBoundingClientRect();
    const p = document.createElement('div');
    p.className = 'particle' + (up ? '' : ' down');
    p.style.left = (r.left + r.width / 2) + 'px';
    p.style.top = (r.top + r.height * .12) + 'px';
    p.style.color = up ? color : '#8a8f99';
    p.textContent = glyph || (up ? '♥' : '♡');
    $('#fx').appendChild(p); setTimeout(() => p.remove(), 1700);
  }

  // ---------- 對話 ----------
  function showLine(who, text) {
    const d = $('#dialog');
    d.classList.add('show'); d.classList.remove('done');
    d.classList.toggle('narr', !who);
    if (who) {
      const c = CHAR_ART.CHARS[who];
      $('#nameplate').textContent = c.name;
      $('#nameplate').style.setProperty('--c', c.color);
    }
    setSpeaker(who);
    S.log.push({ who, text }); if (S.log.length > 200) S.log.shift();
    const box = $('#text');
    clearInterval(typing && typing.t);
    let i = 0; box.textContent = '';
    const done = () => { typing = null; d.classList.add('done'); scheduleAuto(text); };
    const t = setInterval(() => { i++; box.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(t); done(); } }, 30);
    typing = { t, finish() { clearInterval(t); box.textContent = text; done(); } };
  }
  function hideDialog() { $('#dialog').classList.remove('show'); setSpeaker(null); }
  function scheduleAuto(text) {
    clearTimeout(autoTimer);
    if (auto && waiting === 'say') autoTimer = setTimeout(advance, 1400 + text.length * 45);
  }
  function advance() {
    if (waiting !== 'say') return;
    if (typing) { typing.finish(); return; }
    clearTimeout(autoTimer);
    waiting = null; step();
  }

  // ---------- 面板 ----------
  function overlay(html, cls = '') {
    const o = $('#overlay');
    o.className = 'show ' + cls;
    o.innerHTML = html;
    o.scrollTop = 0;
    return o;
  }
  function closeOverlay() { $('#overlay').className = ''; $('#overlay').innerHTML = ''; }
  function continueBtn(label = '繼續') { return `<div class="actions"><button class="btn" data-act="cont">${label}</button></div>`; }
  function cardsHTML(items, colored = true) {
    const cols = ['#a8322b', '#2f7a4a', '#2f5fa8', '#b8862b'];
    return `<div class="cards">${items.map((it, i) => `<div class="card" style="--c:${colored ? cols[i % 4] : 'var(--gold)'}">
      ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : `<div class="num">${i + 1}</div>`}
      <h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></div>`).join('')}</div>`;
  }
  function miniFace(id) { return CHAR_ART.render(id, 'smile', '100 60 200 200'); }
  function effChips(eff) {
    return `<div class="eff">${KEYS.filter((k) => eff[k]).map((k) => `<i style="--c:${eff[k] > 0 ? STATS[k].color : '#7a7a7a'}">${STATS[k].name} ${eff[k] > 0 ? '+' : ''}${eff[k]}</i>`).join('')}</div>`;
  }
  function findChoice(id) { return SCRIPT.find((c) => c.choice === id); }

  const PANELS = {
    title: (c) => overlay(`<div class="panel title-card"><div class="ch">${esc(c.chapter)}</div><h1>${esc(c.era)}</h1><div class="sub2">${esc(c.sub || '')}</div>${continueBtn('進入這個時代')}</div>`),
    rules: () => overlay(`<div class="panel"><div class="eyebrow">HOW TO PLAY</div><h2>遊戲規則</h2>
      <p class="sub">不是比誰分數最高，而是看地方教會是否失衡。</p>
      <div class="rules-grid">${KEYS.map((k) => `<div class="rule-stat" style="--c:${STATS[k].color}"><div class="mini">${miniFace(STATS[k].char)}</div><h3>${STATS[k].name}</h3><div class="big">${START}</div><div class="who">${CHAR_ART.CHARS[STATS[k].char].name}最在乎的事</div></div>`).join('')}</div>
      <div class="rule-text">・三項數值一開始都是 <b>7</b>。每個時代，你都要替地方教會做出一個選擇。<br>・每次加減分都不是懲罰，而是讓你看見：在歷史中的每一個選擇，都會在未來留下結果。<br>・三位同伴各自最在乎一項價值，他們會對你的選擇有所反應。<br>・在對話中回應他們、選擇陪伴誰，會加深你們的<b style="color:#e8638a">♥ 羈絆</b>。每個時代結束時，羈絆最深的同伴會有專屬的故事。<br>・旅程結束時，三項數值<b>皆達 3 以上</b>，才算完成共同使命。</div>
      ${continueBtn('出發')}</div>`),
    cards: (c) => overlay(`<div class="panel">${c.eyebrow ? `<div class="eyebrow">${esc(c.eyebrow)}</div>` : ''}<h2>${esc(c.title)}</h2>${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : '<div class="divider"></div>'}${cardsHTML(c.items)}${c.foot ? `<div class="foot">${esc(c.foot)}</div>` : ''}${continueBtn()}</div>`),
    map: (c) => overlay(`<div class="panel"><div class="eyebrow">${esc(c.sub || '')}</div><h2>${esc(c.title)}</h2><div class="divider"></div><div class="map-wrap">${BG_ART.map()}</div>${c.foot ? `<div class="foot">${esc(c.foot)}</div>` : ''}${continueBtn()}</div>`),
    signal: (c) => overlay(`<div class="panel" style="max-width:900px"><div class="eyebrow">SIGNS OF THE TIMES</div><h2>${esc(c.title)}</h2><div class="divider"></div><div class="signal">${c.body.map((p) => `<p>${esc(p)}</p>`).join('')}<div class="ask">地方教會現在必須思考：<br>${esc(c.ask)}</div></div>${continueBtn()}</div>`),
    results: (c) => {
      const ch = findChoice(c.choice), mine = S.choices[c.choice];
      return overlay(`<div class="panel results"><h2>${esc(c.title)}</h2><p class="sub">各個選擇會帶來的影響</p>
        <div class="choices">${ch.options.map((o) => `<div class="opt k-${o.key} ${o.key === mine ? 'mine' : ''}"><div class="k">${o.key}</div><div><b>${esc(o.label)}${o.key === mine ? '<span class="mine-badge">你的選擇</span>' : ''}</b>${effChips(o.effects)}</div></div>`).join('')}</div>
        ${continueBtn()}</div>`);
    },
    reveal: (c) => {
      c.items.forEach((it) => unlock(it.id)); if (c.person) unlock(c.person.id);
      return overlay(`<div class="panel"><div class="eyebrow">HISTORY REVEALED</div><h2>${esc(c.title)}</h2><div class="divider"></div>
        <div class="reveal">${cardsHTML(c.items)}${c.person ? `<div class="person"><div class="portrait">${CHAR_ART.render('stephen', 'smile', '40 30 320 320')}</div><div><div class="label">人物提示</div><h3>${esc(c.person.name)}</h3><p>${esc(c.person.note)}</p></div></div>` : ''}</div>
        ${c.foot ? `<div class="foot">💡 ${esc(c.foot)}</div>` : ''}${continueBtn()}</div>`);
    },
    bondcard: (c) => {
      if (!meta.bondCards.find((b) => b.id === c.id)) { meta.bondCards.push({ id: c.id, who: c.who, title: c.title, line: c.line }); saveJSON(META_KEY, meta); }
      const ch = CHAR_ART.CHARS[c.who];
      return overlay(`<div class="panel bond-panel" style="--c:${ch.color}"><div class="eyebrow">BOND MEMORY</div><h2>羈絆回憶・${esc(c.title)}</h2><div class="divider"></div>
        <div class="bond-wrap"><div class="bport">${CHAR_ART.render(c.who, 'smile', '40 20 320 420')}</div>
        <div><div class="bname">${ch.name}</div><div class="bline">「${esc(c.line)}」</div>${hearts(S.bonds[c.who])}<p class="sub" style="margin-top:10px">已收進「歷史圖鑑」的羈絆回憶</p></div></div>
        ${continueBtn()}</div>`);
    },
    quote: (c) => {
      if (c.id && !meta.quotes.find((q) => q.id === c.id)) { meta.quotes.push({ id: c.id, era: c.era, text: c.text }); saveJSON(META_KEY, meta); }
      return overlay(`<div class="panel quote-panel"><div class="eyebrow">ONE LINE TO REMEMBER</div><h2>一句話總結這個時代</h2><div class="divider"></div><div class="q">「${esc(c.text)}」</div><p class="sub">已收進「金句收藏」</p>${continueBtn()}</div>`);
    },
  };

  function showChoice(c) {
    hideDialog();
    const comp = c.style === 'companion';
    const opts = c.options.map((op) => comp
      ? `<button class="opt comp" data-key="${op.key}" style="--c:${CHAR_ART.CHARS[op.key].color}"><div class="cface">${miniFace(op.key)}</div><div><b>${esc(op.label)}</b><span>${esc(op.desc)}</span>${hearts(S.bonds[op.key])}</div></button>`
      : `<button class="opt k-${op.key}" data-key="${op.key}"><div class="k">${op.key}</div><div><b>${esc(op.label)}</b><span>${esc(op.desc)}</span></div></button>`).join('');
    const o = overlay(`<div class="panel"><div class="eyebrow">${comp ? 'FREE TIME' : 'YOUR CHOICE'}</div><h2>${esc(c.title || '你的選擇')}</h2><p class="sub">${esc(c.prompt)}</p>
      <div class="choices ${comp ? 'three' : ''}">${opts}</div></div>`, 'clear');
    o.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const op = c.options.find((x) => x.key === b.dataset.key);
      S.choices[c.choice] = op.key;
      closeOverlay();
      if (op.effects) applyStats(op.effects);
      S.pc = LABELS[op.goto];
      waiting = null;
      setTimeout(step, op.effects ? 1300 : 200);
    }));
  }

  // 對話中的小選項：影響同伴羈絆，不影響三項數值
  function showAsk(c) {
    const o = overlay(`<div class="ask-box">${c.ask ? `<div class="ask-q">${esc(c.ask)}</div>` : ''}${c.options.map((op, i) => `<button class="ask-opt" data-i="${i}">${esc(op.text)}</button>`).join('')}</div>`, 'clear asking');
    o.querySelectorAll('.ask-opt').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const op = c.options[+b.dataset.i];
      closeOverlay();
      S.log.push({ who: 'you', text: op.text });
      addBond(op.bond);
      const r = op.reply;
      if (!r) { waiting = null; step(); return; }
      if (r.say && r.face && S.chars[r.say]) { S.chars[r.say].face = r.face; renderChars(); }
      waiting = 'say';
      showLine(r.say || null, r.say ? r.text : r.narr);
    }));
  }

  function bestCompanion(tieKey) {
    const ft = S.choices[tieKey];
    return COMPANIONS.slice().sort((a, b) => (S.bonds[b] - S.bonds[a]) || ((b === ft) - (a === ft)) || (COMPANIONS.indexOf(a) - COMPANIONS.indexOf(b)))[0];
  }

  function showCompanions() {
    openMenuPanel(`<div class="panel"><div class="eyebrow">COMPANIONS</div><h2>同伴</h2><p class="sub">選擇符合同伴在乎的價值、在對話中回應他們、陪伴他們，都會加深羈絆。</p>
      <div class="cards comps">${COMPANIONS.map((id) => {
        const c = CHAR_ART.CHARS[id], st = STATS[c.stat];
        return `<div class="card comp-card" style="--c:${c.color}"><div class="cport">${CHAR_ART.render(id, 'smile', '60 30 280 330')}</div>
          <h3>${c.name} <small>${c.age} 歲</small></h3><div class="cstat">最在乎：${st.name}</div><p>${esc(c.intro)}</p>
          <div class="bond-row">羈絆 ${hearts(S.bonds[id])}</div></div>`;
      }).join('')}</div>
      <div class="actions"><button class="btn" data-act="closemenu">返回</button></div></div>`);
  }

  // ---------- 結算 ----------
  function verdict(s) {
    const v = KEYS.map((k) => s[k]);
    const max = Math.max(...v), min = Math.min(...v);
    const lows = KEYS.filter((k) => s[k] === min), highs = KEYS.filter((k) => s[k] === max);
    if (max - min <= 1) return ['信仰、共融、使命一樣高', '大家一路沒有犧牲其中一個來換另一個，這是一個相對平衡的地方教會。'];
    if (lows.length === 1 && lows[0] === 'communion') return ['信仰與使命高、共融低', '大家很會守住信仰，也很積極行動，但一路上可能失去了共融。'];
    if (lows.length === 1 && lows[0] === 'faith') return ['共融與使命高、信仰低', '大家非常重視不要分裂，但有時可能為了和平，沒有好好處理真理的問題。'];
    if (lows.length === 1 && lows[0] === 'mission') return ['信仰與共融高、使命低', '大家很虔誠、也很團結，但需要再問：福音有沒有走出我們的門？'];
    if (highs.length === 1 && highs[0] === 'mission') return ['使命高、信仰與共融低', '大家做了很多事，但需要再問：我們為什麼做、跟誰一起做？'];
    const h = STATS[highs[0]].name;
    return [`${h}特別高`, `大家把力氣都放在「${h}」上，但另外兩項被冷落了。`];
  }
  function showEnd(c) {
    hideDialog(); setSpeaker(null);
    const [title, text] = verdict(S.stats);
    const ok = KEYS.every((k) => S.stats[k] >= 3);
    const ch = findChoice('era01'), mine = ch.options.find((o) => o.key === S.choices.era01);
    overlay(`<div class="panel" style="max-width:860px"><div class="eyebrow">END OF DEMO</div><h2>試玩版・旅程結算</h2><div class="divider"></div>
      <div class="end-stats">${KEYS.map((k) => `<div class="rule-stat" style="--c:${STATS[k].color}"><div class="mini">${miniFace(STATS[k].char)}</div><h3>${STATS[k].name}</h3><div class="big">${S.stats[k]}</div></div>`).join('')}</div>
      <div class="verdict">${mine ? `你在「門徒與迫害」選擇了 <b>${mine.key}・${esc(mine.label)}</b>。<br>` : ''}目前的地方教會：<b>${esc(title)}</b><br>${esc(text)}<br>${ok ? '三項都還在 3 以上——旅程可以繼續。' : '有一項已低於 3，教會正面臨失衡的危機。'}</div>
      <div class="end-bonds">${COMPANIONS.map((id) => `<div class="eb" style="--c:${CHAR_ART.CHARS[id].color}"><span class="cface sm">${miniFace(id)}</span><b>${CHAR_ART.CHARS[id].name}</b>${hearts(S.bonds[id])}</div>`).join('')}</div>
      <p class="sub" style="margin-top:14px">下一個時代：<b>${esc(c.next || '')}</b>（製作中）</p>
      <div class="actions"><button class="btn" data-act="restart">再玩一次，試試別的選擇</button><button class="btn ghost" data-act="gallery">歷史圖鑑</button></div></div>`);
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { }
  }

  // ---------- 執行劇本 ----------
  function exec(c) {
    if (c.label) return;
    if (c.jump) { S.pc = LABELS[c.jump]; return; }
    if (c.bg) { setBg(c.bg); return; }
    if (c.show) { S.chars[c.show] = { at: c.at || 'center', face: c.face || (S.chars[c.show] && S.chars[c.show].face) || 'normal' }; renderChars(); return; }
    if (c.hide) { if (c.hide === 'all') S.chars = {}; else delete S.chars[c.hide]; renderChars(); hideDialog(); return; }
    if (c.effect) { fx(c.effect); return; }
    if (c.bond) { addBond(c.bond); return; }
    if (c.jumpBond) { S.pc = LABELS[c.jumpBond + bestCompanion(c.tie)]; return; }
    if (c.options && c.ask !== undefined) { waiting = 'ask'; save(); showAsk(c); return 'wait'; }
    if (c.say || c.narr !== undefined) {
      if (c.say && c.face && S.chars[c.say]) { S.chars[c.say].face = c.face; renderChars(); }
      waiting = 'say'; save();
      showLine(c.say || null, c.say ? c.text : c.narr);
      return 'wait';
    }
    if (c.panel) { waiting = 'panel'; save(); hideDialog(); PANELS[c.panel](c); return 'wait'; }
    if (c.choice) { waiting = 'panel'; save(); showChoice(c); return 'wait'; }
    if (c.end) { waiting = 'panel'; showEnd(c); return 'wait'; }
  }
  function step() {
    while (S.pc < SCRIPT.length) {
      const c = SCRIPT[S.pc++];
      if (exec(c) === 'wait') return;
    }
  }
  function fx(name) {
    if (name === 'shake') { const g = $('#game'); g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake'); }
    if (name === 'flash') { const f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
  }

  // ---------- 選單：紀錄、圖鑑 ----------
  let resumeAfterMenu = null;
  function openMenuPanel(html) {
    const o = $('#overlay');
    if (o.classList.contains('show')) resumeAfterMenu = { html: o.innerHTML, cls: o.className };
    else resumeAfterMenu = null;
    clearTimeout(autoTimer);
    overlay(html);
  }
  function closeMenuPanel() {
    if (resumeAfterMenu) { const o = $('#overlay'); o.className = resumeAfterMenu.cls; o.innerHTML = resumeAfterMenu.html; rebindChoice(); resumeAfterMenu = null; }
    else closeOverlay();
  }
  function rebindChoice() {
    // 從選單返回時，若原本在選擇畫面，重新顯示一次以綁定事件
    const c = SCRIPT[S.pc - 1];
    if (c && c.choice && waiting === 'panel') showChoice(c);
    if (c && c.ask !== undefined && waiting === 'ask') showAsk(c);
  }
  function showLog() {
    const rows = S.log.slice(-80).map((l) => l.who === 'you'
      ? `<div><span class="who" style="color:#8e6a22">你</span>${esc(l.text)}</div>`
      : l.who
      ? `<div><span class="who" style="color:${CHAR_ART.CHARS[l.who].color}">${CHAR_ART.CHARS[l.who].name}</span>${esc(l.text)}</div>`
      : `<div class="n">${esc(l.text)}</div>`).join('');
    openMenuPanel(`<div class="panel" style="max-width:820px"><h2>對話紀錄</h2><div class="divider"></div><div class="log">${rows || '<div class="gallery-empty">還沒有對話</div>'}</div><div class="actions"><button class="btn" data-act="closemenu">返回</button></div></div>`);
  }
  function showGallery() {
    const era = SCRIPT.find((c) => c.panel === 'reveal');
    const items = era.items.map((it) => meta.unlocked.includes(it.id) ? it : { tag: '？？？', t: '尚未解鎖', d: '完成這個時代後解鎖。', locked: true });
    const person = meta.unlocked.includes(era.person.id);
    const quotes = meta.quotes.map((q) => `<div class="foot" style="text-align:left"><small style="color:#8e6a22">${esc(q.era)}</small><br>「${esc(q.text.replace(/\n/g, ''))}」</div>`).join('');
    openMenuPanel(`<div class="panel"><div class="eyebrow">ARCHIVE</div><h2>歷史圖鑑</h2><p class="sub">第一章・門徒與迫害</p>
      <div class="reveal">${cardsHTML(items)}<div class="person ${person ? '' : 'locked'}"><div class="portrait">${CHAR_ART.render('stephen', 'smile', '40 30 320 320')}</div><div><div class="label">人物</div><h3>${person ? esc(era.person.name) : '？？？'}</h3><p>${person ? esc(era.person.note) : '尚未解鎖'}</p></div></div></div>
      <h2 style="margin-top:18px;font-size:22px">羈絆回憶</h2>
      <div class="cards">${COMPANIONS.map((id) => {
        const b = meta.bondCards.find((x) => x.who === id), ch = CHAR_ART.CHARS[id];
        return `<div class="card bond-mini ${b ? '' : 'locked'}" style="--c:${ch.color}"><div class="cface">${miniFace(id)}</div><h3>${b ? esc(b.title) : '？？？'}</h3><p>${b ? `「${esc(b.line)}」` : `和${ch.name}的羈絆最深時解鎖`}</p></div>`;
      }).join('')}</div>
      <h2 style="margin-top:18px;font-size:22px">金句收藏</h2>${quotes || '<div class="gallery-empty">還沒有收藏的金句</div>'}
      <div class="actions"><button class="btn" data-act="closemenu">返回</button></div></div>`);
  }
  function showSystem() {
    openMenuPanel(`<div class="panel sysmenu" style="max-width:420px;text-align:center"><h2>選單</h2><div class="divider"></div>
      <div class="actions" style="flex-direction:column;align-items:stretch">
        <button class="btn ghost" data-act="comps">同伴與羈絆</button>
        <button class="btn ghost" data-act="auto">自動播放：${auto ? '開' : '關'}</button>
        <button class="btn ghost" data-act="log">對話紀錄</button>
        <button class="btn ghost" data-act="gallery">歷史圖鑑</button>
        <button class="btn ghost" data-act="fullscreen">全螢幕</button>
        <button class="btn ghost" data-act="title">回到標題畫面</button>
        <button class="btn ghost" data-act="restart">重新開始</button>
        <button class="btn" data-act="closemenu">返回遊戲</button></div></div>`);
  }

  // ---------- 開始／載入 ----------
  function resetStage() {
    Object.values(charEls).forEach((el) => el.remove());
    Object.keys(charEls).forEach((k) => delete charEls[k]);
    hideDialog(); closeOverlay(); clearTimeout(autoTimer);
  }
  function startNew() {
    resetStage(); S = fresh(); buildHud();
    $('#start').style.display = 'none'; $('#hud').style.display = ''; $('#toolbar').style.display = '';
    step();
  }
  function continueGame() {
    const sv = loadJSON(SAVE_KEY); if (!sv) return startNew();
    resetStage(); S = sv; S.pc = S.resume; buildHud();
    if (S.bg) setBg(S.bg, true);
    renderChars();
    $('#start').style.display = 'none'; $('#hud').style.display = ''; $('#toolbar').style.display = '';
    step();
  }
  function toTitle() {
    resetStage();
    $('#start').style.display = ''; $('#hud').style.display = 'none'; $('#toolbar').style.display = 'none';
    setBg('jerusalem', true);
    $('#btn-continue').style.display = loadJSON(SAVE_KEY) ? '' : 'none';
  }

  // ---------- 事件 ----------
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]');
    if (a) {
      e.stopPropagation();
      const act = a.dataset.act;
      if (act === 'cont') { closeOverlay(); waiting = null; step(); }
      else if (act === 'restart') { try { localStorage.removeItem(SAVE_KEY); } catch (er) { } resumeAfterMenu = null; startNew(); }
      else if (act === 'gallery') { if ($('#overlay .sysmenu')) closeMenuPanel(); showGallery(); }
      else if (act === 'comps') { if ($('#overlay .sysmenu')) closeMenuPanel(); showCompanions(); }
      else if (act === 'log') { closeMenuPanel(); showLog(); }
      else if (act === 'auto') { auto = !auto; $('#tb-auto').classList.toggle('on', auto); closeMenuPanel(); if (auto && waiting === 'say' && !typing) advance(); }
      else if (act === 'closemenu') closeMenuPanel();
      else if (act === 'title') { resumeAfterMenu = null; toTitle(); }
      else if (act === 'fullscreen') { const d = document.documentElement; (d.requestFullscreen || d.webkitRequestFullscreen || (() => { })).call(d); closeMenuPanel(); }
      return;
    }
  });
  $('#dialog').addEventListener('click', advance);
  $('#chars-hit').addEventListener('click', advance);
  document.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (waiting === 'say' && !$('#overlay').classList.contains('show')) advance(); }
  });
  $('#tb-auto').addEventListener('click', (e) => {
    e.stopPropagation(); auto = !auto; e.currentTarget.classList.toggle('on', auto);
    if (auto && waiting === 'say' && !typing) advance();
  });
  $('#tb-comps').addEventListener('click', (e) => { e.stopPropagation(); showCompanions(); });
  $('#tb-log').addEventListener('click', (e) => { e.stopPropagation(); showLog(); });
  $('#tb-gallery').addEventListener('click', (e) => { e.stopPropagation(); showGallery(); });
  $('#tb-menu').addEventListener('click', (e) => { e.stopPropagation(); showSystem(); });
  $('#btn-new').addEventListener('click', startNew);
  $('#btn-continue').addEventListener('click', continueGame);
  $('#btn-gallery').addEventListener('click', showGallery);

  toTitle();
})();
