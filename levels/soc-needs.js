/* ที่มา: 16122569/IMG_20261213_0001.jpg + 0002.jpg และ 215716_0 + 215717_0 — ชีท "Social Studies 3" (ไม่มีเฉลยครู)
          + 215718_0.jpg (ชีทเพิ่ม: Sort your answer in the box ข้อ 1–3)
   ด่านนี้ = ข้อ 1, 2, 3, 5 (ปรนัย) + Answer the questions ข้อ 1–3 (เขียนตอบ: drink / eat / live) + Sort your answer in the box ข้อ 1–3 (ป้าย D1–D3)
   บอส = ข้อสอบจริง โจทย์ตรงกระดาษ · ตัวเลือกกระดาษใช้เลข 1–4 ตัวเกมแสดงเป็น a–d ตามลำดับเดิม
   คำตอบเฉลยคิดเอง (ชีทไม่มีเฉลย): ข้อ 1=1, 2=4, 3=Shelter, 5=4, เขียน: water / food / shelter(house)
   เนื้อหาสอนที่เพิ่มจากความรู้ทั่วไปเพื่อให้ตอบข้อสอบได้: การ์ด Clothing/Medicine, Goods vs Services */
(function () {
  const W = (list) => list.flatMap((a) => [a, 'a ' + a, 'the ' + a]);
  Quest.addLevel({
    id: 'soc-needs',
    title: 'Needs, Goods & Services',
    subtitle: 'ปัจจัยพื้นฐาน สินค้าและบริการ — Social Studies ข้อ 1, 2, 3, 5 เขียนตอบ 1–3 และ Sort the box',
    goal: 'บอกได้ว่าอะไรคือ basic needs (food, clothing, medicine, shelter) แต่ละอย่างช่วยเรายังไง และรู้ว่า goods and services ช่วยตอบสนองความต้องการของคน',
    monster: { name: 'Mr. Wanty', color: '#4FA3E0' },
    sticker: { emoji: '🏠', name: 'Needs Hero' },

    teach: [
      { type: 'slide', title: 'Basic Needs 🏠 สิ่งที่ต้องมีเพื่อมีชีวิต', say: 'Food, clothing, medicine and shelter are our basic needs.', lang: 'en',
        html: `<div class="cards">
          <div class="card" style="--c:#FFE7B8"><div class="em">🍚</div><b>Food</b>อาหาร</div>
          <div class="card" style="--c:#CDE8FF"><div class="em">👕</div><b>Clothing</b>เสื้อผ้า</div>
          <div class="card" style="--c:#D8F2D0"><div class="em">💊</div><b>Medicine</b>ยา</div>
          <div class="card" style="--c:#FFD9D2"><div class="em">🏠</div><b>Shelter</b>ที่อยู่อาศัย</div></div>
          <div class="note">📝 ข้อสอบชอบถาม: <b>Which group contains basic needs?</b> → ตอบ <b>Food, clothing, medicine, and shelter</b></div>` },

      { prompt: 'Which group contains <u>basic needs</u>?', choices: ['Food, clothing, medicine, and shelter', 'Toys, games, candy, and dolls', 'Phone, tablets, toys, and jewelry', 'Cars, games, watches, and bicycles'], answer: 0, hint: 'basic needs = ของที่ต้องมีจริง ๆ ไม่ใช่ของเล่น', explain: 'อาหาร เสื้อผ้า ยา ที่อยู่ คือปัจจัยพื้นฐาน' },

      { type: 'slide', title: 'Needs ไม่เหมือน Wants 🎮',
        html: `<table class="vocab">
          <tr><td><b>Needs</b> ต้องมี</td><td>Food · Clothing · Medicine · Shelter</td></tr>
          <tr><td><b>Wants</b> อยากได้</td><td>Toys · Games · Candy · Dolls · Phone · Tablets · Jewelry · Watches · Bicycles · Cars</td></tr></table>
          <div class="note">ถ้าไม่มีอาหารหรือที่อยู่ เราอยู่ไม่ได้ แต่ถ้าไม่มีของเล่น เรายังอยู่ได้ → ของเล่น = <b>wants</b></div>` },

      { type: 'slide', title: 'แต่ละอย่างช่วยเราอย่างไร 💡', say: 'Food gives us energy and helps us grow. Shelter is a safe place to live.', lang: 'en',
        html: `<table class="vocab">
          <tr><td>🍚 <b>Food</b></td><td>ให้พลังงานและช่วยให้เราเติบโต (gives us <b>energy</b> and helps us <b>grow</b>)</td></tr>
          <tr><td>🏠 <b>Shelter</b></td><td>ที่ปลอดภัยให้ครอบครัวอยู่ กันฝน (a <b>safe place</b> to <b>live</b>, protects us from rain)</td></tr>
          <tr><td>👕 <b>Clothing</b></td><td>ปกป้องร่างกาย ให้ความอบอุ่น</td></tr>
          <tr><td>💊 <b>Medicine</b></td><td>ช่วยให้หายป่วย</td></tr></table>
          <div class="note">💧 ตอนกระหายน้ำเราดื่ม <b>water</b> · อยู่อย่างปลอดภัยกับครอบครัวที่ <b>shelter / house</b></div>` },

      { prompt: 'What is the <u>benefit of food</u>?', choices: ['It gives us energy and helps us grow.', 'It protects us from rain.', 'It gives us a place to live.', 'It keeps our body dry.'], answer: 0, hint: 'อาหารให้อะไรกับร่างกาย?', explain: 'Food → energy + grow ส่วน "protects from rain / place to live" คือ shelter' },
      { prompt: 'Which basic need provides a <u>safe place</u> for a family to live?', choices: ['Shelter', 'Food', 'Medicine', 'Clothing'], answer: 0, hint: 'safe place = ที่ปลอดภัย', explain: 'Shelter = ที่อยู่อาศัย' },

      { type: 'slide', title: 'Goods and Services 🛍️', say: 'Goods and services help meet people\'s needs.', lang: 'en',
        html: `<div class="cards">
          <div class="card" style="--c:#FFE7B8"><div class="em">🍞</div><b>Goods</b>สินค้า จับต้องได้ เช่น ขนมปัง เสื้อ หนังสือ</div>
          <div class="card" style="--c:#CDE8FF"><div class="em">🧑‍⚕️</div><b>Services</b>บริการ คนช่วยทำให้ เช่น หมอ ครู ช่างตัดผม</div></div>
          <div class="note">ประโยชน์ (benefit) ของ goods and services = <b>They help meet people’s needs.</b> ช่วยให้คนได้สิ่งที่ต้องการ</div>` },

      { prompt: 'What is one <u>benefit</u> of goods and services?', choices: ['They help meet people’s needs.', 'They are always expensive.', 'They make people spend all their money.', 'They are only used for entertainment.'], answer: 0, hint: 'benefit = ข้อดี', explain: 'goods/services ช่วยตอบสนองความต้องการของคน ตัวเลือกอื่นเป็นข้อเสียหรือไม่จริงเสมอไป' },

      { type: 'slide', title: 'ข้อเขียนตอบ: อ่านคำถามแล้วตอบสั้น ๆ ✍️',
        html: `<table class="vocab">
          <tr><td>What do we <u>drink</u> when we feel thirsty?</td><td><b>water</b> 💧</td></tr>
          <tr><td>What do we <u>eat</u> to stay healthy?</td><td><b>food</b> 🍚</td></tr>
          <tr><td>Where do we <u>live</u> with our family to stay safe?</td><td><b>shelter / house</b> 🏠</td></tr></table>
          <div class="note">ดูคำที่ขีดเส้นใต้ (drink / eat / live) ก่อน แล้วตอบด้วยคำเดียวก็พอ<br>🧩 ข้อ <b>Sort your answer in the box</b>: เลือกคำจากกล่อง food · water · shelter · services · ปลอดภัยจากแดด ฝน ลม → <b>shelter</b> · ร่างกายแข็งแรง → <b>food</b></div>` },
    ],

    practice: [
      { prompt: 'Which one is a <u>basic need</u>?', choices: ['Medicine', 'Candy', 'Video game', 'Jewelry'], answer: 0, hint: 'ของที่ต้องมีเพื่อมีชีวิต', explain: 'Medicine เป็น basic need ที่เหลือคือ wants' },
      { prompt: 'Which basic need gives us <u>energy</u>?', choices: ['Food', 'Shelter', 'Clothing', 'Toys'], answer: 0, explain: 'Food ให้พลังงาน' },
      { prompt: 'Which basic need keeps our body <u>warm</u>?', choices: ['Clothing', 'Food', 'Medicine', 'Games'], answer: 0, hint: 'เราสวมใส่', explain: 'Clothing = เสื้อผ้า ให้ความอบอุ่น' },
      { type: 'match', prompt: 'จับคู่ basic need กับประโยชน์', pairs: [['Food', 'ให้พลังงาน ช่วยให้โต'], ['Shelter', 'ที่ปลอดภัยให้อยู่กับครอบครัว'], ['Medicine', 'ช่วยให้หายป่วย'], ['Clothing', 'ปกป้องร่างกาย']] },
      { type: 'fill', prompt: 'What do we take when we are <u>sick</u>?', answer: W(['medicine', 'medicines']), hint: 'basic need ที่ช่วยตอนป่วย', explain: 'medicine = ยา' },
      { prompt: 'Doctors and teachers give us a service. What is one <u>benefit</u> of services?', choices: ['They help meet people’s needs.', 'They are always free.', 'They make people sick.', 'They are only for fun.'], answer: 0, explain: 'services ช่วยตอบสนองความต้องการของคน' },
      { type: 'fill', prompt: 'Where do we <u>sleep</u> safely with our family?', answer: ['shelter', 'house', 'home', 'a house', 'a home', 'our house', 'our home', 'at home', 'in a house', 'in our house', 'in a home', 'in our home', 'in the house', 'the house', 'bedroom', 'a bedroom'], hint: 'ที่ที่ครอบครัวอยู่', explain: 'house / home / shelter' },
    ],

    // บอส: ข้อสอบจริง (ข้อ 1, 2, 3, 5 และ Answer the questions 1–3)
    boss: [
      { no: 1, keep: true, prompt: 'What is one <u>benefit</u> of goods and services?', choices: ['They help meet people’s needs.', 'They are always expensive.', 'They make people spend all their money.', 'They are only used for entertainment.'], answer: 0, hint: 'benefit = ข้อดี', explain: 'goods and services ช่วยตอบสนองความต้องการของคน' },
      { no: 2, keep: true, prompt: 'What is the <u>benefit of food</u>?', choices: ['It keeps our body dry.', 'It protects us from rain.', 'It gives us a place to live.', 'It gives us energy and helps us grow.'], answer: 3, hint: 'อาหารให้อะไรกับร่างกาย?', explain: 'อาหารให้พลังงานและช่วยให้โต ส่วน "protects from rain / place to live" คือ shelter' },
      { no: 3, keep: true, prompt: 'Which basic need provides a <u>safe place</u> for a family to live?', choices: ['Medicine', 'Shelter', 'Food', 'Clothing'], answer: 1, hint: 'safe place = ที่ปลอดภัย', explain: 'Shelter = ที่อยู่อาศัย' },
      { no: 5, keep: true, prompt: 'Which group contains <u>basic needs</u>?', choices: ['Cars, games, watches, and bicycles', 'Toys, games, candy, and dolls', 'Phone, tablets, toys, and jewelry', 'Food, clothing, medicine, and shelter'], answer: 3, hint: 'basic needs = ของที่ต้องมีจริง ๆ', explain: 'อาหาร เสื้อผ้า ยา ที่อยู่ คือปัจจัยพื้นฐาน ที่เหลือเป็นของที่อยากได้ (wants)' },
      { no: 'B1', type: 'fill', prompt: '<small>Answer the questions</small><br>What do we <u>drink</u> when we feel thirsty?', answer: W(['water', 'plain water', 'clean water', 'fresh water', 'drinking water', 'a glass of water']), hint: 'ของเหลวที่เราดื่มตอนกระหาย', explain: '<b>water</b> น้ำ' },
      { no: 'B2', type: 'fill', prompt: '<small>Answer the questions</small><br>What do we <u>eat</u> to stay healthy?', answer: ['food', 'foods', 'healthy food', 'good food', 'fruit', 'fruits', 'vegetables', 'vegetable', 'fruit and vegetables', 'fruits and vegetables', 'vegetables and fruits', 'vegetables and fruit', 'healthy foods', 'nutritious food', 'rice', 'meat', 'fish'], hint: 'basic need ที่ให้พลังงาน', explain: '<b>food</b> อาหาร (อาหารที่มีประโยชน์ เช่น ผักผลไม้ ก็ได้)' },
      { no: 'B3', type: 'fill', prompt: '<small>Answer the questions</small><br>Where do we <u>live</u> with our family to stay safe?', answer: ['shelter', 'house', 'home', 'a house', 'a home', 'our house', 'our home', 'the house', 'at home', 'in a house', 'in a home', 'in our house', 'in our home', 'in the house', 'in a shelter', 'in shelter', 'apartment', 'a condo', 'condo'], hint: 'basic need ที่เป็นที่อยู่', explain: '<b>shelter / house</b> ที่อยู่อาศัย' },
      { no: 'D1', type: 'fill', prompt: '<small>Sort your answer in the box.</small><br><b>food &nbsp;·&nbsp; water &nbsp;·&nbsp; shelter &nbsp;·&nbsp; services</b><br>We live in this place to keep us safe from the sun, rain, and wind.', answer: ['shelter', 'a shelter', 'the shelter'], hint: 'ที่อยู่ที่กันแดด ฝน ลม', explain: '<b>shelter</b> ที่อยู่อาศัย' },
      { no: 'D2', type: 'fill', prompt: '<small>Sort your answer in the box.</small><br><b>food &nbsp;·&nbsp; water &nbsp;·&nbsp; shelter &nbsp;·&nbsp; services</b><br>We drink when we feel thirsty.', answer: ['water'], hint: 'ของเหลวที่เราดื่ม', explain: '<b>water</b> น้ำ' },
      { no: 'D3', type: 'fill', prompt: '<small>Sort your answer in the box.</small><br><b>food &nbsp;·&nbsp; water &nbsp;·&nbsp; shelter &nbsp;·&nbsp; services</b><br>We eat this to keep our bodies strong and healthy.', answer: ['food'], hint: 'กินเพื่อให้ร่างกายแข็งแรง', explain: '<b>food</b> อาหาร (ส่วน services ในกล่องเป็นตัวหลอก ไม่ได้ใช้)' },
    ],
  });
})();
