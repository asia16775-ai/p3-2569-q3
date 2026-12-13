/* ที่มา: 12122569 — English Quarter 3
   • Review Worksheet: Quarter 3 (214791, 214804) → Part B ข้อ 1–4 (เรื่อง picnic) และข้อ 10 (ดูรูป)
   • 3rd Quarter Revision WORKSHEET หน้า 1 (214805) → ข้อ 1–2 (เรื่อง countryside), 7 (กลอน My Countryside), 10 (present simple)
   • Quarter 3 Review (214807) → A4 (เสียงท้าย gives), A9 (เสียง /v/)
   บอส = ข้อสอบจริง ตัวเลือก a–d ตามกระดาษ (คงคำพิมพ์ผิดของครูไว้ในตัวเลือก เช่น apicnic intheforest)
   ⚠️ Revision ข้อ 2: บทอ่านบอกว่าปิกนิกที่ lake กิน sandwich เป็นอาหารเช้า ตัวเลือกไม่มีข้อไหนตรงเป๊ะ
      เลือก "They are having bread for breakfast." ใกล้สุด ควรถามครูยืนยัน
   ⚠️ Review Worksheet ข้อ 10: ถุงในรูปเขียน POTATO CHIPS → เฉลย b (chips + eats) */
(function () {
  const IMG = (n) => `levels/img/${n}.jpg`;

  Quest.addLevel({
    id: 'eng-reading',
    title: 'Reading & Grammar 📖',
    subtitle: 'อ่านบทความตอบคำถาม · Present simple (watches / eats) · เสียงสระและเสียงท้ายคำ',
    goal: 'อ่านเรื่องสั้นแล้วตอบ Who/Where/What ได้ เลือกประโยค present simple ที่ถูกต้อง และบอกเสียงของคำได้',
    monster: { name: 'Grammar Gremlin', color: '#5B8DEF' },
    sticker: { emoji: '📖', name: 'Bookworm' },

    teach: [
      { type: 'slide', title: 'วิธีอ่านแล้วตอบ 🔎', say: 'Read the story first. Then find the key words.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#E8F0FF"><div class="em">1️⃣</div><b>อ่านเรื่องก่อน</b>รู้ว่า ใคร ที่ไหน ทำอะไร</div>
            <div class="card" style="--c:#FFE7B8"><div class="em">2️⃣</div><b>หาคำสำคัญ</b>Who → ชื่อคน · Where → ที่ไหน · What → ทำอะไร</div>
            <div class="card" style="--c:#FDE2DF"><div class="em">3️⃣</div><b>Not-True = หาข้อที่ผิด</b>ตัวเลือก 3 ข้อตรงกับเรื่อง เหลือ 1 ข้อที่ไม่ตรง</div>
          </div>
          <div class="note">💡 ต้องเทียบกับเรื่องทีละคำ แค่ฟังดูถูกยังไม่พอ เช่น <b>lake</b> กับ <b>forest</b> คนละที่กัน</div>` },

      { type: 'slide', title: 'อ่านเรื่อง: Picnic in the forest 🧺', lang: 'en',
        say: 'Jim and Andy enjoy having a picnic in the forest. They are sitting on a log next to the river. Jim prepares sandwiches and fruits such as bananas and berries. Andy has got some juice and potato chips. Jim likes taking photos. Andy likes collecting colorful leaves. They are happy because they share their berries with little birds. They love animals and enjoy playing together.',
        html: `<img class="sheetimg" src="${IMG('eng-picnic')}" alt="เรื่อง picnic จากชีทครู">
          <p><b>Jim and Andy</b> enjoy having a picnic <b>in the forest</b>.<br><small>จิมกับแอนดี้ชอบไปปิกนิกในป่า</small></p>
          <p>They are sitting <b>on a log next to the river</b>.<br><small>นั่งบนท่อนไม้ริมแม่น้ำ</small></p>
          <p>Jim prepares <b>sandwiches and fruits</b> (bananas, berries). Andy has got <b>juice and potato chips</b>.<br><small>จิมเตรียมแซนด์วิชกับผลไม้ แอนดี้มีน้ำผลไม้กับมันฝรั่งทอด</small></p>
          <p>Jim likes <b>taking photos</b>. Andy likes <b>collecting colorful leaves</b>.<br><small>จิมชอบถ่ายรูป แอนดี้ชอบเก็บใบไม้หลายสี</small></p>
          <p>They share their berries with <b>little birds</b>. They love animals.<br><small>แบ่งเบอร์รีให้นกตัวเล็ก ๆ พวกเขารักสัตว์</small></p>` },

      { type: 'slide', title: 'อ่านเรื่อง: Stella and Suzy 🏞️', lang: 'en',
        say: 'Today, Stella and Suzy are going to a countryside. They enjoy having a picnic at the lake. They are sitting on a blanket and have a sandwich for breakfast. Stella likes taking photos of flowers. Suzy likes catching fish. They are happy. They give bread to the ducks. Oh no! It isn’t bread for the ducks. It is bread for our lunch!',
        html: `<img class="sheetimg" src="${IMG('eng-countryside')}" alt="เรื่อง countryside จากชีทครู">
          <p>Stella and Suzy go to a <b>countryside</b> and have a picnic <b>at the lake</b>.<br><small>สเตลล่ากับซูซี่ไปชนบท ปิกนิกที่ทะเลสาบ</small></p>
          <p>They sit <b>on a blanket</b> and have <b>a sandwich for breakfast</b>.<br><small>นั่งบนผ้าปู กินแซนด์วิชเป็นอาหารเช้า</small></p>
          <p>Stella likes <b>taking photos of flowers</b>. Suzy likes <b>catching fish</b>.<br><small>สเตลล่าชอบถ่ายรูปดอกไม้ ซูซี่ชอบตกปลา</small></p>
          <p>They give bread to <b>the ducks</b>. Oh no! It isn’t bread for the ducks. It is bread for <b>our lunch</b>!<br><small>ให้ขนมปังเป็ด แต่โอ๊ะ! นั่นเป็นขนมปังมื้อกลางวันของพวกเขา</small></p>` },

      { type: 'slide', title: 'กลอน: My Countryside 🌾', lang: 'en',
        say: 'My Countryside. Green fields, blue skies, birds and butterflies. Cows and sheep say Moo! Flowers smile at you. Sunshine bright and air so sweet, countryside is nice to meet!',
        html: `<img class="sheetimg" src="${IMG('eng-country-poem')}" alt="กลอน My Countryside จากชีทครู">
          <p>🌾 <b>Green</b> fields, <b>blue</b> skies, birds and butterflies.<br><small>ทุ่งเขียว ท้องฟ้าสีฟ้า นกและผีเสื้อ</small></p>
          <p>Cows and sheep say “Moo!” Flowers smile at you.<br><small>วัวกับแกะร้องมอ ดอกไม้ยิ้มให้เธอ</small></p>
          <p>Sunshine bright and air so <b>sweet</b>, countryside is nice to <b>meet</b>!<br><small>แดดสดใส อากาศหอมหวาน ชนบทน่าไปเจอ</small></p>
          <div class="note">🔊 เสียงเดียวกัน: <b>green – sheep</b> (ee) · <b>sweet – meet</b> (ee) ← ข้อสอบถามเรื่องนี้</div>` },

      { prompt: `<i>Tom and Mia go to the zoo. They see a big elephant and two small monkeys. Mia likes taking photos of animals. Tom gives bananas to the monkeys.</i><br><br>Who likes taking photos?`,
        choices: ['Mia', 'Tom', 'The monkeys', 'The elephant'], answer: 0, hint: 'หาคำว่า photos', explain: 'Mia likes taking photos' },
      { prompt: `<i>Tom and Mia go to the zoo. They see a big elephant and two small monkeys. Mia likes taking photos of animals. Tom gives bananas to the monkeys.</i><br><br>Which sentence is <u>Not-True</u>?`,
        choices: ['They see two small monkeys.', 'Tom gives bananas to the monkeys.', 'Mia likes taking photos.', 'Tom gives bananas to the elephant.'], answer: 3,
        hint: 'ใครได้กล้วย?', explain: 'ในเรื่อง Tom ให้กล้วย <b>กับลิง</b> ไม่ใช่ช้าง' },

      { type: 'slide', title: 'Present simple: เติม s ✍️', say: 'I watch TV every night. He watches TV after dinner.', lang: 'en',
        html: `<table class="vocab">
          <tr><td>I / You / We / They</td><td><b>watch</b> TV</td><td></td></tr>
          <tr><td>He / She / It</td><td><b>watches</b> TV <small>(เติม es)</small></td><td></td></tr>
          <tr><td>He / She / It</td><td><b>eats</b> chips · <b>plays</b> · <b>likes</b> <small>(เติม s)</small></td><td></td></tr>
          </table>
          <div class="note">❌ I <s>watches</s> · She <s>watch</s> · They <s>watches</s><br>✅ I <b>watch</b> · She <b>watches</b> · They <b>watch</b></div>` },

      { prompt: 'My dad ___ TV every night.', choices: ['watches', 'watch', 'watching', 'watched'], answer: 0, explain: 'My dad = he → <b>watches</b>' },

      { type: 'slide', title: 'Two verbs = two s 🍿', say: 'She watches TV and eats popcorn.', lang: 'en',
        html: `<p>ประโยคที่มีกริยา 2 ตัว ใช้ <b>he / she</b> ต้องเติม s ทั้งสองตัว</p>
          <div class="big-eq">She <b>watches</b> TV and <b>eats</b> chips.</div>
          <div class="note">❌ She watches TV and <s>eat</s> chips. (eat ไม่มี s)<br>เช็ก 2 อย่าง: ① กริยาถูกรูป ② <b>ของในรูป</b> ตรงกับคำในประโยค (chips หรือ popcorn?)</div>` },

      { prompt: 'He ___ TV and ___ chips.', choices: ['watches / eats', 'watch / eats', 'watches / eat', 'watch / eat'], answer: 0, explain: 'he → watches และ eats' },

      { type: 'slide', title: 'เสียงของคำ 🔊', say: 'green, sweet, meet, sheep. gives. they’ve.', lang: 'en',
        html: `<table class="vocab">
          <tr><td><b>ee</b> เสียง /iː/</td><td>green · sweet · meet · sheep</td><td><button class="mini" data-say="green sweet meet sheep" data-lang="en">🔊</button></td></tr>
          <tr><td><b>oo</b> เสียง /uː/</td><td>blue · moon · food</td><td><button class="mini" data-say="blue moon food" data-lang="en">🔊</button></td></tr>
          <tr><td><b>เสียงท้าย /z/</b></td><td>gives · dogs · plays</td><td><button class="mini" data-say="gives dogs plays" data-lang="en">🔊</button></td></tr>
          <tr><td><b>เสียงท้าย /s/</b></td><td>cats · books · hops</td><td><button class="mini" data-say="cats books hops" data-lang="en">🔊</button></td></tr>
          <tr><td><b>เสียง /v/</b></td><td>very · five · love · they’ve</td><td><button class="mini" data-say="very five love they have" data-lang="en">🔊</button></td></tr>
          </table>
          <div class="note">🧠 <b>same vowel sound</b> = สระออกเสียงเหมือนกัน ดูที่เสียงสระ ไม่ใช่ตัวสะกด · เสียง /v/ ให้ฟันบนแตะริมล่าง</div>` },

      { prompt: 'Which pair of words has the same vowel sound?', choices: ['moon – food', 'moon – cow', 'blue – bird', 'food – sun'], answer: 0, explain: 'moon และ food ออกเสียง <b>/uː/</b> เหมือนกัน' },
      { prompt: 'Which word has a /v/ sound?', choices: ['five', 'sun', 'pen', 'play'], answer: 0, explain: 'five → <b>/v/</b>' },
    ],

    practice: [
      { prompt: `<i>Ben and Nan have a picnic at the park. They sit on a blanket. Ben has sandwiches. Nan has orange juice. They give crumbs to the birds.</i><br><br>Where are they sitting?`,
        choices: ['On a blanket', 'On a log', 'On a chair', 'In a boat'], answer: 0, explain: 'They sit on a <b>blanket</b>' },
      { prompt: `<i>Ben and Nan have a picnic at the park. They sit on a blanket. Ben has sandwiches. Nan has orange juice. They give crumbs to the birds.</i><br><br>Which sentence is <u>Not-True</u>?`,
        choices: ['Nan has orange juice.', 'Ben has sandwiches.', 'They give crumbs to the birds.', 'They give crumbs to the ducks.'], answer: 3, explain: 'ในเรื่องให้เศษขนมปังกับ <b>นก</b> ไม่ใช่เป็ด' },
      { type: 'fill', prompt: 'She ___ (play) football every day.', answer: ['plays'], hint: 'she → เติม s', explain: 'she → <b>plays</b>' },
      { prompt: 'Which sentence is correct?', choices: ['He watches TV every night.', 'He watch TV every night.', 'They watches TV every night.', 'I watches TV every night.'], answer: 0, explain: 'he → <b>watches</b>' },
      { type: 'match', prompt: 'จับคู่คำที่มีเสียงเหมือนกัน', pairs: [['green', 'sheep'], ['moon', 'food'], ['dogs', 'gives'], ['five', 'very']] },
      { prompt: 'What is the final sound of the word “dogs”?', choices: ['/z/', '/s/', '/t/', '/v/'], answer: 0, explain: 'dogs ลงท้ายเสียง <b>/z/</b>' },
    ],

    boss: [
      { no: 'B1', keep: true, prompt: `<b>Read and answer the questions.</b><br>What are they doing in the forest?`, img: IMG('eng-picnic'),
        choices: ['They go fishing.', 'They are having a picnic.', 'They are swimming in the river.', 'They are cooking and camping.'], answer: 1,
        hint: 'บรรทัดแรก: enjoy having a …', explain: 'Jim and Andy enjoy having <b>a picnic</b> in the forest' },
      { no: 'B2', keep: true, prompt: `Where are they sitting?`, img: IMG('eng-picnic'),
        choices: ['They’re sitting on a chair next to the river.', 'They’re sitting on their picnic blanket.', 'They’re sitting on the grass next to the river', 'They’re sitting on a log next to the river.'], answer: 3,
        hint: 'sitting on a …', explain: 'They are sitting on <b>a log</b> next to the river' },
      { no: 'B3', keep: true, prompt: `Which sentence is <u><b>Not-True</b></u>?`, img: IMG('eng-picnic'),
        choices: ['Jim prepares sandwiches and fruits.', 'Andy prepares juice and potatoes chips.', 'Jim likes painting pictures of flowers.', 'Andy likes collecting colorful leaves.'], answer: 2,
        hint: 'Jim ชอบอะไร? (ในเรื่องไม่มีการวาดรูป)', explain: 'ในเรื่อง Jim likes <b>taking photos</b> ไม่ใช่วาดรูปดอกไม้' },
      { no: 'B4', keep: true, prompt: `They share berries with ____`, img: IMG('eng-picnic'),
        choices: ['big bears', 'little birds', 'cute ducks', 'small rabbits'], answer: 1,
        hint: 'หาคำว่า share their berries', explain: 'they share their berries with <b>little birds</b>' },

      { no: '1 (Revision)', keep: true, prompt: `<b>Circle the correct answer.</b><br>Who loves catching fish?`, img: IMG('eng-countryside'),
        choices: ['Stella', 'Suzy', 'Simon', 'Mr.Star'], answer: 1, hint: 'หาคำว่า catching fish', explain: '<b>Suzy</b> likes catching fish' },
      { no: '2 (Revision)', keep: true, prompt: `Which statement is <u>correct</u>?`, img: IMG('eng-countryside'),
        choices: ['They are having apicnic intheforest.', 'They are having bread for breakfast.', 'They don’t have any food for lunch.', 'They give bread for the chickens.'], answer: 1,
        hint: 'เทียบกับเรื่องทีละข้อ: ที่ไหน (lake?) อาหารเช้า (sandwich) อาหารกลางวัน ให้ใคร (ducks)',
        explain: 'ในเรื่อง have a sandwich (ขนมปัง) for breakfast · ข้ออื่นผิด: ที่ <b>lake</b> ไม่ใช่ forest · bread เป็นมื้อกลางวัน · ให้ <b>ducks</b> ไม่ใช่ chickens <small>(ข้อนี้ชีทครูกำกวม ถามครูอีกที)</small>' },
      { no: '7 (Revision)', keep: true, prompt: `<b>Which pair of word have the same vowel sound?</b>`, img: IMG('eng-country-poem'),
        choices: ['green- blue', 'sweet-meet', 'cows-sheep', 'birds- sunshine'], answer: 1, hint: 'ฟังเสียงสระ ee',
        explain: 'sweet และ meet เสียง <b>/iː/</b> เหมือนกัน' },
      { no: '10 (Revision)', keep: true, prompt: `<b>Which sentence is correct in present simple tense ?</b>`, img: IMG('eng-tv-grandpa'),
        choices: ['I watches TV every night.', 'He watches TV after dinner.', 'She watch TV every day.', 'They watches TV every morning.'], answer: 1,
        hint: 'I/They ไม่มี es · He/She ต้องมี es', explain: 'He → <b>watches</b>' },
      { no: '10 (Review Worksheet)', keep: true, prompt: `<b>From the picture, which sentence is correct?</b>`, img: IMG('eng-tv-popcorn'),
        choices: ['He watches TV and eat popcorn', 'He watches TV and eats chips.', 'She watches TV and eat chips.', 'She watches TV and eats popcorn.'], answer: 1,
        hint: 'ถุงในรูปเขียนว่า POTATO CHIPS · กริยาต้องมี s',
        explain: 'ถุงเขียน <b>potato chips</b> และ eat ต้องเป็น <b>eats</b> → <b>He watches TV and eats chips.</b>' },

      { no: 'A4', keep: true, prompt: `<b>What is the final sound of the word “gives”?</b>`,
        choices: ['/s/', '/z/', '/v/', '/t/'], answer: 1, hint: 'ตัว s ท้ายคำนี้ออกเสียงเหมือน dogs', explain: 'gives ลงท้าย <b>/z/</b>' },
      { no: 'A9', keep: true, prompt: `<b>Which word has a /v/ sound?</b>`,
        choices: ['they’ve', 'sun', 'pen', 'play'], answer: 0, hint: 'ฟันบนแตะริมล่าง', explain: 'they’ve → <b>/v/</b>' },
    ],
  });
})();
