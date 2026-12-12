/* =========================================================
   Quest Engine — ตัวเกมกลาง (เขียนครั้งเดียว ใช้ทุกเทอม)
   ห้ามใส่เนื้อหาบทเรียนในไฟล์นี้ เนื้อหาอยู่ใน levels/*.js
   ========================================================= */
(function () {
  const Q = (window.Quest = { levels: {}, course: null });

  /* ---------- ลงทะเบียน ---------- */
  Q.setCourse = (c) => (Q.course = c);
  Q.addLevel = (lv) => (Q.levels[lv.id] = lv);

  Q.allLevelIds = () => Q.course.islands.flatMap((i) => i.levels || []);
  Q.islandOf = (id) => Q.course.islands.find((i) => (i.levels || []).includes(id));

  // โหลดไฟล์ด่านทั้งหมดด้วย <script> (ใช้ได้ทั้งบน GitHub Pages และเปิดไฟล์ตรง)
  Q.loadAll = (done) => {
    const ids = Q.allLevelIds();
    let left = ids.length;
    if (!left) return done();
    ids.forEach((id) => {
      const s = document.createElement('script');
      s.src = 'levels/' + id + '.js';
      s.onload = s.onerror = () => { if (--left === 0) done(); };
      document.head.appendChild(s);
    });
  };

  /* ---------- เซฟความคืบหน้า (อยู่ในเครื่องน้อง) ---------- */
  const blank = () => ({ name: '', levels: {}, coins: 0, stickers: [], wrong: [], mute: false });
  const key = () => 'quest:' + Q.course.termId;
  Q.load = () => {
    try { return Object.assign(blank(), JSON.parse(localStorage.getItem(key()) || '{}')); }
    catch (e) { return blank(); }
  };
  Q.save = (s) => localStorage.setItem(key(), JSON.stringify(s));
  Q.totalStars = (s) => Object.values(s.levels).reduce((a, l) => a + (l.stars || 0), 0);
  Q.buddyStage = (stars) => (stars >= 16 ? 3 : stars >= 9 ? 2 : stars >= 4 ? 1 : 0);
  Q.isOpen = (id, s) => {
    if (new URLSearchParams(location.search).get('all') === '1') return true;
    const isl = Q.islandOf(id); if (!isl) return false;
    const i = isl.levels.indexOf(id);
    return i === 0 || !!(s.levels[isl.levels[i - 1]] || {}).done;
  };

  /* ---------- เสียง (สังเคราะห์ ไม่ต้องมีไฟล์) ---------- */
  let ac;
  const SFX = {
    tap: [[520, 0.04]], good: [[660, 0.08], [880, 0.14]], bad: [[240, 0.12], [190, 0.18]],
    hit: [[320, 0.05], [140, 0.16]], coin: [[988, 0.06], [1319, 0.16]],
    win: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.35]],
  };
  Q.sfx = (name) => {
    if (Q.load().mute) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    let t = ac.currentTime;
    (SFX[name] || []).forEach(([f, d]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = name === 'bad' || name === 'hit' ? 'square' : 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + d); t += d * 0.9;
    });
  };
  Q.say = (text, lang) => {
    if (!('speechSynthesis' in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ' '));
    u.lang = { en: 'en-US', zh: 'zh-CN', th: 'th-TH' }[lang || 'en'] || lang;
    u.rate = lang === 'zh' ? 0.7 : 0.85;
    speechSynthesis.speak(u);
  };

  /* ---------- ตัวช่วยสำหรับไฟล์ด่าน ---------- */
  Q.f = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  Q.fracBar = (n, d, color) => {
    const w = 300, h = 56, cw = w / d;
    let r = '';
    for (let i = 0; i < d; i++)
      r += `<rect x="${4 + i * cw}" y="4" width="${cw}" height="${h}" fill="${i < n ? color || '#FFB547' : '#fff'}" stroke="#2B2A33" stroke-width="3"/>`;
    return `<svg class="fracbar" viewBox="0 0 ${w + 8} ${h + 8}">${r}</svg>`;
  };
  Q.zh = (hanzi, pinyin) => `<ruby class="zh">${hanzi}<rt>${pinyin}</rt></ruby>`;

  /* ---------- ตัวละคร ---------- */
  Q.buddy = (stage = 0, mood = 'happy') => {
    const mouth = {
      happy: '<path d="M52 74 Q64 88 76 74" fill="none" stroke="#2B2A33" stroke-width="4" stroke-linecap="round"/>',
      wow: '<ellipse cx="64" cy="78" rx="7" ry="9" fill="#2B2A33"/>',
      sad: '<path d="M52 82 Q64 72 76 82" fill="none" stroke="#2B2A33" stroke-width="4" stroke-linecap="round"/>',
    }[mood];
    const acc = [
      '',
      '<path d="M64 22 C60 8 46 6 44 14 C52 14 58 18 64 22 Z M64 22 C68 6 84 6 86 14 C78 14 70 18 64 22Z" fill="#6CCB7C" stroke="#2B2A33" stroke-width="3"/>',
      '<path d="M30 92 Q64 108 98 92 L98 102 Q64 118 30 102Z" fill="#F2665E" stroke="#2B2A33" stroke-width="3"/>',
      '<path d="M40 26 L46 8 L56 20 L64 4 L72 20 L82 8 L88 26 Z" fill="#FFD23F" stroke="#2B2A33" stroke-width="3" stroke-linejoin="round"/>',
    ];
    let extra = '';
    for (let i = 1; i <= stage; i++) extra += acc[i];
    return `<svg class="buddy" viewBox="0 0 128 124"><path d="M64 22 C100 22 112 50 110 78 C108 106 88 116 64 116 C40 116 20 106 18 78 C16 50 28 22 64 22Z" fill="#4FC1C6" stroke="#2B2A33" stroke-width="4"/>
      <ellipse cx="38" cy="82" rx="8" ry="5" fill="#FF8FA3" opacity=".7"/><ellipse cx="90" cy="82" rx="8" ry="5" fill="#FF8FA3" opacity=".7"/>
      <circle cx="48" cy="60" r="7" fill="#2B2A33"/><circle cx="80" cy="60" r="7" fill="#2B2A33"/>
      <circle cx="50" cy="57" r="2.4" fill="#fff"/><circle cx="82" cy="57" r="2.4" fill="#fff"/>${mouth}${extra}</svg>`;
  };
  Q.boss = (color = '#8C7BF0', mood = 'grr') => {
    const face = {
      grr: '<path d="M58 96 L66 88 L74 96 L82 88 L90 96 L98 88 L106 96" fill="none" stroke="#2B2A33" stroke-width="4" stroke-linejoin="round"/>',
      laugh: '<path d="M54 88 Q82 122 110 88 Z" fill="#2B2A33"/><path d="M62 92 L102 92" stroke="#fff" stroke-width="4"/>',
      hurt: '<path d="M60 100 Q82 86 104 100" fill="none" stroke="#2B2A33" stroke-width="4"/>',
    }[mood];
    const eyes = mood === 'hurt'
      ? '<path d="M56 58 L70 70 M70 58 L56 70 M94 58 L108 70 M108 58 L94 70" stroke="#2B2A33" stroke-width="5" stroke-linecap="round"/>'
      : '<circle cx="63" cy="64" r="11" fill="#fff" stroke="#2B2A33" stroke-width="3"/><circle cx="101" cy="64" r="11" fill="#fff" stroke="#2B2A33" stroke-width="3"/><circle cx="66" cy="66" r="5" fill="#2B2A33"/><circle cx="98" cy="66" r="5" fill="#2B2A33"/><path d="M50 48 L74 56 M114 48 L90 56" stroke="#2B2A33" stroke-width="5" stroke-linecap="round"/>';
    return `<svg class="bosssvg" viewBox="0 0 164 150"><path d="M40 34 L30 6 L58 26Z M124 34 L134 6 L106 26Z" fill="#fff" stroke="#2B2A33" stroke-width="4" stroke-linejoin="round"/>
      <path d="M82 22 C130 22 150 56 148 92 C146 128 120 144 82 144 C44 144 18 128 16 92 C14 56 34 22 82 22Z" fill="${color}" stroke="#2B2A33" stroke-width="4"/>
      <path d="M16 96 L4 110 L20 112 M148 96 L160 110 L144 112" fill="none" stroke="#2B2A33" stroke-width="4" stroke-linecap="round"/>${eyes}${face}</svg>`;
  };

  /* ---------- DOM ---------- */
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase().replace(/[\s,'’"“”]/g, '').replace(/[.!?]+$/, '').trim(); // ไม่สนช่องว่าง คอมมา อะพอสทรอฟี และจุดท้ายประโยค
  Q.el = el;

  Q.toast = (msg) => {
    const t = el(`<div class="toast">${msg}</div>`);
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('out'), 1400);
    setTimeout(() => t.remove(), 1900);
  };

  Q.confetti = () => {
    const c = el('<canvas class="confetti"></canvas>');
    document.body.appendChild(c);
    const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#FFB547', '#F2665E', '#6CCB7C', '#4FC1C6', '#8C7BF0', '#FFD23F'];
    const P = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, r: Math.random() * 6.28, s: 6 + Math.random() * 8, c: cols[(Math.random() * cols.length) | 0] }));
    const t0 = performance.now();
    (function f(t) {
      x.clearRect(0, 0, c.width, c.height);
      P.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.r += 0.1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (t - t0 < 3200) requestAnimationFrame(f); else c.remove();
    })(t0);
  };

  /* ---------- คำถาม ----------
     Q.ask(box, q, onDone(firstTry))  รองรับ mc / fill / match / order
  */
  Q.ask = (box, q, onDone) => {
    const type = (q.type !== 'slide' && q.type) || (q.pairs ? 'match' : q.items ? 'order' : q.choices ? 'mc' : 'fill');
    let tries = 0, finished = false;
    const sayBtn = q.say ? `<button class="say" title="ฟังเสียง">🔊</button>` : '';
    const card = el(`<div class="qcard">
      ${q.no ? `<div class="exam">📄 ข้อสอบจริง ข้อ ${q.no}</div>` : ''}
      <div class="qprompt">${sayBtn}<div>${q.prompt}</div></div>
      ${q.img ? `<img class="qimg" src="${q.img}" alt="">` : ''}${q.visual || ''}
      <div class="qbody"></div><div class="qfeed"></div></div>`);
    box.innerHTML = ''; box.appendChild(card);
    if (q.say) card.querySelector('.say').onclick = () => Q.say(q.say, q.lang);
    const body = card.querySelector('.qbody'), feed = card.querySelector('.qfeed');

    const finish = (reveal) => {
      if (finished) return; finished = true;
      const first = tries === 0;
      Q.sfx(reveal ? 'tap' : 'good');
      const praise = first ? ['เก่งมาก!', 'เยี่ยมไปเลย!', 'ถูกต้อง!', 'สุดยอด!'][(Math.random() * 4) | 0] : reveal ? 'จำไว้นะ คราวหน้าทำได้แน่!' : 'ถูกแล้ว! พยายามดีมาก';
      feed.innerHTML = `<div class="feed ${reveal ? 'reveal' : 'ok'}"><b>${praise}</b>${q.explain ? `<div class="explain">${q.explain}</div>` : ''}<button class="btn go">ไปต่อ ➜</button></div>`;
      feed.querySelector('.go').onclick = () => onDone(first);
      feed.querySelector('.go').focus({ preventScroll: true });
      feed.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const miss = (revealFn) => {
      tries++;
      Q.sfx('bad');
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      if (tries >= 2 && revealFn) { revealFn(); finish(true); return; }
      feed.innerHTML = `<div class="feed no"><b>ยังไม่ใช่ ลองอีกทีนะ</b>${q.hint ? `<div class="explain">💡 ${q.hint}</div>` : ''}</div>`;
    };

    if (type === 'mc') {
      const opts = q.keep ? q.choices.map((c, i) => [c, i]) : shuffle(q.choices.map((c, i) => [c, i]));
      body.innerHTML = `<div class="choices ${opts.some(([c]) => String(c).length > 28) ? 'long' : ''}"></div>`;
      const wrap = body.firstChild;
      opts.forEach(([c, i], k) => {
        const b = el(`<button class="choice"><span class="tag">${'abcdef'[k] || ''}</span><span>${c}</span></button>`);
        b.onclick = () => {
          if (finished || b.disabled) return;
          if (i === q.answer) { b.classList.add('right'); finish(false); }
          else {
            b.classList.add('wrong'); b.disabled = true;
            miss(() => wrap.querySelectorAll('.choice').forEach((x, kk) => { if (opts[kk][1] === q.answer) x.classList.add('right'); }));
          }
        };
        wrap.appendChild(b);
      });
    }

    if (type === 'fill' && q.count > 1) {
      // เติมหลายช่อง เช่น "Name four types of rubbish" — ทุกช่องต้องอยู่ในรายการคำตอบและห้ามซ้ำกัน
      const ans = [].concat(q.answer).map(norm);
      body.innerHTML = `<form class="fill multi">${Array.from({ length: q.count }, (_, i) => `<label><span>${i + 1}.</span><input autocomplete="off" placeholder="คำตอบที่ ${i + 1}"></label>`).join('')}<button class="btn">ตอบ</button></form>`;
      const f = body.firstChild, ins = [...f.querySelectorAll('input')];
      f.onsubmit = (e) => {
        e.preventDefault(); if (finished) return;
        if (ins.some((x) => !x.value.trim())) return Q.toast(`ต้องตอบให้ครบ ${q.count} ช่องนะ`);
        const seen = new Set(); let ok = true;
        ins.forEach((x) => {
          const v = norm(x.value), good = ans.includes(v) && !seen.has(v);
          seen.add(v); x.classList.toggle('right', good); x.classList.toggle('bad', !good); if (!good) ok = false;
        });
        if (ok) finish(false);
        else miss(() => (q.show || q.answer).slice(0, q.count).forEach((a, i) => { ins[i].value = a; ins[i].classList.remove('bad'); ins[i].classList.add('right'); }));
      };
    } else if (type === 'fill') {
      const ans = [].concat(q.answer);
      body.innerHTML = `<form class="fill"><input ${q.numeric ? 'inputmode="numeric"' : ''} autocomplete="off" placeholder="พิมพ์คำตอบ">${q.unit ? `<span class="unit">${q.unit}</span>` : ''}<button class="btn">ตอบ</button></form>`;
      const f = body.firstChild, inp = f.querySelector('input');
      f.onsubmit = (e) => {
        e.preventDefault(); if (finished || !inp.value.trim()) return;
        if (ans.some((a) => norm(a) === norm(inp.value))) { inp.classList.add('right'); finish(false); }
        else miss(() => { inp.value = ans[0]; inp.classList.add('right'); });
      };
      setTimeout(() => inp.focus({ preventScroll: true }), 50);
    }

    if (type === 'match') {
      const left = q.pairs.map((p, i) => [p[0], i]), right = shuffle(q.pairs.map((p, i) => [p[1], i]));
      body.innerHTML = '<div class="match"><div class="col l"></div><div class="col r"></div></div>';
      let sel = null, got = 0, mistake = false;
      const mk = (side, [t, i]) => {
        const b = el(`<button class="tile">${t}</button>`); b.dataset.i = i;
        b.onclick = () => {
          if (b.classList.contains('done') || finished) return;
          Q.sfx('tap');
          if (side === 'l') { body.querySelectorAll('.l .tile').forEach((x) => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
          if (!sel) { b.classList.add('nudge'); setTimeout(() => b.classList.remove('nudge'), 400); return; }
          if (sel.dataset.i === b.dataset.i) {
            sel.classList.remove('sel'); sel.classList.add('done'); b.classList.add('done'); sel = null;
            if (++got === q.pairs.length) { tries = mistake ? 1 : 0; finish(false); }
          } else {
            mistake = true; Q.sfx('bad'); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450);
          }
        };
        return b;
      };
      left.forEach((p) => body.querySelector('.l').appendChild(mk('l', p)));
      right.forEach((p) => body.querySelector('.r').appendChild(mk('r', p)));
      feed.innerHTML = '<div class="feed tip">แตะซ้าย แล้วแตะขวาที่คู่กัน</div>';
    }

    if (type === 'order') {
      let pool = shuffle(q.items.map((t, i) => [t, i]));
      if (pool.every(([, i], k) => i === k) && pool.length > 1) pool.reverse();
      const picked = [];
      body.innerHTML = '<div class="order"><div class="slot"></div><div class="pool"></div><button class="btn check" disabled>ตรวจคำตอบ</button></div>';
      const slot = body.querySelector('.slot'), pl = body.querySelector('.pool'), chk = body.querySelector('.check');
      const draw = () => {
        slot.innerHTML = picked.length ? '' : '<span class="ph">แตะคำด้านล่างเรียงตามลำดับ</span>';
        pl.innerHTML = '';
        picked.forEach((p, k) => { const b = el(`<button class="tile on">${p[0]}</button>`); b.onclick = () => { if (finished) return; picked.splice(k, 1); pool.push(p); Q.sfx('tap'); draw(); }; slot.appendChild(b); });
        pool.forEach((p, k) => { const b = el(`<button class="tile">${p[0]}</button>`); b.onclick = () => { if (finished) return; pool.splice(k, 1); picked.push(p); Q.sfx('tap'); draw(); }; pl.appendChild(b); });
        chk.disabled = pool.length > 0;
      };
      chk.onclick = () => {
        if (finished) return;
        if (picked.every(([, i], k) => i === k)) { slot.classList.add('right'); finish(false); }
        else miss(() => { picked.sort((a, b) => a[1] - b[1]); draw(); slot.classList.add('right'); });
      };
      draw();
    }
  };

  /* ---------- อ้างอิงข้อ (สำหรับสมุดข้อผิด) ---------- */
  Q.getQ = (r) => { const lv = Q.levels[r.lv]; return lv && lv[r.ph] && lv[r.ph][r.i]; };
  Q.addWrong = (r) => { const s = Q.load(); if (!s.wrong.some((w) => w.lv === r.lv && w.ph === r.ph && w.i === r.i)) s.wrong.push(r); Q.save(s); };
  Q.dropWrong = (r) => { const s = Q.load(); s.wrong = s.wrong.filter((w) => !(w.lv === r.lv && w.ph === r.ph && w.i === r.i)); Q.save(s); };
})();
