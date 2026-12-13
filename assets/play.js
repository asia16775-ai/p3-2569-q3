/* หน้าเล่นด่าน (play.html): วอร์มอัป → เรียนรู้ → ฝึกฝน → บอส → รางวัล */
(function () {
  const Q = window.Quest, el = Q.el;
  const PHASES = [['warm', '🔥', 'วอร์มอัป'], ['teach', '📖', 'เรียนรู้'], ['practice', '⚔️', 'ฝึกฝน'], ['boss', '👾', 'บอส']];
  let lv, isl, stage, run;

  const setPhase = (ph) => {
    document.querySelectorAll('.phases li').forEach((li) => {
      const i = PHASES.findIndex((p) => p[0] === li.dataset.ph), cur = PHASES.findIndex((p) => p[0] === ph);
      li.className = i < cur ? 'past' : i === cur ? 'now' : '';
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const buddySays = (msg, mood = 'happy') => {
    const s = Q.load();
    return `<div class="coach">${Q.buddy(Q.buddyStage(Q.totalStars(s)), mood)}<div class="bubble">${msg}</div></div>`;
  };

  /* ---------- หน้าเริ่ม ---------- */
  function intro() {
    const s = Q.load(), st = s.levels[lv.id] || {};
    stage.innerHTML = `<div class="intro">
      <div class="vs"><div>${Q.buddy(Q.buddyStage(Q.totalStars(s)), 'wow')}<b>${s.name || 'หนู'} + โมจิ</b></div><div class="vs-x">VS</div>
      <div>${Q.boss(lv.monster.color || isl.color, 'grr')}<b>${lv.monster.name}</b></div></div>
      <h1>${lv.title}</h1><p class="sub">${lv.subtitle || ''}</p>
      ${lv.goal ? `<div class="goal">🎯 <b>ภารกิจ:</b> ${lv.goal}</div>` : ''}
      <button class="btn big start">เริ่มผจญภัย ➜</button>
      <div class="jump">${st.done ? '<button data-to="practice">ข้ามไปฝึกฝน</button><button data-to="boss">สู้บอสเลย</button>' : ''}</div></div>`;
    stage.querySelector('.start').onclick = () => { Q.sfx('tap'); warm(); };
    stage.querySelectorAll('.jump button').forEach((b) => (b.onclick = () => (b.dataset.to === 'boss' ? boss() : practice())));
  }

  /* ---------- วอร์มอัป: ข้อที่เคยผิด + ทบทวนด่านเก่า ---------- */
  function warm() {
    const s = Q.load();
    // วอร์มอัปดึงเฉพาะด่านในเกาะ (วิชา) เดียวกัน: เปิดวิทย์แล้วต้องไม่เจอข้อคณิต
    const isl = ((Q.course && Q.course.islands) || []).find((x) => (x.levels || []).includes(lv.id));
    const sameSubject = (id) => !isl || isl.levels.includes(id);
    let refs = s.wrong.filter((w) => w.lv !== lv.id && sameSubject(w.lv) && Q.getQ(w)).slice(0, 3);
    if (refs.length < 3) {
      const pool = [];
      Object.keys(s.levels).filter((id) => id !== lv.id && sameSubject(id) && s.levels[id].done && Q.levels[id])
        .forEach((id) => (Q.levels[id].boss || []).forEach((q, i) => pool.push({ lv: id, ph: 'boss', i })));
      pool.sort(() => Math.random() - 0.5);
      refs = refs.concat(pool.slice(0, 3 - refs.length));
    }
    if (!refs.length) return teach();
    setPhase('warm');
    let k = 0;
    const next = () => {
      if (k >= refs.length) return teach();
      const r = refs[k++], wasWrong = Q.load().wrong.some((w) => w.lv === r.lv && w.ph === r.ph && w.i === r.i);
      stage.innerHTML = `${buddySays(wasWrong ? '🔁 ข้อนี้เคยพลาด ลองแก้มือกัน!' : `ทบทวนเรื่องเก่าก่อนนะ (${k}/${refs.length})`)}<div class="qbox"></div>`;
      Q.ask(stage.querySelector('.qbox'), Q.getQ(r), (first) => { if (first) Q.dropWrong(r); next(); });
    };
    next();
  }

  /* ---------- เรียนรู้: สไลด์ + คำถามแทรก ---------- */
  function teach() {
    const items = lv.teach || [];
    if (!items.length) return practice();
    setPhase('teach');
    let k = 0;
    const show = () => {
      const it = items[k], last = k === items.length - 1, isCheck = !!it.prompt;
      stage.innerHTML = `<div class="slidewrap"><div class="dots">${items.map((x, i) => `<i class="${i === k ? 'on' : i < k ? 'past' : ''} ${x.prompt ? 'q' : ''}"></i>`).join('')}</div>
        <div class="slide ${isCheck ? 'check' : ''}"></div>
        <div class="nav"><button class="btn ghost prev" ${k ? '' : 'disabled'}>◀ ก่อนหน้า</button><button class="btn next" ${isCheck ? 'disabled' : ''}>${last ? 'ไปฝึกฝนกัน ➜' : 'ต่อไป ▶'}</button></div></div>`;
      const box = stage.querySelector('.slide');
      if (isCheck) {
        box.innerHTML = `<div class="checktag">✋ เช็กความเข้าใจ</div><div class="qbox"></div>`;
        Q.ask(box.querySelector('.qbox'), it, () => { k === items.length - 1 ? practice() : (k++, show()); });
      } else {
        box.innerHTML = `<h2>${it.title || ''}${it.say ? ' <button class="say big" title="ฟังเสียง">🔊</button>' : ''}</h2><div class="sbody">${it.html || ''}</div>${it.img ? `<img src="${it.img}" alt="">` : ''}`;
        if (it.say) box.querySelector('.say').onclick = () => Q.say(it.say, it.lang);
        box.querySelectorAll('[data-say]').forEach((b) => (b.onclick = () => Q.say(b.dataset.say, b.dataset.lang || it.lang)));
      }
      stage.querySelector('.prev').onclick = () => { if (k) { k--; show(); } };
      stage.querySelector('.next').onclick = () => { Q.sfx('tap'); last ? practice() : (k++, show()); };
    };
    show();
  }

  /* ---------- ฝึกฝน ---------- */
  function practice() {
    const qs = lv.practice || [];
    if (!qs.length) return boss();
    setPhase('practice');
    let k = 0;
    const next = () => {
      if (k >= qs.length) return boss();
      const i = k++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      stage.innerHTML = `<div class="progress"><span style="width:${(i / qs.length) * 100}%"></span></div><p class="count">ข้อ ${i + 1} จาก ${qs.length}</p><div class="qbox"></div>`;
      Q.ask(stage.querySelector('.qbox'), qs[i], (first) => {
        run.correct += first ? 1 : 0;
        if (!first) Q.addWrong({ lv: lv.id, ph: 'practice', i });
        next();
      });
    };
    next();
  }

  /* ---------- บอส: ตอบถูก = โจมตี ---------- */
  function boss() {
    const qs = lv.boss || [];
    setPhase('boss');
    const color = lv.monster.color || isl.color;
    let hp = qs.length, k = 0, first = 0;
    stage.innerHTML = `<div class="arena"><div class="fighter me">${Q.buddy(Q.buddyStage(Q.totalStars(Q.load())), 'happy')}</div>
      <div class="fighter foe"><div class="hp"><b>${lv.monster.name}</b><div class="bar"><span></span></div></div><div class="bsvg">${Q.boss(color, 'grr')}</div></div></div>
      <p class="count"></p><div class="qbox"></div>`;
    const bar = stage.querySelector('.bar span'), foe = stage.querySelector('.bsvg'), me = stage.querySelector('.me'), cnt = stage.querySelector('.count');
    const ask = () => {
      if (k >= qs.length) return result(first, qs.length);
      const i = k++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      cnt.textContent = `ข้อ ${i + 1} จาก ${qs.length}`;
      // ติดตามว่าตอบผิดหรือไม่ เพื่อให้บอสหัวเราะทันที
      const qbox = stage.querySelector('.qbox');
      const obs = new MutationObserver(() => {
        if (qbox.querySelector('.feed.no')) {
          foe.innerHTML = Q.boss(color, 'laugh'); me.classList.remove('ouch'); void me.offsetWidth; me.classList.add('ouch');
          setTimeout(() => (foe.innerHTML = Q.boss(color, 'grr')), 900);
        }
      });
      obs.observe(qbox, { childList: true, subtree: true });
      Q.ask(qbox, qs[i], (ok) => {
        obs.disconnect();
        if (ok) first++; else Q.addWrong({ lv: lv.id, ph: 'boss', i });
        hp--; Q.sfx('hit');
        bar.style.width = (hp / qs.length) * 100 + '%';
        foe.innerHTML = Q.boss(color, 'hurt'); foe.classList.remove('hit'); void foe.offsetWidth; foe.classList.add('hit');
        me.classList.remove('atk'); void me.offsetWidth; me.classList.add('atk');
        setTimeout(() => { if (hp > 0) foe.innerHTML = Q.boss(color, 'grr'); ask(); }, 650);
      });
    };
    ask();
  }

  /* ---------- รางวัล ---------- */
  function result(first, total) {
    const ratio = total ? first / total : 1;
    const stars = total - first <= 1 ? 3 : ratio >= 0.7 ? 2 : 1; // ผิดได้ 1 ข้อยังได้ 3 ดาว
    const s = Q.load(), st = s.levels[lv.id] || {};
    const newSticker = !s.stickers.includes(lv.id);
    const coins = (run.correct + first) * 5 + stars * 10;
    const before = Q.totalStars(s);
    s.levels[lv.id] = { done: true, stars: Math.max(st.stars || 0, stars), plays: (st.plays || 0) + 1, last: Date.now() };
    s.coins += coins;
    if (newSticker) s.stickers.push(lv.id);
    Q.save(s);
    const grew = Q.buddyStage(Q.totalStars(s)) > Q.buddyStage(before);
    document.querySelectorAll('.phases li').forEach((li) => (li.className = 'past'));
    stage.innerHTML = `<div class="result">
      <h1>ชนะแล้ว! 🎉</h1><p class="sub">${lv.monster.name} ยอมแพ้ไปแล้ว</p>
      <div class="bigstars">${[1, 2, 3].map((n) => `<i class="${stars >= n ? 'on' : ''}" style="--d:${n * 0.25}s">★</i>`).join('')}</div>
      <p class="score">ตอบถูกตั้งแต่ครั้งแรก ${first} จาก ${total} ข้อ</p>
      <div class="loot"><div class="coin">🪙 +${coins}</div>${newSticker ? `<div class="newstk"><span>${lv.sticker.emoji}</span><small>ได้สติกเกอร์ใหม่!<br><b>${lv.sticker.name}</b></small></div>` : ''}</div>
      ${grew ? buddySays('ว้าว ฉันโตขึ้นแล้ว! ดูของใหม่บนหัวฉันสิ', 'wow') : buddySays(stars < 3 ? 'เล่นอีกรอบเพื่อเก็บให้ครบ 3 ดาวไหม?' : 'สุดยอดเลย ได้ครบ 3 ดาว!')}
      <div class="nav"><a class="btn ghost" href="play.html?level=${lv.id}">↻ เล่นอีกครั้ง</a><a class="btn" href="index.html">กลับแผนที่ 🗺️</a></div></div>`;
    Q.sfx('win'); Q.confetti();
  }

  Q.play = () => {
    stage = document.getElementById('stage');
    const id = new URLSearchParams(location.search).get('level');
    document.getElementById('mute').onclick = () => { const s = Q.load(); s.mute = !s.mute; Q.save(s); document.getElementById('mute').textContent = s.mute ? '🔇' : '🔊'; };
    document.getElementById('mute').textContent = Q.load().mute ? '🔇' : '🔊';
    Q.loadAll(() => {
      lv = Q.levels[id];
      if (!lv || !Q.isOpen(id, Q.load())) { stage.innerHTML = '<div class="intro"><h1>ด่านนี้ยังเปิดไม่ได้</h1><a class="btn" href="index.html">กลับแผนที่</a></div>'; return; }
      isl = Q.islandOf(id);
      document.documentElement.style.setProperty('--theme', isl.color);
      document.title = lv.title + ' · ' + Q.course.title;
      document.getElementById('lvname').textContent = `${isl.icon} ${lv.title}`;
      document.querySelector('.phases').innerHTML = PHASES.map(([k, e, t]) => `<li data-ph="${k}"><span>${e}</span>${t}</li>`).join('');
      run = { correct: 0 };
      intro();
    });
  };
})();
