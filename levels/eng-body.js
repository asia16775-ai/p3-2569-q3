/* ที่มา: 12122569 — English Quarter 3
   • Quarter 3 Review (214807) → A1, A2, A3, A6, A8, A10
   • Review Worksheet: Quarter 3 (214804) → ข้อ 9 (Ben feels…)
   • 3rd Quarter Revision WORKSHEET หน้า 1 (214805) → ข้อ 3 (Shall I…), ข้อ 9 (Listen / See / Eat)
   • 3rd Quarter Revision WORKSHEET หน้า 2 (214806) → Complete ข้อ 3 (Are you hungry?)
   บอส = ข้อสอบจริง ตัวเลือก a–d ตามกระดาษ */
(function () {
  const IMG = (n) => `levels/img/${n}.jpg`;

  Quest.addLevel({
    id: 'eng-body',
    title: 'Body, Feelings & Rules',
    subtitle: 'ร่างกาย ความรู้สึก และกฎ: must / mustn’t · Shall I…?',
    goal: 'ใช้อวัยวะบอกว่าทำอะไร (I use my…) บอกความรู้สึก (thirsty, hungry…) เสนอความช่วยเหลือด้วย Shall I… และแยก must / mustn’t ให้ถูก',
    monster: { name: 'Rule Robot', color: '#5B8DEF' },
    sticker: { emoji: '🚦', name: 'Safety Star' },

    teach: [
      { type: 'slide', title: 'Body & senses 👀', say: 'I use my eyes to see. I use my ears to hear. I use my nose to smell. I use my mouth to eat.', lang: 'en',
        html: `<table class="vocab">
          <tr><td><b>eyes</b> 👀</td><td>see — มอง</td><td><button class="mini" data-say="I use my eyes to see" data-lang="en">🔊</button></td></tr>
          <tr><td><b>ears</b> 👂</td><td>hear / listen — ฟัง</td><td><button class="mini" data-say="I use my ears to hear" data-lang="en">🔊</button></td></tr>
          <tr><td><b>nose</b> 👃</td><td>smell — ดมกลิ่น</td><td><button class="mini" data-say="I use my nose to smell" data-lang="en">🔊</button></td></tr>
          <tr><td><b>mouth</b> 👄</td><td>eat / taste — กิน ชิม</td><td><button class="mini" data-say="I use my mouth to eat" data-lang="en">🔊</button></td></tr>
          <tr><td><b>hands</b> ✋</td><td>write / touch — เขียน จับ</td><td><button class="mini" data-say="I use my hands to write" data-lang="en">🔊</button></td></tr>
          <tr><td><b>legs / feet</b> 🦵</td><td>walk / run — เดิน วิ่ง</td><td><button class="mini" data-say="I use my legs to walk" data-lang="en">🔊</button></td></tr>
        </table>
        <div class="note">📝 ข้อสอบชอบถาม: <b>Listen – ears · See – eyes · Eat – mouth</b></div>` },

      { prompt: 'I use my ___ to hear music.', choices: ['ears', 'eyes', 'nose', 'hands'], answer: 0, explain: 'hear = ฟัง → <b>ears</b>' },

      { type: 'slide', title: 'Action verbs 🐦', say: 'The bird is flying. The fish is swimming. Mum is cooking.', lang: 'en',
        html: `<p>กริยาที่กำลังทำ ใช้ <b>is + verb-ing</b></p>
          <div class="cards">
            <div class="card"><div class="em">🐦</div><b>flying</b>บิน</div>
            <div class="card"><div class="em">🐟</div><b>swimming</b>ว่ายน้ำ</div>
            <div class="card"><div class="em">🍳</div><b>cooking</b>ทำอาหาร</div>
            <div class="card"><div class="em">🚗</div><b>driving</b>ขับรถ</div>
            <div class="card"><div class="em">😭</div><b>crying</b>ร้องไห้</div>
          </div>
          <div class="note">เลือกกริยาให้ <b>เข้ากับคนหรือสัตว์</b> นกบิน ปลาว่ายน้ำ คนขับรถ</div>` },

      { prompt: 'The fish is ___.', choices: ['swimming', 'driving', 'cooking', 'flying'], answer: 0, explain: 'ปลา → <b>swimming</b>' },

      { type: 'slide', title: 'Feelings 😋', say: 'Are you hungry? Yes, I am. I want to eat some food. I am thirsty. I am sleepy.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#DDF0FF"><div class="em">🥤</div><b>thirsty</b>หิวน้ำ<br><small>วิ่งเสร็จ · อากาศร้อน</small></div>
            <div class="card" style="--c:#FFE7B8"><div class="em">🍗</div><b>hungry</b>หิวข้าว<br><small>I want to eat some food.</small></div>
            <div class="card" style="--c:#E7E1FF"><div class="em">😴</div><b>sleepy</b>ง่วง</div>
            <div class="card" style="--c:#FDE2DF"><div class="em">😠</div><b>angry</b>โกรธ</div>
          </div>
          <p>Suzy: <i>Hey, Jack! Are you <b>hungry</b>?</i><br>Jack: <i>Yes, I am! I want to eat some food.</i></p>` },

      { prompt: 'It is a very hot day. Mai runs a lot. Now she feels ___.', choices: ['thirsty', 'sleepy', 'angry', 'hungry'], answer: 0,
        hint: 'ร้อนและวิ่งมา อยากได้น้ำ', explain: 'ร้อน + วิ่ง → อยากดื่มน้ำ = <b>thirsty</b>' },

      { type: 'slide', title: 'Shall I…? 🤝', say: 'I am going to make apple pies. Shall I prepare the apples for you?', lang: 'en',
        html: `<p><b>Shall I + กริยา?</b> = ให้ฉัน… ให้ไหม (เสนอช่วย)</p>
          <table class="vocab">
          <tr><td>I am going to make apple pies.</td><td>👉 <b>Shall I prepare the apples for you?</b></td><td></td></tr>
          <tr><td>I’m cold.</td><td>👉 <b>Shall I get you a blanket?</b></td><td></td></tr>
          <tr><td>I am hungry.</td><td>👉 <b>Shall I buy fried chicken?</b></td><td></td></tr>
          <tr><td>I want to sit down.</td><td>👉 <b>Shall I get you a chair?</b></td><td></td></tr>
          </table>
          <div class="note">คำตอบต้อง <b>ช่วยเรื่องที่เขากำลังทำ</b> ทำพายแอปเปิล → เตรียมแอปเปิล</div>` },

      { prompt: 'A: I am going to wash the dishes.<br>B: ___',
        choices: ['Shall I help you?', 'Shall I get you a blanket?', 'Shall I buy a bicycle?', 'Shall I sleep?'], answer: 0,
        explain: 'เขากำลังล้างจาน เราเสนอ <b>ช่วย</b>' },

      { type: 'slide', title: 'must / mustn’t 🚦', say: 'You must take an umbrella. You mustn’t cross the road when the light is red.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#DDF5E3"><div class="em">☔</div><b>must</b>ต้องทำ<br><small>It is dark and rainy. You <b>must</b> take an umbrella.</small></div>
            <div class="card" style="--c:#FDE2DF"><div class="em">🚫</div><b>mustn’t</b>ห้ามทำ<br><small>The pool is closed. We <b>mustn’t</b> swim here.</small></div>
          </div>
          <div class="cards">
            <div class="card" style="--c:#FDE2DF"><div class="em">🚦</div><b>แดง</b>You <b>mustn’t</b> cross the road.</div>
            <div class="card" style="--c:#DDF5E3"><div class="em">🟢</div><b>เขียว</b>You <b>can</b> cross the road.</div>
          </div>
          <div class="note">ถามตัวเองว่า <b>"ควรทำ" หรือ "ห้ามทำ"</b> ควรทำ → must · ห้ามทำ → mustn’t</div>` },

      { prompt: 'The sign says “No running.” You ___ run here.', choices: ['mustn’t', 'must', 'will', 'do'], answer: 0, keep: false,
        explain: 'ป้ายห้าม → <b>mustn’t</b>' },
      { prompt: 'It is very cold outside. You ___ wear a jacket.', choices: ['must', 'mustn’t', 'can’t', 'don’t'], answer: 0,
        explain: 'หนาว ต้องใส่เสื้อ → <b>must</b>' },
    ],

    practice: [
      { prompt: 'I use my ___ to see.', choices: ['eyes', 'ears', 'nose', 'hands'], answer: 0, explain: 'see = มอง → <b>eyes</b>' },
      { type: 'match', prompt: 'จับคู่อวัยวะกับสิ่งที่ใช้ทำ', pairs: [['eyes', 'see'], ['ears', 'hear'], ['nose', 'smell'], ['mouth', 'eat']] },
      { prompt: 'The baby is ___. He wants his mum.', choices: ['crying', 'driving', 'cooking', 'flying'], answer: 0, explain: 'ทารกอยากได้แม่ → <b>crying</b>' },
      { type: 'fill', prompt: 'Sam wants to go to bed. He feels ___.', answer: ['sleepy'], hint: 'อยากนอน', explain: '<b>sleepy</b> ง่วง' },
      { prompt: 'A: I’m cold.<br>B: ___', choices: ['Shall I get you a blanket?', 'Shall I get you an ice cream?', 'Shall I get you a bike?', 'Shall I get you a fan?'], answer: 0,
        explain: 'หนาว → ผ้าห่ม <b>blanket</b>' },
      { prompt: 'The light is red. We ___ cross the road.', choices: ['mustn’t', 'must', 'can', 'will'], answer: 0, explain: 'ไฟแดง → <b>mustn’t</b> ห้ามข้าม' },
    ],

    boss: [
      { no: 'A1', keep: true, prompt: `<b>Which action verb completes the sentence?</b><br>The bird is ____.`, img: IMG('eng-bird'),
        choices: ['flying', 'crying', 'cooking', 'driving'], answer: 0, hint: 'นกทำอะไรได้', explain: 'นกบิน → <b>flying</b>' },
      { no: 'A2', keep: true, prompt: `<b>Choose the correct response.</b><br>Teacher: The pool is closed.<br>Students: We ____ swim here.`, img: IMG('eng-pool'),
        choices: ['must', 'can', 'mustn’t', 'do'], answer: 2, hint: 'สระปิด ห้ามว่าย', explain: 'สระปิด → ห้ามว่าย = <b>mustn’t</b>' },
      { no: 'A3', keep: true, prompt: `Dad: It is dark and rainy. You ____ take an umbrella.`, img: IMG('eng-umbrella'),
        choices: ['must', 'mustn’t', 'can’t', 'don’t'], answer: 0, hint: 'ฝนตก ควรทำอะไร', explain: 'มืดและฝนตก ต้องพกร่ม → <b>must</b>' },
      { no: 'A6', keep: true, prompt: `“I use my ____ to smell.”`,
        choices: ['eyes', 'ears', 'nose', 'mouth'], answer: 2, explain: 'smell = ดมกลิ่น → <b>nose</b>' },
      { no: 'A8', keep: true, prompt: `I can’t write. My ____ hurt.`,
        choices: ['legs', 'feet', 'hands', 'eyes'], answer: 2, hint: 'เขียนหนังสือด้วยอะไร', explain: 'เขียนด้วยมือ → <b>hands</b>' },
      { no: 'A10', keep: true, prompt: `You ____ cross the road when the light is red.`, img: IMG('eng-traffic'),
        choices: ['can', 'mustn’t', 'must', 'will'], answer: 1, hint: 'ไฟแดง = ห้าม', explain: 'ไฟแดง → ห้ามข้าม = <b>mustn’t</b>' },
      { no: '9 (Review Worksheet)', keep: true, prompt: `It is very hot in a sunny day.<br>Ben feels ____ after running.`, img: IMG('eng-ben-hot'),
        choices: ['thirsty', 'hungry', 'sleepy', 'angry'], answer: 0, hint: 'ร้อนและวิ่งมา', explain: 'ร้อน + วิ่ง → <b>thirsty</b> หิวน้ำ' },
      { no: '9 (Revision)', keep: true, prompt: `<b>Listen – ____ &nbsp; See – ____ &nbsp; Eat – ____</b>`,
        choices: ['eyes- mouth- legs', 'ears- eyes- mouth', 'mouth- hands- fingers', 'legs- nose- eyes'], answer: 1,
        hint: 'ฟัง-มอง-กิน ใช้อะไร', explain: 'Listen → <b>ears</b> · See → <b>eyes</b> · Eat → <b>mouth</b>' },
      { no: '3 (Revision)', keep: true, prompt: `A: I am going to make apple pies.<br>B: ____.`,
        choices: ['Shall I get you a chair?', 'Shall I prepare the apple for you?', 'Shall I get you an icecream?', 'Shall I get a blanket?'], answer: 1,
        hint: 'ช่วยเรื่องที่เขากำลังทำ (พายแอปเปิล)', explain: 'ทำพายแอปเปิล → <b>Shall I prepare the apple for you?</b>' },
      { no: '3 (Complete)', keep: true, type: 'fill', prompt: `<b>Read and complete the conversation with the correct word.</b><br>Suzy: Hey, Jack! Are you ____?<br>Jack: Yes, I am! I want to eat some food.<br>Suzy: Shall I buy fried chicken?<br>Jack: Excellent!`,
        answer: ['hungry', 'very hungry'], show: ['hungry'], hint: 'อยากกินอาหาร', explain: 'I want to eat some food → <b>hungry</b>' },
    ],
  });
})();
