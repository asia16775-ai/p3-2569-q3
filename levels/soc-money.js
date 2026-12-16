/* ที่มา: 16122569/IMG_20261213_0001.jpg + 0002.jpg (สแกนชุดแรก) และ 215716_0 + 215717_0 (ชุดใหม่ที่ตัวหนังสือชัดกว่า) — ชีท "Social Studies 3" (ไม่มีเฉลยครู)
          + 215718_0.jpg (ชีทเพิ่ม: Write either the word income or expenses ข้อ 1–3)
   ด่านนี้ = ข้อ 4, 7, 12, 13, 14 (ปรนัย) + Read each sentence ข้อ 4–6 + ชีทเพิ่ม ข้อ 1–3 (เขียน income หรือ expenses)
   บอส = ข้อสอบจริง โจทย์ตรงกระดาษ · ตัวเลือกกระดาษใช้เลข 1–4 ตัวเกมแสดงเป็น a–d ตามลำดับเดิม
   คำตอบเฉลยคิดเอง (ชีทไม่มีเฉลย): ข้อ 4=3, 7=3 (Saving), 12=3, 13=3, 14=2, เขียน: income / income / expenses
   ⚠️ สแกนชุดแรกข้อ 4 ตัวเลือก 1 = "It makes us lose money." และข้อ 13 ตัวเลือก 1 = "Toy spend…" แต่ชุดใหม่ (215716) เป็น "It makes us use money." และ "To spend…" → เกมใช้ตามชุดใหม่ (คำตอบถูกเหมือนเดิม)
   ป้าย no: B4–B6 = ข้อ 4–6 ในส่วนเขียนตอบ (Read each sentence) · C1–C3 = ชีทเพิ่ม (Write either the word income or expenses) */
(function () {
  Quest.addLevel({
    id: 'soc-money',
    title: 'Income, Saving & Spending',
    subtitle: 'รายได้ รายจ่าย การออม — Social Studies ข้อ 4, 7, 12, 13, 14 เขียนตอบ 4–6 และ income/expenses เพิ่มเติม',
    goal: 'แยก income (เงินที่ได้) กับ expenses (เงินที่จ่าย) ได้ รู้ว่าการออมสำคัญยังไง และรู้ว่าก่อนซื้อของต้องคิดอะไร',
    monster: { name: 'Count Coin', color: '#E8B93A' },
    sticker: { emoji: '🐷', name: 'Piggy Saver' },

    teach: [
      { type: 'slide', title: 'Income และ Expenses 💰', say: 'Income is money we earn. Expenses are money we spend.', lang: 'en',
        html: `<div class="cards">
          <div class="card" style="--c:#D8F2D0"><div class="em">💵</div><b>Income</b>เงินที่ได้รับ เช่น เงินที่<b>earned</b> จากการทำงาน เงินที่<b>received</b> จากการขายของ เงินเดือน (salary)</div>
          <div class="card" style="--c:#FFD9D2"><div class="em">🧸</div><b>Expenses</b>เงินที่จ่ายออก เช่น เงินที่<b>spent</b> ซื้อของเล่น ซื้ออาหาร</div></div>
          <div class="note">จำคำใบ้: <b>earned / received / earning</b> → income · <b>spent / buying</b> → expenses<br>ตัวอย่าง: ขายไข่ที่ตลาดได้เงิน → income · ซื้อกระเป๋าใหม่ → expenses</div>` },

      { type: 'fill', prompt: 'Money <u>spent</u> on a snack. Write <u>income or expenses</u>.', answer: ['expenses', 'expense'], hint: 'spent = จ่ายออก', explain: 'spent = จ่ายออก → expenses' },

      { type: 'slide', title: 'ใครได้ income จากการทำงาน? 👩‍🏫', say: 'A teacher earns income by working.', lang: 'en',
        html: `<table class="vocab">
          <tr><td>👩‍🏫 A teacher <b>receiving a salary</b></td><td>✅ ได้เงินจากการทำงาน = <b>earns income</b></td></tr>
          <tr><td>📺 Watching TV</td><td>❌ ไม่ได้ทำงาน</td></tr>
          <tr><td>🎮 Playing a game</td><td>❌ ไม่ได้ทำงาน</td></tr>
          <tr><td>🛒 Buying groceries</td><td>❌ นี่คือการจ่ายเงิน (expenses)</td></tr></table>` },

      { prompt: 'Which person <u>earns income</u> by working?', choices: ['A teacher receiving a salary', 'A child playing a game', 'A shopper buying groceries', 'My grandma is watching TV'], answer: 0, hint: 'earns income = ได้เงินจากการทำงาน', explain: 'ครูที่ได้เงินเดือน = earns income' },

      { type: 'slide', title: 'Spending · Saving · Sharing 🐷', say: 'Saving means keeping money for later.', lang: 'en',
        html: `<div class="cards">
          <div class="card" style="--c:#FFE7B8"><div class="em">🛍️</div><b>Spending</b>ใช้เงินซื้อของ</div>
          <div class="card" style="--c:#D8F2D0"><div class="em">🐷</div><b>Saving</b>เก็บเงินไว้ใช้ทีหลัง</div>
          <div class="card" style="--c:#CDE8FF"><div class="em">🤝</div><b>Sharing</b>แบ่งปันให้คนอื่น</div></div>
          <div class="note">ทำไมต้องออม? → <b>It helps us prepare for future needs.</b> ช่วยให้เรามีเงินใช้ในอนาคต</div>` },

      { prompt: 'Mina gets 200 baht. She keeps 50 baht for later. What is she doing?', choices: ['Saving', 'Buying', 'Sharing', 'Spending'], answer: 0, hint: 'keeps for later = เก็บไว้ใช้ทีหลัง', explain: 'keep for later = saving' },

      { type: 'slide', title: 'วางแผนก่อนใช้เงิน 📝', say: 'A simple expense plan helps us manage our money wisely.', lang: 'en',
        html: `<div class="note">📋 <b>Simple expense plan</b> (แผนรายจ่ายง่าย ๆ) → ช่วยให้เรา <b>manage our money wisely</b> ใช้เงินอย่างฉลาด</div>
          <div class="big-eq">ก่อนซื้ออะไร ถามตัวเอง 🤔</div>
          <div class="note">✅ ฉัน <b>need</b> มันไหม (จำเป็นไหม)<br>✅ ฉัน <b>can afford</b> มันไหม (เงินพอไหม)</div>
          <div class="note">❌ ซื้อเลยไม่ต้องคิด · ❌ ใช้เงินหมดทุกบาท</div>` },

      { prompt: 'Why should we make a <u>simple expense plan</u>?', choices: ['To manage our money wisely', 'To spend all our money', 'To avoid saving money', 'To buy everything we want'], answer: 0, hint: 'แผนช่วยให้ใช้เงินอย่างไร?', explain: 'วางแผนรายจ่าย → จัดการเงินอย่างฉลาด' },
    ],

    practice: [
      { prompt: 'Which one is <u>income</u>?', choices: ['Money a nurse gets from working', 'Money spent on a snack', 'Money used to buy shoes', 'Money lost on the road'], answer: 0, hint: 'income = เงินที่ได้', explain: 'เงินจากการทำงาน = income' },
      { type: 'fill', prompt: 'Money <u>spent</u> on a drink. Write <u>income or expenses</u>.', answer: ['expenses', 'expense'], hint: 'spent = จ่ายออก', explain: 'spent → expenses' },
      { type: 'fill', prompt: 'Money a taxi driver <u>gets</u> from driving. Write <u>income or expenses</u>.', answer: ['income'], hint: 'ได้เงินจากการทำงาน', explain: 'ได้เงินจากการทำงาน → income' },
      { prompt: 'Nok gets 300 baht. She keeps 100 baht for later. What is she doing?', choices: ['Saving', 'Sharing', 'Buying', 'Spending'], answer: 0, hint: 'keeps for later', explain: 'keep for later = saving' },
      { prompt: 'Why is <u>saving money</u> important?', choices: ['It helps us prepare for future needs.', 'It makes us use money.', 'It helps us buy unnecessary things.', 'It helps us spend all our money.'], answer: 0, explain: 'ออมเงินเพื่อใช้ในอนาคต' },
      { prompt: 'What should you do <u>before buying</u> a toy?', choices: ['Decide if you need it and can afford it', 'Buy it immediately', 'Spend all your money', 'No need to think'], answer: 0, hint: 'need + can afford', explain: 'คิดก่อนว่าจำเป็นและเงินพอไหม' },
      { type: 'match', prompt: 'จับคู่คำกับความหมาย', pairs: [['Income', 'เงินที่ได้รับ'], ['Expenses', 'เงินที่จ่ายออก'], ['Saving', 'เก็บเงินไว้ใช้ทีหลัง'], ['Sharing', 'แบ่งปันให้คนอื่น']] },
      { prompt: 'What does a simple expense plan help us do?', choices: ['Manage our money wisely', 'Spend all our money', 'Avoid saving money', 'Buy everything we want'], answer: 0, explain: 'วางแผนรายจ่ายเพื่อจัดการเงินอย่างฉลาด' },
    ],

    // บอส: ข้อสอบจริง (ข้อ 4, 7, 12, 13, 14 และ Read each sentence ข้อ 4–6)
    boss: [
      { no: 4, keep: true, prompt: 'Why is <u>saving money</u> important?', choices: ['It makes us use money.', 'It helps us spend all our money.', 'It helps us prepare for future needs.', 'It helps us buy unnecessary things.'], answer: 2, hint: 'saving = เก็บไว้ใช้ทีหลัง', explain: 'ออมเงินช่วยให้เราเตรียมพร้อมสำหรับความต้องการในอนาคต' },
      { no: 7, keep: true, prompt: 'Jang receives 100 baht. She <u>keeps</u> 40 baht for later. What is <u>she doing</u>?', choices: ['Buying', 'Sharing', 'Saving', 'Spending'], answer: 2, hint: 'keeps for later = เก็บไว้ใช้ทีหลัง', explain: 'เก็บไว้ใช้ทีหลัง = Saving (ออม)' },
      { no: 12, keep: true, prompt: 'Which person <u>earns income</u> by working?', choices: ['My grandma is watching TV', 'A child playing a game', 'A teacher receiving a salary', 'A shopper buying groceries'], answer: 2, hint: 'earns income = ได้เงินจากการทำงาน', explain: 'ครูที่ได้เงินเดือน = earns income ข้ออื่นไม่ได้ทำงานหาเงิน' },
      { no: 13, keep: true, prompt: 'Why should we make a <u>simple expense plan</u>?', choices: ['To spend all our money', 'To avoid saving money', 'To manage our money wisely', 'To buy everything we want'], answer: 2, hint: 'แผนรายจ่ายช่วยให้ใช้เงินอย่างไร?', explain: 'วางแผนรายจ่าย → จัดการเงินอย่างฉลาด' },
      { no: 14, keep: true, prompt: 'What should you do <u>before buying</u> something?', choices: ['No need to think just buy directly', 'Decide if you need it and can afford it', 'Buy it immediately', 'Spend all your money'], answer: 1, hint: 'ต้องคิดก่อนซื้อ', explain: 'คิดก่อนว่าจำเป็น (need) และเงินพอ (can afford) หรือไม่' },
      { no: 'B4', type: 'fill', prompt: '<small>Read each sentence. Write <u>income or expenses</u> the blank.</small><br>Money <u>earned</u> from working.', answer: ['income', 'incomes'], hint: 'earned = ได้เงินมา', explain: 'เงินที่ได้จากการทำงาน = <b>income</b>' },
      { no: 'B5', type: 'fill', prompt: '<small>Read each sentence. Write <u>income or expenses</u> the blank.</small><br>Money <u>received</u> from selling vegetables.', answer: ['income', 'incomes'], hint: 'received = ได้รับเงิน', explain: 'เงินที่ได้จากการขายผัก = <b>income</b>' },
      { no: 'B6', type: 'fill', prompt: '<small>Read each sentence. Write <u>income or expenses</u> the blank.</small><br>Money <u>spent</u> on toys.', answer: ['expenses', 'expense'], hint: 'spent = จ่ายออก', explain: 'เงินที่จ่ายซื้อของเล่น = <b>expenses</b>' },
      { no: 'C1', type: 'fill', prompt: '<small>Write either the word <u>income</u> or <u>expenses</u> in the blanks below.</small><br>Buying a new bag in the store:', answer: ['expenses', 'expense'], hint: 'ซื้อของ = จ่ายเงินออก', explain: 'ซื้อกระเป๋า = จ่ายเงิน → <b>expenses</b>' },
      { no: 'C2', type: 'fill', prompt: '<small>Write either the word <u>income</u> or <u>expenses</u> in the blanks below.</small><br>Receiving money from selling eggs in the market:', answer: ['income', 'incomes'], hint: 'receiving = ได้รับเงิน', explain: 'ได้เงินจากการขายไข่ → <b>income</b>' },
      { no: 'C3', type: 'fill', prompt: '<small>Write either the word <u>income</u> or <u>expenses</u> in the blanks below.</small><br>Earning money from a job:', answer: ['income', 'incomes'], hint: 'earning = ได้เงินมา', explain: 'ได้เงินจากการทำงาน → <b>income</b>' },
    ],
  });
})();
