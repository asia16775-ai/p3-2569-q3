/* ที่มา: 11122569/P3_3rdQuarterRevision.pdf (Science IE 3rd Quarter Revision)
   บอส = ข้อสอบจริงครบทั้ง 14 ข้อ + Part B ตามกระดาษ (ลำดับตัวเลือก a–d เหมือนต้นฉบับ) */
Quest.addLevel({
  id: 'sci-rubbish',
  title: 'Rubbish & the 3Rs',
  subtitle: 'ขยะและ 3Rs — 3rd Quarter Revision ครบทุกข้อ',
  goal: 'รู้จักขยะ บอกได้ว่า Reduce / Reuse / Recycle ต่างกันยังไง และรู้ว่าพลาสติกทำร้ายสัตว์ทะเลยังไง',
  monster: { name: 'Mr. Trashy', color: '#8FB339' },
  sticker: { emoji: '🐢', name: 'Sea Turtle Hero' },

  teach: [
    { type: 'slide', title: 'What is rubbish? 🗑️', say: 'Rubbish is things we throw away.',
      html: `<p><b>Rubbish</b> = <b>things we throw away</b> สิ่งที่เราทิ้ง</p>
        <div class="cards">
          <div class="card"><div class="em">🧴</div><b>plastic</b>ขวด ถุง</div>
          <div class="card"><div class="em">📰</div><b>paper</b>กระดาษ กล่อง</div>
          <div class="card"><div class="em">🥫</div><b>cans</b>กระป๋อง</div>
          <div class="card"><div class="em">🍌</div><b>food waste</b>เศษอาหาร</div>
          <div class="card"><div class="em">🍾</div><b>glass</b>ขวดแก้ว</div>
        </div>
        <div class="note">📝 ข้อสอบชอบถาม: <b>Name four types of rubbish on land</b> → ตอบ plastic bottles, paper, cans, food waste</div>` },

    { type: 'slide', title: 'Littering 🚯', say: 'Littering is when someone drops rubbish on the ground instead of using a bin.',
      html: `<p><b>Littering</b> = ทิ้งขยะลงพื้น แทนที่จะทิ้งลงถัง</p>
        <div class="cards">
          <div class="card" style="--c:#FDE2DF"><div class="em">❌</div><b>Not here!</b>on the road<br>in the river<br>on the ground</div>
          <div class="card" style="--c:#DDF5E3"><div class="em">✅</div><b>in a rubbish bin</b>ที่เดียวที่ถูก!</div>
        </div>` },

    { prompt: 'What do we call it when someone drops rubbish on the ground instead of using a bin?',
      choices: ['Littering', 'Recycling', 'Composting', 'Cleaning'], answer: 0,
      explain: '<b>Littering</b> = ทิ้งขยะไม่เป็นที่' },

    { type: 'slide', title: 'Where does ocean plastic come from? 🌊',
      say: 'People throw rubbish on land. Wind and rain carry it into rivers and drains, and then to the sea.',
      html: `<div class="big-eq">🏙️ ทิ้งบนบก → 🌬️🌧️ ลม/ฝนพัด → 🏞️ แม่น้ำ/ท่อ → 🌊 ทะเล</div>
        <p>ขยะในทะเลส่วนใหญ่มาจาก <b>คนทิ้งบนบก</b> แล้วลมกับฝนพาไหลลงแม่น้ำ</p>
        <div class="note">🐢 <b>เต่าทะเล</b> กินถุงพลาสติก เพราะถุง <b>ลอยและพลิ้วในน้ำเหมือนแมงกะพรุน</b><br>
        🐟 พลาสติกที่อยู่ในน้ำนาน ๆ จะ <b>แตกเป็นชิ้นเล็กจิ๋ว</b> แล้วปลาและนกเผลอกินเข้าไป</div>` },

    { prompt: 'Why do sea turtles eat plastic bags?',
      choices: ['Plastic bags float and move like jellyfish', 'Plastic bags smell like fruit', 'Plastic bags glow in the dark', 'Turtles like the colour'], answer: 0,
      explain: 'ถุงพลาสติก <b>ลอยและพลิ้ว</b> เหมือนแมงกะพรุน อาหารโปรดของเต่า' },

    { type: 'slide', title: 'The 3Rs ♻️', say: 'Reduce. Reuse. Recycle.',
      html: `<div class="cards">
          <div class="card" style="--c:#FFE7B8"><div class="em">✂️</div><b>Reduce</b>ใช้ให้น้อยลง<br><small>ซื้อแค่ที่จำเป็น · ใช้กระดาษ 2 หน้า · ปิดน้ำตอนแปรงฟัน</small></div>
          <div class="card" style="--c:#DDF0FF"><div class="em">🔁</div><b>Reuse</b>ใช้ซ้ำ<br><small>ถุงผ้า · ขวดน้ำ · ล้างขวดแยมไว้ใส่ดินสอ</small></div>
          <div class="card" style="--c:#DDF5E3"><div class="em">♻️</div><b>Recycle</b>นำไปแปรรูปใหม่<br><small>ใส่ขวดพลาสติกลงถังรีไซเคิล</small></div>
        </div>
        <div class="note">ทำไมต้อง 3Rs? → <b>to reduce waste and save resources</b> ลดขยะ ประหยัดทรัพยากร<br>ถ้าไม่ทำ → <b>more waste goes to landfills and pollutes nature</b></div>` },

    { prompt: 'Washing an old jam jar and using it to keep crayons is…',
      choices: ['Reduce', 'Reuse', 'Recycle'], answer: 1, keep: true,
      hint: 'ของชิ้นเดิม เอามาใช้ใหม่ ไม่ได้ส่งไปโรงงาน',
      explain: 'ใช้ของชิ้นเดิมซ้ำ = <b>Reuse</b> (ถ้าส่งไปโรงงานแปรรูปถึงจะเป็น Recycle)' },

    { type: 'slide', title: 'What is it made of? 🧱',
      html: `<div class="cards">
          <div class="card"><div class="em">📦</div><b>paper</b>กล่องกระดาษ cardboard</div>
          <div class="card"><div class="em">🥤</div><b>metal</b>กระป๋องน้ำอัดลม (Pepsi can)</div>
          <div class="card"><div class="em">🫙</div><b>glass</b>ขวดแก้ว</div>
          <div class="card"><div class="em">🧴</div><b>plastic</b>ขวดน้ำ</div>
        </div>
        <p>ทั้ง 4 อย่างนี้ <b>recycle ได้</b>: paper, plastic bottles, cans (metal), glass</p>` },
  ],

  practice: [
    { prompt: 'Where should we put empty plastic bottles?', choices: ['In a recycling bin', 'In the river', 'Under the desk', 'On the beach'], answer: 0 },
    { prompt: 'Which material is used to make newspapers and cardboard?', choices: ['Paper', 'Metal', 'Glass', 'Leather'], answer: 0 },
    { type: 'match', prompt: 'จับคู่การกระทำกับ R ที่ถูกต้อง', pairs: [['Using a cloth bag again and again', 'Reuse'], ['Buying only what you need', 'Reduce'], ['Putting cans in a recycling bin', 'Recycle']] },
    { prompt: 'Using both sides of a sheet of paper is an example of…', choices: ['Reduce', 'Reuse', 'Recycle'], answer: 0, keep: true, hint: 'ใช้กระดาษน้อยลง', explain: 'ใช้ให้น้อยลง = <b>Reduce</b>' },
    { prompt: 'A sea turtle sees a plastic bag floating in the sea. Why might it eat it?', choices: ['It looks like a jellyfish', 'It smells like fruit', 'It glows in the dark', 'It is very hot'], answer: 0 },
    { type: 'fill', prompt: 'Name one type of rubbish you can find on land. (ภาษาอังกฤษ 1 อย่าง)', answer: ['plastic', 'plastic bottle', 'plastic bottles', 'plastic bag', 'plastic bags', 'paper', 'paper box', 'cardboard', 'can', 'cans', 'tin can', 'tin cans', 'food', 'food waste', 'food scraps', 'glass', 'glass bottle', 'glass bottles', 'bottle', 'bottles', 'box', 'boxes', 'cloth', 'clothes', 'old clothes', 'leaves', 'straw', 'straws', 'cup', 'cups', 'foam', 'battery', 'batteries', 'wrapper', 'candy wrapper', 'wrappers', 'tissue', 'tissue paper'], explain: 'เช่น plastic bottles, paper, cans, food waste' },
  ],

  // บอส: ข้อสอบจริงทุกข้อ ตามลำดับในกระดาษ
  boss: [
    { no: 1, keep: true, prompt: 'What happens if <u>people never reuse or recycle</u>?', choices: ['It saves trees and water.', 'We can get more food.', 'The Earth becomes cleaner automatically.', 'More waste goes to landfills and pollutes nature.'], answer: 3 },
    { no: 2, keep: true, prompt: 'Why should <u>we reuse and recycle materials</u>?', choices: ['To reduce waste and save resources', 'To waste natural resources', 'To make more rubbish on the ground', 'To increase air pollution'], answer: 0 },
    { no: 3, keep: true, prompt: 'Which <i>action</i> is an <u>example of reducing waste</u>?', choices: ['Put the rubbish under the desk', 'Buying only what you need', 'Throwing away plastic bottles', 'Throwing away plastic bags'], answer: 1, hint: 'Reduce = ใช้ให้น้อยลง' },
    { no: 4, keep: true, prompt: 'Which <i>action</i> is <u>good for the Earth?</u>', choices: ['Burning plastic', 'Dropping rubbish on the ground', 'Throwing rubbish into a river', 'Reusing a water bottle'], answer: 3 },
    { no: 5, keep: true, prompt: 'Which material is commonly <u>used to make cardboard boxes</u>?', choices: ['Leather', 'Metal', 'Paper', 'Glass'], answer: 2, explain: 'ในกระดาษข้อสอบ Paper อยู่ข้อ <b>c</b>' },
    { no: 6, keep: true, prompt: 'Which material is <u>best for making Pepsi cans</u>?', choices: ['Glass', 'Metal', 'Paper', 'Plastic'], answer: 1, explain: 'ในกระดาษข้อสอบ Metal อยู่ข้อ <b>b</b>' },
    { no: 7, keep: true, prompt: 'Which <i>item</i> can <u>you use again and again</u>?', choices: ['A cloth bag', 'A tissue paper', 'A candy wrapper', 'A banana peel'], answer: 0 },
    { no: 8, keep: true, prompt: 'What happens to the tiny pieces of plastic when <u>they stay in the water for a long time</u>?', choices: ['They melt away completely in one day', 'They turn into colorful sea glass and shells', 'They break down into tiny bits that fish and birds accidentally swallow', 'They turn into healthy food for coral reefs'], answer: 2 },
    { no: 9, keep: true, prompt: 'Which of these <u>everyday actions</u> is <u>an example of "reusing"</u> rather than just "recycling" or "reducing"?', choices: ['Washing out an old glass peanut butter jar and using it to store crayons or pencils', 'Turning off the water while brushing your teeth.', 'Putting empty plastic bottles into a recycling bin.', 'Using both sides of a sheet of paper before throwing it away.'], answer: 0, hint: 'Reuse = ของชิ้นเดิมเอามาใช้ใหม่' },
    { no: 10, keep: true, prompt: 'Why do sea turtles sometimes <u>mistake plastic bags floating in the water for food</u> (like jellyfish)?', choices: ['Because plastic bags smell like sweet fruit', 'Because the water makes plastic glow in the dark', 'Because sea turtles wear special glasses that change colours', 'Because plastic bags float and move in the water just like jellyfish do'], answer: 3 },
    { no: 11, keep: true, prompt: 'Where does a lot of the <u>plastic rubbish in the ocean come from</u>?', choices: ['From clouds dropping garbage instead of rain', 'From people throwing it on land, where wind and rain carry it into rivers and drains', 'From fish and whales collecting trash', 'From boats digging it up out of deep sand'], answer: 1 },
    { no: 12, keep: true, prompt: 'What do we <i>call</i> it when <u>someone drops rubbish on the ground instead of using a bin</u>?', choices: ['Littering', 'Composting', 'Cleaning', 'Recycling'], answer: 0, explain: 'ในกระดาษ: a. Littering · b. Composting · c. Cleaning · d. Recycling' },
    { no: 13, keep: true, prompt: 'Where should <u>we put our rubbish</u>?', choices: ['On the road', 'In the river', 'On the ground', 'In a rubbish bin'], answer: 3 },
    { no: 14, keep: true, prompt: 'What is <u>rubbish</u>?', choices: ['Something animals play with', 'Things we throw away', 'Water from the river', 'Food we eat'], answer: 1 },
    { no: '15–18', type: 'fill', count: 4, prompt: 'Name four (4) <b><i>common types of rubbish</i></b> you can <u>find on land</u>.', answer: ['plastic', 'plastic bottle', 'plastic bottles', 'plastic bag', 'plastic bags', 'paper', 'paper box', 'cardboard', 'can', 'cans', 'tin can', 'tin cans', 'food', 'food waste', 'food scraps', 'glass', 'glass bottle', 'glass bottles', 'bottle', 'bottles', 'box', 'boxes', 'cloth', 'clothes', 'old clothes', 'leaves', 'straw', 'straws', 'cup', 'cups', 'foam', 'battery', 'batteries', 'wrapper', 'candy wrapper', 'wrappers', 'tissue', 'tissue paper'], show: ['plastic bottles', 'paper', 'cans', 'food waste'], hint: 'นึกถึงขยะที่เห็นในถังขยะที่บ้าน (ห้ามตอบซ้ำ)', explain: 'เช่น plastic bottles, paper, cans, food waste, glass' },
    { no: '19–22', type: 'fill', count: 4, prompt: 'List four (4) <b><i>things/materials</i></b> that can be <u>recycled</u>.', answer: ['paper', 'newspaper', 'cardboard', 'cardboard box', 'plastic', 'plastic bottle', 'plastic bottles', 'can', 'cans', 'aluminium can', 'aluminum can', 'metal', 'tin can', 'glass', 'glass bottle', 'glass bottles', 'glass jar', 'bottle', 'bottles'], show: ['paper', 'plastic bottles', 'cans', 'glass'], hint: 'นึกถึง 4 วัสดุ: กระดาษ พลาสติก โลหะ แก้ว', explain: 'paper, plastic bottles, cans (metal), glass' },
  ],
});
