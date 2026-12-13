/* ที่มา: 11122569/IE3+Math_Q3_Revision+Test.pdf ข้อ 1–9 และ 15–17
   บอส = ข้อสอบจริงทุกข้อ (โจทย์ ตัวเลือก ลำดับ a–d และรูปครอปจากชีทครู)
   ฝึกฝน = ข้อแนวเดียวกันที่เปลี่ยนตัวเลข เพื่อให้น้องเข้าใจจริง ไม่ใช่จำคำตอบ */
(function () {
  const IMG = (n) => `levels/img/math-q${n}.png`;
  const BOX = (t) => `<br><span class="big-eq" style="display:inline-block;font-size:26px;padding:2px 12px;margin:6px 0 0">${t}</span>`;
  Quest.addLevel({
    id: 'math-measure',
    title: 'Length, Mass & Capacity',
    subtitle: 'ความยาว น้ำหนัก ปริมาตร — ข้อสอบทบทวน ข้อ 1–9, 15–17',
    goal: 'จำ 3 สูตรเปลี่ยนหน่วย อ่านสเกลบนเหยือกกับตาชั่งได้ แล้วทำข้อสอบทบทวนของครูให้ถูกทุกข้อ',
    monster: { name: 'Professor Scale', color: '#E89B2F' },
    sticker: { emoji: '📏', name: 'Measure Master' },

    teach: [
      { type: 'slide', title: '3 สูตรวิเศษ ✨', say: 'One metre is one hundred centimetres. One kilogram is one thousand grams. One litre is one thousand millilitres.',
        html: `<div class="big-eq">📏 1 m = 100 cm</div><div class="big-eq">⚖️ 1 kg = 1,000 g</div><div class="big-eq">🥛 1 L = 1,000 ml</div>
          <div class="note">มีแค่ <b>เมตร</b> ที่เป็น 100 · ที่เหลือเป็น 1,000 หมด</div>` },

      { prompt: '1 kg = ? g', choices: ['1,000 g', '100 g', '10 g', '10,000 g'], answer: 0 },

      { type: 'slide', title: 'แยกหน่วยใหญ่ออกมา 🔪',
        html: `<p>ในข้อสอบมีกล่องให้เติมแบบนี้ 👇</p>
          <div class="big-eq">506 cm = <u>5</u> m <u>6</u> cm</div>
          <div class="big-eq">3260 g = <u>3</u> kg <u>260</u> g</div>
          <div class="note">เคล็ดลับ: <b>cm</b> ตัด 2 หลักท้าย · <b>g / ml</b> ตัด 3 หลักท้าย<br>⚠️ กับดัก: 506 cm ไม่ใช่ 5 m <b>60</b> cm</div>` },

      { prompt: '407 cm = ?', choices: ['4 m 7 cm', '4 m 70 cm', '40 m 7 cm', '4 m 700 cm'], answer: 0, hint: 'ตัด 2 หลักท้ายออกมาเป็น cm' },

      { type: 'slide', title: 'อ่านสเกลบนเหยือก 🥛',
        html: `<img class="sheetimg" src="${IMG(5)}" alt="เหยือก 2 ใบจากข้อสอบ ข้อ 5">
          <p>ระหว่าง 500 กับ 1000 มี 5 ช่อง → <b>ช่องละ 100 ml</b> (ครูชี้ลูกศร → 100 ไว้ที่ช่องแรก)</p>
          <div class="note">ใบซ้ายน้ำถึง <b>1000 ml</b> · ใบขวานับขึ้นได้ 4 ช่อง = <b>400 ml</b></div>` },

      { type: 'slide', title: 'โจทย์ปัญหา: บวก ลบ คูณ 🧮',
        html: `<p><b>total</b> → บวก ➕ · <b>left / to reach full</b> → ลบ ➖ · <b>5 times</b> / <b>4 sticks</b> → คูณ ✖️</p>
          <div class="big-eq">120 g × 5 = 600 g</div>
          <div class="big-eq">1,500 ml − 1,250 ml = 250 ml</div>
          <div class="note">📝 ข้อ 17: เหยือกนี้เต็มที่ <b>200 ml</b> (เลขบนสุดของสเกล) ไม่ใช่ 1,000 ml นะ!</div>` },
    ],

    // ฝึกฝน: แนวเดียวกับข้อสอบ แต่เปลี่ยนตัวเลข
    practice: [
      { type: 'fill', prompt: '2 m = ? cm', answer: ['200'], unit: 'cm', numeric: true, hint: '1 m = 100 cm' },
      { prompt: '2450 g = ?', choices: ['2 kg 450 g', '2 kg 45 g', '24 kg 50 g', '2 kg 4 g'], answer: 0, hint: 'ตัด 3 หลักท้ายเป็นกรัม' },
      { type: 'match', prompt: 'จับคู่ให้เท่ากัน', pairs: [['1 m', '100 cm'], ['1 kg', '1,000 g'], ['1 L', '1,000 ml'], ['4 kg 500 g', '4,500 g']] },
      { prompt: 'A pencil is 15 cm. How long are 3 pencils?', choices: ['45 cm', '18 cm', '35 cm', '30 cm'], answer: 0, hint: '3 แท่ง = คูณ 3', explain: '15 × 3 = 45 cm' },
      { prompt: 'Tom had 2,000 ml of juice. He drank 750 ml. How much is left?', choices: ['1,250 ml', '2,750 ml', '1,350 ml', '750 ml'], answer: 0, hint: 'left = ลบ', explain: '2,000 − 750 = 1,250 ml' },
      { type: 'fill', prompt: 'From the school to the park is 230 m. From the park to the shop is 145 m. What is the total distance?', answer: ['375'], unit: 'm', numeric: true, hint: 'total = บวก', explain: '230 + 145 = 375 m' },
    ],

    // บอส: ข้อสอบจริงของครู (ลำดับตัวเลือกตรงกระดาษ)
    boss: [
      { no: 1, keep: true, prompt: 'What is the <u>length</u> of 4 golf clubs?', img: IMG(1), choices: ['4 metres', '5 metres', '6 metres', '7 metres'], answer: 0, hint: 'ไม้ 1 อัน = 1 metre', explain: '1 m × 4 = 4 metres' },
      { no: 2, keep: true, prompt: 'What is <b>506 cm in metres</b>?' + BOX('506 cm = ___ m ___ cm'), choices: ['5 m 6 cm', '5 m 60 cm', '50 m 6 cm', '5 m 600 cm'], answer: 0, hint: 'ตัด 2 หลักท้าย (06) ออกมาเป็น cm' },
      { no: 3, keep: true, prompt: '<u>How heavy</u> is the baby in kilograms and grams?' + BOX('3260 g = ___ kg ___ g'), img: IMG(3), choices: ['3 kg 26 g', '3 kg 2 g', '3 kg 0 g', '3 kg 260 g'], answer: 3, hint: 'ตัด 3 หลักท้ายเป็นกรัม' },
      { no: 4, keep: true, prompt: 'The mass of an eraser is <u>120 g</u>. A scissors mass is <u>5 times</u> as heavy as the eraser. <b>What is the total mass</b> of the scissors?' + BOX('120 g × 5 = ___ g'), choices: ['240 g', '360 g', '480 g', '600 g'], answer: 3, hint: '5 times = คูณ 5', explain: '120 × 5 = 600 g' },
      { no: 5, keep: true, prompt: 'What is the <u>total volume</u> of water in the <b>2 containers</b>?', img: IMG(5), choices: ['1 L 400 ml', '1 L 500 ml', '1 L 450 ml', '1 L 550 ml'], answer: 0, hint: 'ช่องละ 100 ml · ใบขวาน้ำถึงกี่ช่อง?', explain: '1,000 ml + 400 ml = 1,400 ml = 1 L 400 ml' },
      { no: 6, keep: true, prompt: 'Lisa went jogging and she brought <b>1,500 ml</b> of water. She drank <b>1,250 ml</b> of water. How much water she had <u>left</u>?', choices: ['250 ml', '2,750 ml', '1000 ml', '2000 ml'], answer: 0, hint: 'left = ลบ', explain: '1,500 − 1,250 = 250 ml' },
      { no: 7, keep: true, prompt: 'Each stick is <b>20 cm</b>. Which statement is <b>not correct</b>?', img: IMG(7), choices: ['Each stick is 10 cm.', 'Each stick is 20 cm.', 'There are 4 sticks.', '4 sticks = 80 cm'], answer: 0, hint: 'โจทย์ถามหาข้อที่ <b>ผิด</b>', explain: 'โจทย์บอกว่าไม้ละ 20 cm ข้อ "Each stick is 10 cm" จึงผิด' },
      { no: 8, keep: true, prompt: 'Which statement is <u>correct</u>?', img: IMG(8), choices: ['5 brief case weighs 4,500 grams.', '5 brief case weighs 4,300 grams.', 'The table is heavy.', '5 brief case weighs 4,000 grams.'], answer: 0, hint: '4 kg = 4,000 g แล้วบวก 500 g', explain: '4 kg 500 g = 4,000 + 500 = 4,500 g' },
      { no: 9, keep: true, prompt: 'What is the <u>capacity</u> of the <b>3 containers</b>?', img: IMG(9), choices: ['3000 ml', '300 L', '2,400 ml', '400 ml'], answer: 2, hint: 'ดูระดับน้ำในแต่ละใบ: ใบที่ 1 กับ 2 อยู่ที่ขีด 1000 ml ใบที่ 3 อยู่ต่ำกว่าขีด 500 ml', explain: 'ใบที่ 1 = 1000 ml · ใบที่ 2 = 1000 ml · ใบที่ 3 = 400 ml (ระดับน้ำต่ำกว่าขีด 500) → 1000 + 1000 + 400 = <b>2,400 ml</b> <small>(ลูกศร 1000 ml ชี้ที่ขีดบนสุดของใบที่ 3 ไม่ใช่ระดับน้ำ)</small>'},
      { no: 15, type: 'fill', prompt: 'Andrew jogged from <b>Cone A to Cone C</b>. What is the <u>total distance</u> from Cone A to Cone C?', img: IMG(15), answer: ['774'], unit: 'm', numeric: true, hint: 'A→B บวก B→C', explain: '450 + 324 = 774 m' },
      { no: 16, type: 'fill', prompt: 'Harry weighs <b>40 kg</b> and Bobby weighs <b>35 kg</b>. What is the <u>total mass</u> of Harry and Bobby?', answer: ['75'], unit: 'kg', numeric: true, hint: 'total = บวก', explain: '40 + 35 = 75 kg' },
      { no: 17, type: 'fill', prompt: 'How much water must you pour into the beaker to reach its full capacity?', img: IMG(17), answer: ['20'], unit: 'ml', numeric: true, hint: 'เหยือกเต็มที่เลขบนสุด (200 ml) ตอนนี้มีน้ำ 180 ml', explain: '200 − 180 = 20 ml' },
    ],
  });
})();
