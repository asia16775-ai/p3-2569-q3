/* ที่มา: 12122569 — English Quarter 3
   • Review Worksheet: Quarter 3 (214791, 214804) → Part A ข้อ 2–5 และ Part B ข้อ 5–8
   • 3rd Quarter Revision WORKSHEET หน้า 1 (214805) → ข้อ 4, 5, 6, 8
   • 3rd Quarter Revision WORKSHEET หน้า 2 (214806) → Answer in complete sentence ข้อ 4–5
   • Quarter 3 Review (214808) → Part C ข้อ 1–3 (Festivals fill in the blanks)
   บอส = ข้อสอบจริง ตัวเลือก a–d ตามกระดาษ
   ⚠️ ข้อ 5 ของ Revision (What do we put in Krathong?) ชีทไม่มีเฉลย เลือก joss sticks (ธูป) — ควรถามครูยืนยัน */
(function () {
  const IMG = (n) => `levels/img/${n}.jpg`;

  // วันที่ 31 ตุลาคม เขียนได้หลายแบบ
  const DATES = ['31st October', '31 October', 'October 31st', 'October 31', 'the 31st of October', 'the 31st October', '31st of October', 'October the 31st'];
  const HALLOWEEN_DATE = DATES.flatMap((d) => ['Halloween is celebrated on ' + d, 'It is celebrated on ' + d, 'Halloween is celebrated in ' + d,
    'We celebrate Halloween on ' + d, 'Halloween is on ' + d, 'It is on ' + d, 'Halloween is celebrated on ' + d + ' every year'])
    .concat(['Halloween is celebrated in October', 'It is celebrated in October', 'We celebrate Halloween in October', 'Halloween is in October', 'on ' + DATES[0], 'on 31st October']);
  const HALLOWEEN_DO = ['We wear costumes', 'We wear a costume', 'We wear ghost costumes', 'We wear witch costumes', 'We dress up', 'We dress up in costumes',
    'We say Trick or Treat', 'We say "Trick or Treat"', 'We go trick or treating', 'We go trick-or-treating', 'We trick or treat', 'We get candies', 'We get candy',
    'We give candies', 'We give candy', 'We eat candies', 'We eat candy', 'We carve pumpkins', 'We make Jack O’ lanterns', 'We make Jack O’ lantern',
    'We decorate pumpkins', 'We decorate with pumpkins', 'We go to parties', 'We have a party', 'We play games', 'We visit houses', 'We knock on doors'];

  Quest.addLevel({
    id: 'eng-festivals',
    title: 'Festival Time 🎃',
    subtitle: 'Loy Krathong · Halloween · Christmas — ข้อสอบ English ส่วนเทศกาลครบทุกข้อ',
    goal: 'บอกได้ว่าเทศกาลไหนเมื่อไร ทำอะไร พูดว่าอะไร ใช้อะไรบ้าง และเขียนประโยคตอบเกี่ยวกับเทศกาลได้',
    monster: { name: 'Count Pumpkin', color: '#F28C28' },
    sticker: { emoji: '🎃', name: 'Festival Star' },

    teach: [
      { type: 'slide', title: 'Loy Krathong 🪷', say: 'Loy Krathong is in November. We float krathongs on the river.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#DDF0FF"><div class="em">📅</div><b>November</b>เดือนพฤศจิกายน</div>
            <div class="card" style="--c:#DDF5E3"><div class="em">🪷</div><b>krathong</b>กระทง ทำจากใบตอง ดอกไม้</div>
            <div class="card" style="--c:#FFE7B8"><div class="em">🕯️</div><b>candle · joss sticks</b>เทียนและธูปที่ใส่ในกระทง</div>
            <div class="card" style="--c:#E8F0FF"><div class="em">🌊</div><b>float</b>ลอย (ลอยบนแม่น้ำ)</div>
          </div>
          <div class="note">We <b>float</b> krathongs <b>on the river</b>. ไม่ได้ใส่ Jack O’ lantern หรือของคริสต์มาสในกระทง!</div>` },

      { type: 'fill', prompt: 'On Loy Krathong, we float a ___ on the river.', answer: ['krathong', 'a krathong'], explain: 'ลอย <b>krathong</b>' },

      { type: 'slide', title: 'Halloween 🎃', say: 'Halloween is on the thirty-first of October. Children wear costumes and say Trick or Treat.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#FFE7B8"><div class="em">📅</div><b>31st October</b></div>
            <div class="card" style="--c:#E7E1FF"><div class="em">👻</div><b>costumes</b>ชุดแต่งตัวผี แม่มด</div>
            <div class="card" style="--c:#FFD9A0"><div class="em">🎃</div><b>pumpkin</b>Jack O’ lanterns ทำจากฟักทอง</div>
            <div class="card" style="--c:#FDE2DF"><div class="em">🍬</div><b>candies</b>Trick or Treat!</div>
          </div>
          <div class="note">❌ <b>ไม่ใช้</b>ในวัน Halloween: <b>big star</b> (ดาวบนต้นคริสต์มาส) · <b>reindeer</b> · <b>krathong</b></div>` },

      { prompt: 'Halloween is on the ___ of October.', choices: ['31st', '25th', '15th', '1st'], answer: 0, explain: 'Halloween = <b>31st October</b>' },

      { type: 'slide', title: 'Christmas 🎄', say: 'Christmas is on the twenty-fifth of December. We say Merry Christmas. We put gifts under the Christmas tree.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#DDF5E3"><div class="em">📅</div><b>25th December</b></div>
            <div class="card" style="--c:#FDE2DF"><div class="em">🎅</div><b>Merry Christmas!</b>คำอวยพร</div>
            <div class="card" style="--c:#DDF5E3"><div class="em">🎄</div><b>Christmas tree</b>ต้นคริสต์มาส · ใต้ต้นไม้วาง <b>presents</b> 🎁</div>
            <div class="card" style="--c:#FFE7B8"><div class="em">🦌</div><b>reindeer · sleigh</b>กวางลากเลื่อนของซานตา</div>
          </div>
          <img class="sheetimg" src="${IMG('eng-xmas-poem')}" alt="กลอน Christmas star จากชีทครู">
          <p>🎶 <i>Twinkle, Twinkle Christmas star,<br>way up high is where you are,<br>shining there for all to see,<br>on the tip, top of our tree.<br>Twinkle, twinkle star so bright,<br>shine up there till morning light.</i><br><small>ดาวคริสต์มาสระยิบระยับ อยู่สูงบนยอดต้นไม้ให้ทุกคนเห็น ส่องสว่างจนถึงเช้า</small></p>
          <div class="note">บทกลอนที่พูดถึง <b>Christmas star บนยอดต้นไม้</b> = กำลังพูดถึง <b>Christmas</b></div>` },

      { prompt: 'We put gifts under the ___.', choices: ['Christmas tree', 'krathong', 'pumpkin', 'river'], answer: 0, explain: 'ของขวัญวางใต้ <b>Christmas tree</b>' },

      { type: 'slide', title: 'เทียบ 3 เทศกาล 📋', say: 'Loy Krathong, Halloween and Christmas.', lang: 'en',
        html: `<table class="vocab">
          <tr><td><b>Loy Krathong</b> 🪷</td><td>November · float krathong on the river</td><td></td></tr>
          <tr><td><b>Halloween</b> 🎃</td><td>31st October · wear costumes · Trick or Treat</td><td></td></tr>
          <tr><td><b>Christmas</b> 🎄</td><td>25th December · presents · Merry Christmas</td><td></td></tr>
          </table>` },

      { prompt: 'Which festival is on 25th December?', choices: ['Christmas', 'Halloween', 'Loy Krathong', 'Valentine’s Day'], answer: 0, explain: '25th December = <b>Christmas</b>' },

      { type: 'slide', title: 'เขียนเป็นประโยคเต็ม ✍️', say: 'We celebrated Halloween in October. Halloween is celebrated on the thirty-first of October.', lang: 'en',
        html: `<p>ข้อเขียนตอบ ให้ตอบเป็น <b>ประโยคเต็ม</b> (ขึ้นต้นด้วย Halloween / It / We)</p>
          <table class="vocab">
          <tr><td>When is Halloween celebrated?</td><td>👉 <b>Halloween is celebrated on 31st October.</b></td><td></td></tr>
          <tr><td>What do we do on Halloween day?</td><td>👉 <b>We wear costumes.</b><br>👉 <b>We say “Trick or Treat”.</b></td><td></td></tr>
          <tr><td>We celebrated Halloween in ___.</td><td>👉 <b>October</b></td><td></td></tr>
          </table>` },

      { type: 'fill', prompt: 'We celebrated Loy Krathong in ___.', answer: ['november'], explain: 'Loy Krathong → <b>November</b>' },
    ],

    practice: [
      { prompt: 'Which one is <b>NOT</b> used at Christmas?', choices: ['pumpkin lantern', 'Christmas tree', 'presents', 'Santa'], answer: 0,
        explain: 'Jack O’ lantern เป็นของ <b>Halloween</b>' },
      { type: 'match', prompt: 'จับคู่เทศกาลกับสิ่งที่เกี่ยวข้อง', pairs: [['Loy Krathong', 'krathong'], ['Halloween', 'costume'], ['Christmas', 'presents']] },
      { type: 'fill', prompt: 'Santa rides in a ___ pulled by reindeer.', answer: ['sleigh', 'a sleigh'], hint: 'เลื่อนหิมะ', explain: 'ซานตานั่ง <b>sleigh</b>' },
      { type: 'order', prompt: 'เรียงให้เป็นประโยค', items: ['We', 'float', 'krathongs', 'on the river'] },
      { prompt: 'Which sentence is true about Loy Krathong?', choices: ['We float krathongs on the river.', 'We say “Trick or Treat”.', 'It is on 31st October.', 'We put gifts under the tree.'], answer: 0,
        explain: 'Loy Krathong = ลอยกระทงบนแม่น้ำ' },
      { type: 'fill', count: 2, prompt: 'Write two things we do on Halloween day. <b>We ___ / We ___</b>', answer: HALLOWEEN_DO, show: ['We wear costumes', 'We say “Trick or Treat”'] },
    ],

    boss: [
      { no: 'A2', keep: true, type: 'fill', prompt: `<b>A. Complete the sentences.</b><br>Jack O’ lanterns are most commonly made from ____.`,
        answer: ['pumpkins', 'pumpkin', 'a pumpkin', 'the pumpkin', 'big pumpkins'], show: ['pumpkins'], hint: 'ผลไม้สีส้มลูกกลม', explain: 'Jack O’ lantern ทำจาก <b>pumpkins</b> ฟักทอง' },
      { no: 'A3', keep: true, type: 'fill', prompt: `We put gifts under the ____.`,
        answer: ['christmas tree', 'the christmas tree', 'tree', 'a christmas tree', 'xmas tree'], show: ['Christmas tree'], hint: 'ต้นไม้ของ Christmas', explain: 'วางของขวัญใต้ <b>Christmas tree</b>' },
      { no: 'A4', keep: true, type: 'fill', prompt: `We celebrated Christmas in ____.`,
        answer: ['december', 'the december'], show: ['December'], hint: '25th …', explain: 'Christmas = <b>December</b>' },
      { no: 'A5', keep: true, type: 'fill', prompt: `We celebrated Halloween in ____.`,
        answer: ['october', 'the october'], show: ['October'], hint: '31st …', explain: 'Halloween = <b>October</b>' },

      { no: 'B5', keep: true, prompt: `<b>What festival does the picture refer to?</b>`, img: IMG('eng-krathong-pic'),
        choices: ['Loy Krathong', 'Halloween', 'Christmas', 'New Year'], answer: 0, hint: 'ลอยบนแม่น้ำ มีวัด', explain: 'เด็ก ๆ ลอยกระทงที่แม่น้ำ = <b>Loy Krathong</b>' },
      { no: 'B6', keep: true, prompt: `____ is celebrated on 31<sup>st</sup> October`,
        choices: ['Loy Krathong', 'Halloween', 'Christmas', 'Christmas Eve'], answer: 1, explain: '31st October = <b>Halloween</b>' },
      { no: 'B7', keep: true, prompt: `<b>What is this poem telling about?</b>`, img: IMG('eng-xmas-poem'),
        choices: ['New Year', 'Halloween', 'Christmas', 'Loy Krathong'], answer: 2, hint: 'Christmas star', explain: '“Twinkle, Twinkle Christmas star” = <b>Christmas</b>' },
      { no: 'B8', keep: true, prompt: `Which one is <u>NOT used</u> on Halloween?`,
        choices: ['pumpkins', 'candies', 'big star', 'ghost costume'], answer: 2, hint: 'ดาวบนต้นไม้ของเทศกาลอื่น', explain: '<b>big star</b> อยู่บนต้นคริสต์มาส ไม่ใช่ Halloween' },

      { no: '4 (Revision)', keep: true, prompt: `Santa rides in a sleigh pulled by flying ____. I wrapped a nice ____ for my best friend!`,
        choices: ['Jack O’ lantern, candles', 'roses, heart-shaped stickers', 'fireworks, balloons', 'reindeer, presents'], answer: 3,
        hint: 'ใครลากเลื่อนซานตา และของขวัญ', explain: 'reindeer ลากเลื่อน · ห่อ <b>presents</b>' },
      { no: '5 (Revision)', keep: true, prompt: `<b>What do we put in Krathong?</b>`,
        choices: ['Jack O’ Lantern', 'roses', 'ornaments', 'joss sticks'], answer: 3,
        hint: 'ในกระทงมีเทียนและ…', explain: 'ในกระทงใส่ <b>joss sticks</b> (ธูป) และเทียน' },
      { no: '6 (Revision)', keep: true, prompt: `<b>Which sentence is true about <u>Halloween</u>?</b>`,
        choices: ['We float krathong in the river.', 'It is celebrated on 25thDecember.', 'I give chocolate to my friends.', 'We say “Trick or Treat”.'], answer: 3,
        hint: 'คำพูดประจำวัน Halloween', explain: 'Halloween พูดว่า <b>“Trick or Treat”</b>' },
      { no: '8 (Revision)', keep: true, prompt: `<b>Which festival is on 31st October?</b>`,
        choices: ['Christmas', 'Halloween', 'LoyKrathong', 'Valentine'], answer: 1, explain: '<b>Halloween</b>' },

      { no: '4 (Complete)', keep: true, type: 'fill', prompt: `<b>Answer in complete sentence.</b><br>When is Halloween celebrated?`, img: IMG('eng-halloween-pic'),
        answer: HALLOWEEN_DATE, show: ['Halloween is celebrated on 31st October.'], hint: 'ตอบเป็นประโยค: Halloween is celebrated on …',
        explain: '<b>Halloween is celebrated on 31st October.</b>' },
      { no: '5 (Complete)', keep: true, type: 'fill', count: 2, prompt: `What do we do on Halloween day? (เขียน 2 บรรทัด)`, img: IMG('eng-halloween-pic'),
        answer: HALLOWEEN_DO, show: ['We wear costumes.', 'We say “Trick or Treat”.'], hint: 'แต่งตัว · พูด Trick or Treat · ขอขนม',
        explain: 'เช่น <b>We wear costumes.</b> / <b>We say “Trick or Treat”.</b>' },

      { no: 'C1', keep: true, type: 'fill', count: 2,
        prompt: `<b>C. Festivals. Fill in the blanks.</b><br><span class="note">Merry Christmas · November · krathong · Halloween · costumes · Christmas</span><br>1. ____ is on the 25th of December. We say “____”.`,
        answer: ['Christmas', 'Merry Christmas'], show: ['Christmas', 'Merry Christmas'], hint: '25th December', explain: '<b>Christmas</b> · We say “<b>Merry Christmas</b>”' },
      { no: 'C2', keep: true, type: 'fill', count: 2,
        prompt: `<span class="note">Merry Christmas · November · krathong · Halloween · costumes · Christmas</span><br>2. Loy Krathong is in ____. We float ____ on the river.`,
        answer: ['November', 'krathong', 'a krathong'], show: ['November', 'krathong'], hint: 'เดือน และสิ่งที่ลอย', explain: 'Loy Krathong is in <b>November</b>. We float <b>krathong</b> on the river.' },
      { no: 'C3', keep: true, type: 'fill', count: 2,
        prompt: `<span class="note">Merry Christmas · November · krathong · Halloween · costumes · Christmas</span><br>3. ____ is on the 31st of October. Children wear ____.`,
        answer: ['Halloween', 'costumes', 'costume'], show: ['Halloween', 'costumes'], hint: '31st October', explain: '<b>Halloween</b> is on the 31st of October. Children wear <b>costumes</b>.' },
    ],
  });
})();
