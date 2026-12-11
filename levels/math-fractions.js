/* ที่มา: 11122569/IE3+Math_Q3_Revision+Test.pdf ข้อ 10–14 และ 18–20
   บอส = ข้อสอบจริงทุกข้อ (รูปครอปจากชีทครู) · ข้อสอบมีบวกลบเศษส่วน "ตัวส่วนไม่เท่ากัน" ต้องสอนการทำตัวส่วนให้เท่ากัน */
(function () {
  const F = Quest.f, BAR = Quest.fracBar, IMG = (n) => `levels/img/math-q${n}.png`;
  Quest.addLevel({
    id: 'math-fractions',
    title: 'Fractions',
    subtitle: 'เศษส่วน: ระบายสี เทียบ บวก ลบ — ข้อสอบทบทวน ข้อ 10–14, 18–20',
    goal: 'อ่านเศษส่วนจากรูป เทียบเศษส่วน และบวกลบเศษส่วนได้ แม้ตัวส่วนไม่เท่ากัน',
    monster: { name: 'Pizza Goblin', color: '#F29E4C' },
    sticker: { emoji: '🍕', name: 'Fraction Pizza' },

    teach: [
      { type: 'slide', title: 'เศษส่วนคืออะไร 🍕',
        html: `<div class="big-eq">${F(2, 5)}</div>
          <p><b>ตัวบน</b> = ระบายกี่ช่อง · <b>ตัวล่าง</b> = แบ่งทั้งหมดกี่ช่อง</p>${BAR(2, 5)}
          <div class="note">⚠️ วงกลมก็นับแบบเดียวกัน นับ <b>ชิ้นที่แรเงา</b> แล้วนับ <b>ชิ้นทั้งหมด</b> ให้ครบ</div>` },

      { prompt: 'What fraction is shaded?', visual: BAR(3, 4), choices: [F(3, 4), F(1, 4), F(4, 3), F(3, 3)], answer: 0 },

      { type: 'slide', title: 'เท่ากัน & เทียบขนาด 🟰',
        html: `<p><b>Equivalent fractions</b> = ระบายเท่ากันพอดี: ${F(1, 2)} = ${F(2, 4)} = ${F(4, 8)}</p>
          <p><b>Like fractions</b> = ตัวล่างเหมือนกัน เช่น ${F(2, 7)} กับ ${F(5, 7)}</p>
          <div class="note">ตัวบนเป็น 1 ทั้งคู่ → <b>ตัวล่างยิ่งเยอะ ชิ้นยิ่งเล็ก</b><br>${F(1, 2)} <b>greater than</b> ${F(1, 3)} (แบ่ง 2 ชิ้นใหญ่กว่าแบ่ง 3 ชิ้น)</div>` },

      { prompt: `${F(1, 4)} ___ ${F(1, 6)}`, choices: ['greater than', 'smaller than', 'equivalent'], answer: 0, keep: true, hint: 'ตัวบนเท่ากัน ดูว่าแบ่งชิ้นมากหรือน้อย' },

      { type: 'slide', title: 'บวก ลบ ตัวล่างเท่ากัน ➕',
        html: `<div class="big-eq">${F(7, 8)} − ${F(1, 8)} = ${F(6, 8)}</div>
          <div class="note">บวกลบแค่ <b>ตัวบน</b> · ตัวล่าง <b>เหมือนเดิม</b> (ห้ามเอาตัวล่างมาบวกกัน!)</div>` },

      { type: 'slide', title: 'ตัวล่างไม่เท่ากัน → ทำให้เท่ากันก่อน 🔧',
        html: `<p>ข้อสอบมีแบบนี้! ${F(2, 5)} + ${F(1, 10)}</p>
          <p>① หาตัวล่างใหม่ที่ทั้งคู่ไปถึงได้: 5 × <b>2</b> = 10</p>
          <p>② คูณ <b>บนและล่าง</b> ด้วยเลขเดียวกัน: ${F(2, 5)} = ${F('2×2', '5×2')} = ${F(4, 10)}</p>
          <div class="big-eq">${F(4, 10)} + ${F(1, 10)} = ${F(5, 10)}</div>
          <div class="note">ถ้าหาไม่เจอ ให้ <b>คูณตัวล่างทั้งสองตัว</b>: ${F(1, 3)} + ${F(3, 5)} → ตัวล่าง 3 × 5 = 15<br>
          ${F(1, 3)} = ${F(5, 15)} · ${F(3, 5)} = ${F(9, 15)} → ${F(5, 15)} + ${F(9, 15)} = ${F(14, 15)}</div>` },

      { prompt: `${F(1, 2)} + ${F(1, 4)} = ?`, choices: [F(3, 4), F(2, 6), F(2, 4), F(1, 6)], answer: 0, hint: `${F(1, 2)} = ${F(2, 4)}`, explain: `${F(2, 4)} + ${F(1, 4)} = ${F(3, 4)}` },
    ],

    practice: [
      { prompt: 'What fraction is shaded?', visual: BAR(1, 3), choices: [F(1, 3), F(2, 3), F(1, 2), F(3, 1)], answer: 0 },
      { prompt: `Which fraction is <b>equivalent</b> to ${F(1, 2)}?`, choices: [F(3, 6), F(1, 3), F(2, 3), F(3, 4)], answer: 0, hint: 'ลองคูณบนล่างด้วย 3' },
      { prompt: `${F(3, 5)} ___ ${F(4, 5)}`, choices: ['greater than', 'smaller than', 'equivalent fractions'], answer: 1, keep: true, explain: 'ตัวล่างเท่ากัน ดูตัวบน: 3 น้อยกว่า 4' },
      { prompt: `${F(1, 3)} + ${F(1, 6)} = ?`, choices: [F(3, 6), F(2, 9), F(2, 6), F(1, 9)], answer: 0, hint: `${F(1, 3)} = ${F(2, 6)}`, explain: `${F(2, 6)} + ${F(1, 6)} = ${F(3, 6)}` },
      { prompt: `${F(3, 4)} − ${F(5, 8)} = ?`, choices: [F(1, 8), F(2, 4), F(2, 8), F(1, 4)], answer: 0, hint: `${F(3, 4)} = ${F(6, 8)}`, explain: `${F(6, 8)} − ${F(5, 8)} = ${F(1, 8)}` },
      { type: 'fill', prompt: `${F(5, 6)} − ${F(1, 6)} = ? <small>(พิมพ์แบบ 4/6)</small>`, answer: ['4/6', '2/3'], explain: F(4, 6) },
    ],

    boss: [
      { no: 10, keep: true, prompt: 'What <b>fraction</b> is <u>shaded</u>?', img: IMG(10), choices: [F(1, 5), F(2, 5), F(3, 5), F(4, 5)], answer: 1, hint: 'นับช่องสีเทา แล้วนับช่องทั้งหมด', explain: 'แรเงา 2 จาก 5 ช่อง' },
      { no: 11, keep: true, prompt: 'Which set has <u>equivalent fractions</u>?', img: IMG(11), choices: ['Set A', 'Set B', 'Set C', 'Fraction'], answer: 0, hint: 'หาคู่ที่แรเงา "เท่ากัน" พอดี', explain: `Set A: ${F(2, 4)} กับ ${F(4, 8)} แรเงาครึ่งวงเท่ากัน` },
      { no: 12, keep: true, prompt: '<u>Compare</u> fractions.', img: IMG(12), choices: ['equivalent fractions', 'like fractions', 'smaller than', 'greater than'], answer: 3, hint: 'ตัวบนเป็น 1 ทั้งคู่ ตัวล่างน้อยกว่า = ชิ้นใหญ่กว่า', explain: `${F(1, 2)} <b>greater than</b> ${F(1, 3)}` },
      { no: 13, keep: true, prompt: `What is the <u>sum</u> of these fractions? ${F(1, 3)} + ${F(3, 5)} = ☐`, choices: [F(5, 15), F(9, 15), F(10, 15), F(14, 15)], answer: 3, hint: 'ตัวล่าง 3 × 5 = 15', explain: `${F(5, 15)} + ${F(9, 15)} = ${F(14, 15)}` },
      { no: 14, keep: true, prompt: `What is the <u>difference</u> of these fractions? ${F(2, 3)} − ${F(5, 9)} = ☐`, choices: [F(1, 9), F(2, 9), F(3, 9), F(4, 9)], answer: 0, hint: `3 × 3 = 9 → ${F(2, 3)} = ${F('?', 9)}`, explain: `${F(6, 9)} − ${F(5, 9)} = ${F(1, 9)}` },
      { no: 18, type: 'fill', prompt: 'What fraction is <u>shaded</u>? <small>(พิมพ์แบบ 1/2)</small>', img: IMG(18), answer: ['3/6', '1/2'], hint: 'วงกลมแบ่งกี่ชิ้น? แรเงากี่ชิ้น?', explain: `แบ่ง 6 ชิ้น แรเงา 3 ชิ้น = ${F(3, 6)}` },
      { no: 19, type: 'fill', prompt: `Find the <u>sum</u>. ${F(2, 5)} + ${F(1, 10)} = ? <small>(พิมพ์แบบ 1/2)</small>`, answer: ['5/10', '1/2'], hint: `${F(2, 5)} = ${F(4, 10)}`, explain: `${F(4, 10)} + ${F(1, 10)} = ${F(5, 10)}` },
      { no: 20, type: 'fill', prompt: `Find the <b>difference</b>. ${F(7, 8)} − ${F(1, 8)} = ? <small>(พิมพ์แบบ 1/2)</small>`, answer: ['6/8', '3/4'], hint: 'ตัวล่างเท่ากันแล้ว ลบแค่ตัวบน', explain: `${F(7, 8)} − ${F(1, 8)} = ${F(6, 8)}` },
    ],
  });
})();
