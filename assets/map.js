/* หน้าแผนที่โลก (index.html) */
(function () {
  const Q = window.Quest, el = Q.el;

  // สร้างรูปเกาะแบบก้อนนุ่ม ๆ จาก seed (ทุกเกาะหน้าตาต่างกันแต่คงที่)
  function blob(cx, cy, r, seed, n = 10, wob = 0.18) {
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2, rr = r * (1 - wob / 2 + rnd() * wob);
      return [cx + Math.cos(a) * rr * 1.25, cy + Math.sin(a) * rr * 0.8];
    });
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
    }
    return d + 'Z';
  }

  function drawMap() {
    const s = Q.load(), C = Q.course;
    let g = '';
    // คลื่นทะเล
    for (let y = 40; y < 640; y += 70)
      for (let x = (y / 70) % 2 ? 30 : 80; x < 1000; x += 120)
        g += `<path d="M${x},${y} q10,-8 20,0 t20,0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
    C.islands.forEach((isl, k) => {
      const ids = isl.levels || [], done = ids.filter((id) => (s.levels[id] || {}).done).length;
      const stars = ids.reduce((a, id) => a + ((s.levels[id] || {}).stars || 0), 0);
      const soon = !ids.length;
      const { x, y, r = 110 } = isl;
      g += `<g class="isl ${soon ? 'soon' : ''}" data-id="${isl.id}" tabindex="0" role="button" aria-label="${isl.name}">
        <path d="${blob(x, y + 14, r + 4, k + 3)}" fill="#2B2A33" opacity=".18"/>
        <path d="${blob(x, y, r + 14, k + 3)}" fill="#FCE3A8" stroke="#2B2A33" stroke-width="4"/>
        <path d="${blob(x, y - 6, r - 6, k + 7, 9, 0.28)}" fill="${soon ? '#C9C4B8' : isl.color}" stroke="#2B2A33" stroke-width="4"/>
        <text x="${x}" y="${y + 6}" class="isl-icon" text-anchor="middle">${isl.icon}</text>
        <g transform="translate(${x},${y + r * 0.8 + 6})">
          <rect x="-92" y="-22" width="184" height="44" rx="12" fill="#fff" stroke="#2B2A33" stroke-width="4"/>
          <text y="9" text-anchor="middle" class="isl-name">${isl.name}</text>
        </g>
        ${soon ? `<text x="${x}" y="${y - r * 0.55}" text-anchor="middle" class="isl-soon">เร็ว ๆ นี้</text>`
          : `<g transform="translate(${x + r * 0.95},${y - r * 0.6})"><circle r="30" fill="#FFD23F" stroke="#2B2A33" stroke-width="4"/><text y="2" text-anchor="middle" class="isl-count">${done}/${ids.length}</text><text y="18" text-anchor="middle" class="isl-star">★${stars}</text></g>`}
      </g>`;
    });
    document.getElementById('map').innerHTML = `<svg viewBox="0 0 1000 640" class="mapsvg">${g}</svg>`;
    document.querySelectorAll('.isl').forEach((n) => {
      const open = () => openIsland(n.dataset.id);
      n.onclick = open; n.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
  }

  function openIsland(id) {
    const isl = Q.course.islands.find((i) => i.id === id), s = Q.load();
    Q.sfx('tap');
    if (!isl.levels || !isl.levels.length) return Q.toast('เกาะนี้ยังสร้างไม่เสร็จ รอพี่ก่อนน้า');
    const nodes = isl.levels.map((lid, k) => {
      const lv = Q.levels[lid], st = s.levels[lid] || {}, open = Q.isOpen(lid, s);
      const stars = [1, 2, 3].map((n) => `<i class="${(st.stars || 0) >= n ? 'on' : ''}">★</i>`).join('');
      if (!lv) return `<div class="node locked" style="--k:${k}"><div class="dot">?</div><div class="lbl">ไม่พบไฟล์ ${lid}.js</div></div>`;
      return `<a class="node ${open ? '' : 'locked'} ${st.done ? 'done' : ''}" style="--k:${k}" ${open ? `href="play.html?level=${lid}${location.search.includes('all=1') ? '&all=1' : ''}"` : ''}>
        <div class="dot" style="--c:${isl.color}">${open ? k + 1 : '🔒'}</div>
        <div class="lbl"><b>${lv.title}</b><small>${lv.subtitle || ''}</small><span class="stars">${stars}</span></div></a>`;
    }).join('');
    const sheet = el(`<div class="sheet-bg"><div class="sheet" style="--c:${isl.color}">
      <button class="x" aria-label="ปิด">✕</button>
      <h2><span>${isl.icon}</span>${isl.name}</h2><p class="sub">${isl.nameTh || ''}</p>
      <div class="path">${nodes}</div></div></div>`);
    document.body.appendChild(sheet);
    const close = () => sheet.remove();
    sheet.onclick = (e) => { if (e.target === sheet) close(); }; // ห้ามคืนค่า false: จะไปบล็อกลิงก์ในด่าน
    sheet.querySelector('.x').onclick = close;
  }

  function hud() {
    const s = Q.load(), stars = Q.totalStars(s);
    document.getElementById('coins').textContent = s.coins;
    document.getElementById('stars').textContent = stars;
    document.getElementById('mute').textContent = s.mute ? '🔇' : '🔊';
    document.getElementById('buddy').innerHTML = Q.buddy(Q.buddyStage(stars), 'happy');
    const next = [4, 9, 16].find((n) => n > stars);
    document.getElementById('bubble').innerHTML = s.name
      ? (next ? `สวัสดี ${s.name}! เก็บอีก <b>${next - stars} ดาว</b> ฉันจะได้ของใหม่` : `${s.name} สุดยอด! ฉันโตเต็มที่แล้ว 👑`)
      : 'สวัสดี! ฉันชื่อโมจิ';
  }

  function album() {
    const s = Q.load();
    const all = Q.allLevelIds().map((id) => Q.levels[id]).filter(Boolean);
    const cards = all.map((lv) => {
      const has = s.stickers.includes(lv.id);
      return `<div class="stk ${has ? 'has' : ''}"><div class="em">${has ? lv.sticker.emoji : '?'}</div><small>${has ? lv.sticker.name : 'ยังไม่ได้'}</small></div>`;
    }).join('');
    const m = el(`<div class="sheet-bg"><div class="sheet"><button class="x">✕</button><h2><span>📒</span>สมุดสติกเกอร์</h2>
      <p class="sub">ได้แล้ว ${s.stickers.length} / ${all.length} — ผ่านด่านใหม่เพื่อเก็บให้ครบ!</p><div class="album">${cards}</div></div></div>`);
    document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m || e.target.classList.contains('x')) m.remove(); };
  }

  function report() {
    const s = Q.load();
    const lines = Q.allLevelIds().filter((id) => Q.levels[id]).map((id) => {
      const st = s.levels[id] || {};
      return `${st.done ? '✅' : '⬜'} ${Q.levels[id].title}  ${'★'.repeat(st.stars || 0)}${st.plays ? ` (เล่น ${st.plays} ครั้ง)` : ''}`;
    });
    const wrong = s.wrong.map((w) => Q.getQ(w)).filter(Boolean).map((q) => '• ' + q.prompt.replace(/<[^>]+>/g, '').slice(0, 70));
    const txt = `📋 ผลของ ${s.name || 'น้อง'} — ${Q.course.title}\n⭐ ${Q.totalStars(s)} ดาว · 🪙 ${s.coins} เหรียญ\n\n${lines.join('\n')}\n\n❌ ข้อที่ยังผิดอยู่ (${wrong.length}):\n${wrong.join('\n') || '— ไม่มี เก่งมาก!'}`;
    const m = el(`<div class="sheet-bg"><div class="sheet"><button class="x">✕</button><h2><span>📮</span>ส่งผลให้พี่</h2>
      <p class="sub">กดคัดลอก แล้วไปวางในแชทส่งให้พี่นะ</p><pre class="report"></pre><button class="btn copy">📋 คัดลอก</button></div></div>`);
    m.querySelector('pre').textContent = txt;
    document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m || e.target.classList.contains('x')) m.remove(); };
    m.querySelector('.copy').onclick = () => navigator.clipboard.writeText(txt).then(() => Q.toast('คัดลอกแล้ว!'), () => Q.toast('คัดลอกไม่ได้ ลองกดค้างที่ข้อความแทน'));
  }

  function askName() {
    const m = el(`<div class="sheet-bg"><form class="sheet name">${Q.buddy(0, 'wow')}<h2>ยินดีต้อนรับสู่โลกผจญภัย!</h2>
      <p class="sub">${Q.course.title}<br>ก่อนออกเดินทาง บอกชื่อเล่นหน่อยสิ</p>
      <input maxlength="16" placeholder="ชื่อเล่นของหนู" required><button class="btn">ออกเดินทาง ➜</button></form></div>`);
    document.body.appendChild(m);
    m.querySelector('form').onsubmit = (e) => {
      e.preventDefault(); const s = Q.load(); s.name = m.querySelector('input').value.trim(); Q.save(s);
      Q.sfx('win'); m.remove(); hud();
    };
  }

  Q.home = () => {
    document.getElementById('title').textContent = Q.course.title;
    document.title = Q.course.title;
    Q.loadAll(() => {
      drawMap(); hud();
      if (!Q.load().name) askName();
    });
    document.getElementById('mute').onclick = () => { const s = Q.load(); s.mute = !s.mute; Q.save(s); hud(); };
    document.getElementById('albumBtn').onclick = album;
    document.getElementById('reportBtn').onclick = report;
    document.getElementById('buddy').onclick = () => { Q.sfx('coin'); document.getElementById('buddy').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-18px)' }, { transform: 'translateY(0)' }], 350); };
  };
})();
