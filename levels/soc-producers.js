/* ที่มา: 16122569/IMG_20261213_0001.jpg + IMG_20261213_0002.jpg — ชีท "Social Studies 3" (ไม่มีเฉลยครู)
   ด่านนี้ = ข้อ 6, 8, 9, 10, 11 (Producers, Consumers และ Factors of Production)
   บอส = ข้อสอบจริง โจทย์ตรงกระดาษ · ตัวเลือกกระดาษใช้เลข 1–4 ตัวเกมแสดงเป็น a–d ตามลำดับเดิม
   คำตอบเฉลยคิดเอง (ชีทไม่มีเฉลย): ข้อ 6=1, 8=2, 9=1, 10=1, 11=4
   ⚠️ สแกนชุดแรกพิมพ์ "Costomer" (ข้อ 10 ตัวเลือก 2, ข้อ 11 ตัวเลือก 3) แต่ชุดใหม่ (215717_0.jpg) แก้เป็น "Customer" แล้ว → เกมใช้ "Customer"
   เนื้อหาสอนที่เพิ่มจากความรู้ทั่วไปเพื่อให้ตอบข้อสอบได้: นิยามปัจจัยการผลิต 4 อย่าง (Land / Labor / Capital / Entrepreneur) */
(function () {
  Quest.addLevel({
    id: 'soc-producers',
    title: 'Producers, Consumers & Production',
    subtitle: 'ผู้ผลิต ผู้บริโภค ปัจจัยการผลิต — Social Studies ข้อ 6, 8, 9, 10, 11',
    goal: 'แยกผู้ผลิต (producer) กับผู้บริโภค (consumer) ได้ และบอกปัจจัยการผลิต 4 อย่าง: land, labor, capital, entrepreneur',
    monster: { name: 'Baron Factory', color: '#8C7BF0' },
    sticker: { emoji: '🏭', name: 'Producer Pro' },

    teach: [
      { type: 'slide', title: 'Producer และ Consumer 🧑‍🍳🛒', say: 'A producer makes goods or services. A consumer uses them.', lang: 'en',
        html: `<div class="cards">
          <div class="card" style="--c:#FFE7B8"><div class="em">🧑‍🍳</div><b>Producer</b>ผู้ผลิต: ทำ ปลูก หรือขายสินค้า/บริการ เช่น เกษตรกร เชฟ คนทำรองเท้า</div>
          <div class="card" style="--c:#CDE8FF"><div class="em">🛒</div><b>Consumer</b>ผู้บริโภค: คนซื้อและใช้ เช่น ลูกค้า (customer)</div></div>
          <div class="note">Producers และ consumers <b>exchange goods and services</b> (แลกเปลี่ยนสินค้าและบริการ): ผู้ผลิตให้ของ ผู้บริโภคจ่ายเงิน</div>` },

      { prompt: 'What do <u>producers and consumers</u> do together?', choices: ['They exchange goods and services', 'They go shopping together', 'They save money', 'They play games'], answer: 0, hint: 'คนหนึ่งทำของ อีกคนซื้อของ', explain: 'exchange goods and services = แลกเปลี่ยนสินค้าและบริการ' },

      { type: 'slide', title: 'ดูตัวอย่างจริง 🥕🍜', say: 'A farmer is a producer. A chef is a producer.', lang: 'en',
        html: `<table class="vocab">
          <tr><td>👨‍🌾 Jack <b>grows vegetables and sells</b> them</td><td>= <b>Producer</b></td></tr>
          <tr><td>🍜 Restaurant: <b>chef</b> prepares food</td><td>= <b>Producer</b></td></tr>
          <tr><td>🍽️ Restaurant: <b>customers</b> eat there</td><td>= <b>Consumers</b></td></tr></table>
          <div class="note">⚠️ คำตอบคือ <b>คนที่ทำ/ผลิต</b> ไม่ใช่ teacher หรือ student · คนที่แค่ซื้อหรือกิน = Customer / Consumer / Buyer</div>` },

      { prompt: 'A restaurant prepares food and customers eat there. Who is the <u>producer</u>?', choices: ['chef', 'customer', 'student', 'teacher'], answer: 0, hint: 'ใครเป็นคนทำอาหาร?', explain: 'chef ทำอาหาร = producer' },

      { type: 'slide', title: 'Factors of Production 🏭 ปัจจัยการผลิต 4 อย่าง', say: 'Land, labor, capital and entrepreneur.', lang: 'en',
        html: `<div class="cards">
          <div class="card" style="--c:#D8F2D0"><div class="em">🌳</div><b>Land</b>ที่ดินและทรัพยากรธรรมชาติ (natural resources) เช่น ดิน น้ำ ต้นไม้</div>
          <div class="card" style="--c:#FFE7B8"><div class="em">👷</div><b>Labor</b>แรงงาน: คนที่ทำงาน เช่น คนทำรองเท้า</div>
          <div class="card" style="--c:#CDE8FF"><div class="em">⚙️</div><b>Capital</b>เครื่องจักร เครื่องมือ ที่ใช้ผลิต</div>
          <div class="card" style="--c:#FFD9D2"><div class="em">🧑‍💼</div><b>Entrepreneur</b>เจ้าของธุรกิจ คนคิดและวางแผนธุรกิจ</div></div>` },

      { prompt: 'Which <u>factor of production</u> refers to <u>natural resources</u>?', choices: ['Land', 'Labor', 'Capital', 'Entrepreneur'], answer: 0, hint: 'ทรัพยากรธรรมชาติ = ดิน น้ำ ต้นไม้', explain: 'Land = natural resources' },

      { type: 'slide', title: 'ตัวอย่าง: โรงงานรองเท้า 👟',
        html: `<table class="vocab">
          <tr><td>🏭 A <b>machine</b> making shoes</td><td>= Capital</td></tr>
          <tr><td>👷 A <b>worker</b> making shoes</td><td>= <b>Labor</b></td></tr>
          <tr><td>🌳 <b>Land</b> / natural resources</td><td>= Land</td></tr>
          <tr><td>🧑‍💼 A business owner <b>planning</b> the business</td><td>= Entrepreneur</td></tr></table>
          <div class="note">ข้อสอบถาม <b>labor</b> → หา "คนที่ทำงาน (worker)" ไม่ใช่เครื่องจักร</div>` },

      { prompt: 'Which example shows <u>labor</u> as factor of production?', choices: ['A worker making shoes', 'A machine making shoes', 'A business owner planning', 'Land with trees'], answer: 0, hint: 'labor = คนทำงาน', explain: 'worker = labor' },
    ],

    practice: [
      { prompt: 'A farmer grows rice and sells it. What is the farmer?', choices: ['Producer', 'Consumer', 'Buyer', 'Customer'], answer: 0, hint: 'ปลูกและขาย = ผู้ผลิต', explain: 'ผู้ผลิต = producer' },
      { prompt: 'A girl buys a drink at a shop. What is she?', choices: ['Consumer', 'Producer', 'Chef', 'Farmer'], answer: 0, hint: 'เธอซื้อมาใช้', explain: 'คนซื้อและใช้ = consumer' },
      { type: 'match', prompt: 'จับคู่ปัจจัยการผลิต', pairs: [['Land', 'ที่ดิน ทรัพยากรธรรมชาติ'], ['Labor', 'แรงงาน คนทำงาน'], ['Capital', 'เครื่องจักร เครื่องมือ'], ['Entrepreneur', 'เจ้าของธุรกิจ คนวางแผน']] },
      { prompt: 'Which example shows <u>capital</u>?', choices: ['A machine making bread', 'A baker making bread', 'Soil on a farm', 'A shop owner planning'], answer: 0, hint: 'capital = เครื่องจักร เครื่องมือ', explain: 'machine = capital' },
      { prompt: 'Which factor of production refers to <u>workers</u>?', choices: ['Labor', 'Land', 'Capital', 'Entrepreneur'], answer: 0, explain: 'workers = labor' },
      { prompt: 'A bakery makes bread and customers buy it. Who is the <u>producer</u>?', choices: ['baker', 'customer', 'student', 'teacher'], answer: 0, hint: 'ใครเป็นคนทำขนมปัง?', explain: 'baker = producer' },
      { prompt: 'Which factor of production is the person who starts and plans the business?', choices: ['Entrepreneur', 'Labor', 'Land', 'Capital'], answer: 0, explain: 'entrepreneur = เจ้าของธุรกิจที่คิดและวางแผน' },
    ],

    // บอส: ข้อสอบจริง (ข้อ 6, 8, 9, 10, 11)
    boss: [
      { no: 6, keep: true, prompt: 'What do <u>producers and consumers</u> do together?', choices: ['They exchange goods and services', 'They go shopping together', 'They save money', 'They play games'], answer: 0, hint: 'คนหนึ่งทำของ อีกคนซื้อของ', explain: 'producers กับ consumers แลกเปลี่ยนสินค้าและบริการกัน' },
      { no: 8, keep: true, prompt: 'Which <u>example shows labor</u> as factor of production?', choices: ['A machine making shoes', 'A worker making shoes', 'Land where shoes are sold', 'A business owner planning the business'], answer: 1, hint: 'labor = แรงงาน (คนทำงาน)', explain: 'A worker making shoes = labor · machine = capital · business owner = entrepreneur' },
      { no: 9, keep: true, prompt: 'Which factor of production refers to <u>natural resources</u>?', choices: ['Land', 'Labor', 'Capital', 'Entrepreneur'], answer: 0, hint: 'ดิน น้ำ ต้นไม้', explain: 'Land = natural resources' },
      { no: 10, keep: true, prompt: 'Jack <u>grows vegetables and sells</u> them at the market. What is Jack?', choices: ['Producer', 'Customer', 'Buyer', 'Consumer'], answer: 0, hint: 'ปลูกและขาย = ผู้ผลิต', explain: 'Jack ปลูกผักแล้วขาย = producer' },
      { no: 11, keep: true, prompt: 'A restaurant prepares food and customers eat there. Who is the <u>producer</u>?', choices: ['teacher', 'student', 'Customer', 'chef'], answer: 3, hint: 'ใครเป็นคนทำอาหาร?', explain: 'chef ทำอาหาร = producer · customer เป็นผู้บริโภค' },
    ],
  });
})();
