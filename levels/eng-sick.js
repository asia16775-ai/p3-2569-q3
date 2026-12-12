/* ที่มา: 12122569 — English Quarter 3 (ภาพถ่ายข้อสอบ 3 ชุด)
   • Review Worksheet: Quarter 3 (214791)  → ข้อ A1 (I've got a… / You must…)
   • 3rd Quarter Revision WORKSHEET หน้า 2 (214806) → Complete the answer ข้อ 1–2
   • Quarter 3 Review (214807–214808) → ข้อ A5, A7 และ Part B ข้อ 1–9
   บอส = ข้อสอบจริงตามกระดาษ ตัวเลือก a–d เรียงตามต้นฉบับ
   ข้อเขียนเอง (ตอบได้หลายแบบ) ตัวเกมรับคำตอบที่เป็นไปได้หลายประโยค ห้ามตอบซ้ำกัน */
(function () {
  const IMG = (n) => `levels/img/${n}.jpg`;
  const art = (w) => [w, 'a ' + w, 'an ' + w];            // รับทั้ง "fever" และ "a fever"
  const BANK = `<div class="note">📦 <b>fever</b> · <b>toothache</b> · <b>stomachache</b> · <b>headache</b> · <b>backache</b> · <b>sore throat</b> · <b>diarrhea</b> · <b>earache</b> · <b>allergy</b></div>`;

  // คำแนะนำเมื่อป่วย (ใช้เป็นคำตอบที่รับได้)
  const DO = ['go to the doctor', 'go to see a doctor', 'see a doctor', 'see the doctor', 'visit the doctor', 'take medicine', 'take some medicine',
    'take the medicine', 'drink water', 'drink some water', 'drink lots of water', 'drink warm water', 'rest', 'get some rest', 'have a rest',
    'take a rest', 'stay in bed', 'stay at home', 'sleep', 'go to bed', 'go to sleep', 'eat healthy food', 'eat good food', 'eat fruit', 'wash your hands'];
  const withPrefix = (list, prefixes) => prefixes.flatMap((p) => list.map((x) => p + x));
  // You must ___ (เติมต่อจาก must)
  const MUST = DO;
  // What do you do when you are sick? (ตอบเป็นประโยค)
  const SICK_DO = withPrefix(DO, ['', 'I ', 'I must ', 'I should ', 'I will ', 'I have to ', 'You must ', 'we must ', 'we ']).concat(
    ['I go to the doctor', 'I see a doctor', 'I take medicine', 'I drink water', 'I rest', 'I sleep', 'I stay in bed', 'I eat healthy food']);

  Quest.addLevel({
    id: 'eng-sick',
    title: 'Sick Day! 🤒',
    subtitle: 'อาการป่วยและคำแนะนำ: What’s the matter? — ข้อสอบ English ส่วนอาการป่วยครบทุกข้อ',
    goal: 'บอกอาการป่วยเป็นภาษาอังกฤษได้ (headache, fever…) รู้ว่าเรื่องราวไหนทำให้เป็นอาการอะไร และแนะนำเพื่อนว่า You must…',
    monster: { name: 'Captain Cough', color: '#6FB7A8' },
    sticker: { emoji: '🩺', name: 'Little Doctor' },

    teach: [
      { type: 'slide', title: 'What’s the matter? 🤒', say: 'What’s the matter with you? I’ve got a fever.', lang: 'en',
        html: `<p>เวลาเห็นเพื่อนไม่สบาย เราถามว่า…</p>
          <div class="cards">
            <div class="card" style="--c:#E8F0FF"><div class="em">👨‍🏫</div><b>What’s the matter (with you)?</b>เป็นอะไรไป?</div>
            <div class="card" style="--c:#FDE2DF"><div class="em">🤧</div><b>I’ve got a fever.</b>ฉันเป็นไข้<br><small>I’ve got a… / I think I’ve got a… = ฉันเป็น… / ฉันคิดว่าฉันเป็น…</small></div>
          </div>
          <div class="note">📝 ข้อสอบเขียนเอง: <b>Simon: I’ve got a ____.</b> (ดูรูปคนไข้ แล้วเติมอาการ)</div>` },

      { type: 'slide', title: 'Illness words 💊', say: 'headache, toothache, stomachache, earache, backache, sore throat, fever, diarrhea, allergy', lang: 'en',
        html: `<table class="vocab">
          <tr><td><b>headache</b></td><td>ปวดหัว 🤕</td><td><button class="mini" data-say="headache" data-lang="en">🔊</button></td></tr>
          <tr><td><b>toothache</b></td><td>ปวดฟัน 🦷</td><td><button class="mini" data-say="toothache" data-lang="en">🔊</button></td></tr>
          <tr><td><b>stomachache</b></td><td>ปวดท้อง 🤢</td><td><button class="mini" data-say="stomachache" data-lang="en">🔊</button></td></tr>
          <tr><td><b>earache</b></td><td>ปวดหู 👂</td><td><button class="mini" data-say="earache" data-lang="en">🔊</button></td></tr>
          <tr><td><b>backache</b></td><td>ปวดหลัง 🧍</td><td><button class="mini" data-say="backache" data-lang="en">🔊</button></td></tr>
          <tr><td><b>sore throat</b></td><td>เจ็บคอ 🗣️</td><td><button class="mini" data-say="sore throat" data-lang="en">🔊</button></td></tr>
          <tr><td><b>fever</b></td><td>ไข้ ตัวร้อน 🌡️</td><td><button class="mini" data-say="fever" data-lang="en">🔊</button></td></tr>
          <tr><td><b>diarrhea</b></td><td>ท้องเสีย 🚽</td><td><button class="mini" data-say="diarrhea" data-lang="en">🔊</button></td></tr>
          <tr><td><b>allergy</b></td><td>ภูมิแพ้ (จาม คันจมูก) 🤧</td><td><button class="mini" data-say="allergy" data-lang="en">🔊</button></td></tr>
        </table>
        <div class="note">✏️ <b>a</b> headache / a fever · แต่ <b>an</b> earache / <b>an</b> allergy (ขึ้นต้นด้วยเสียงสระใช้ an)</div>` },

      { prompt: 'Mia says, “My tummy hurts.” She has a ___.',
        choices: ['stomachache', 'toothache', 'earache', 'backache'], answer: 0,
        explain: 'tummy = ท้อง → <b>stomachache</b> ปวดท้อง' },

      { type: 'slide', title: 'เรื่องราว → อาการ 🔎', say: 'What illness does he have?', lang: 'en',
        html: `<p>ข้อสอบ Part B เล่าเรื่องสั้น ๆ แล้วให้ตอบว่าเป็น <b>อะไร</b> หาคำใบ้ในเรื่อง!</p>
          <table class="vocab">
          <tr><td>shouted all day · throat is red</td><td>👉 <b>sore throat</b></td><td></td></tr>
          <tr><td>dusty room · sneezes · itchy nose</td><td>👉 <b>allergy</b></td><td></td></tr>
          <tr><td>sat in a bad chair · back hurts</td><td>👉 <b>backache</b></td><td></td></tr>
          <tr><td>drank dirty water · toilet many times</td><td>👉 <b>diarrhea</b></td><td></td></tr>
          <tr><td>studied without a break · head hurts</td><td>👉 <b>headache</b></td><td></td></tr>
          <tr><td>ate ice cream and candy · tooth hurts</td><td>👉 <b>toothache</b></td><td></td></tr>
          <tr><td>ate too fast · pain in stomach</td><td>👉 <b>stomachache</b></td><td></td></tr>
          <tr><td>swam in the pool · pain inside ear</td><td>👉 <b>earache</b></td><td></td></tr>
          <tr><td>very hot and weak · temperature is high</td><td>👉 <b>fever</b></td><td></td></tr>
        </table>` },

      { prompt: 'Lily played computer games for six hours without a break. Now her head hurts. What illness does she have?',
        choices: ['headache', 'backache', 'earache', 'allergy'], answer: 0,
        hint: 'ส่วนที่เจ็บคือ head',
        explain: 'head hurts → <b>headache</b>' },

      { type: 'slide', title: 'You must… 👩‍⚕️', say: 'You must go to the doctor. You must take medicine. You must drink water. You must rest.', lang: 'en',
        html: `<p><b>You must + กริยา</b> = เธอ<b>ต้อง</b>… (ใช้แนะนำเพื่อน)</p>
          <div class="cards">
            <div class="card" style="--c:#E8F0FF"><div class="em">👩‍⚕️</div><b>go to the doctor</b>ไปหาหมอ</div>
            <div class="card" style="--c:#FFE7B8"><div class="em">💊</div><b>take medicine</b>กินยา</div>
            <div class="card" style="--c:#DDF0FF"><div class="em">💧</div><b>drink water</b>ดื่มน้ำ</div>
            <div class="card" style="--c:#E7E1FF"><div class="em">🛏️</div><b>rest / stay in bed</b>พักผ่อน</div>
          </div>
          <div class="note">📝 ข้อสอบ: <b>You must ____</b> เขียน 3 บรรทัด → ตอบได้หลายแบบ เลือกที่สะกดถนัด เช่น <b>go to the doctor / take medicine / drink water</b></div>` },

      { type: 'fill', prompt: 'You have a fever. You must go to the ___.', answer: ['doctor', 'the doctor'], explain: 'go to the <b>doctor</b> ไปหาหมอ' },

      { type: 'slide', title: 'Fever = 38° ขึ้นไป 🌡️', say: 'I have got 39 degrees Celsius. I think I have got a fever.', lang: 'en',
        html: `<div class="cards">
            <div class="card" style="--c:#DDF5E3"><div class="em">🌡️</div><b>36–37 °C</b>ปกติ</div>
            <div class="card" style="--c:#FDE2DF"><div class="em">🔥</div><b>38 °C ขึ้นไป</b>เป็นไข้ = <b>fever</b></div>
          </div>
          <p>Alan: <i>I have got 39 degrees of Celsius.</i><br>Bill: <i>What’s the matter?</i><br>Alan: <i>I think I’ve got a <b>fever</b>.</i></p>
          <div class="note">เห็นเทอร์โมมิเตอร์ °C เลขสูง (38, 39) = <b>fever</b></div>` },
    ],

    practice: [
      { prompt: 'Anna swam in the pool all day. Now there is pain inside her ear. She has an ___.',
        choices: ['earache', 'allergy', 'headache', 'fever'], answer: 0, hint: 'pain inside ear',
        explain: 'ปวดหู = <b>earache</b> (ใช้ <b>an</b> เพราะขึ้นต้นเสียงสระ)' },
      { prompt: 'Tom plays with the dog. He sneezes and his nose is itchy. What illness does he have?',
        choices: ['allergy', 'toothache', 'backache', 'diarrhea'], answer: 0,
        explain: 'จาม + คันจมูก = <b>allergy</b>' },
      { type: 'fill', prompt: 'Dan sat at his desk for ten hours. Now his back hurts. He has a ___.', answer: art('backache'), unit: '', hint: 'back + ache',
        explain: 'back + ache = <b>backache</b>' },
      { type: 'match', prompt: 'จับคู่อาการกับความหมาย', pairs: [['headache', 'ปวดหัว'], ['toothache', 'ปวดฟัน'], ['sore throat', 'เจ็บคอ'], ['fever', 'ไข้']] },
      { type: 'order', prompt: 'เรียงให้เป็นประโยคแนะนำ', items: ['You', 'must', 'take', 'medicine'] },
      { type: 'fill', count: 2, prompt: 'You have a cold. Write two things you must do. <b>You must ___ / You must ___</b>',
        answer: MUST, show: ['go to the doctor', 'take medicine'] },
    ],

    boss: [
      { no: 'A1', keep: true, prompt: `<b>Simon: I’ve got a ____.</b>`, img: IMG('eng-sick-mrjohn'), type: 'fill',
        answer: art('fever').concat(art('cold'), art('flu'), art('high fever')), show: ['fever'],
        hint: 'ดูเทอร์โมมิเตอร์ 38°', explain: '38° = ไข้ → <b>fever</b>' },
      { no: 'A1', keep: true, prompt: `<b>Mr. John: You must ____.</b> (เขียน 3 อย่าง)`, img: IMG('eng-sick-mrjohn'), type: 'fill', count: 3,
        answer: MUST, show: ['go to the doctor', 'take medicine', 'drink water'],
        hint: 'ไปหาหมอ กินยา ดื่มน้ำ พักผ่อน', explain: 'ตัวอย่าง: go to the doctor / take medicine / drink water / rest' },
      { no: 'A5', keep: true, prompt: `Mia: My ear hurts and I can’t hear you.<br>Ben: You might have an ____.`,
        choices: ['earache', 'backache', 'headache', 'fever'], answer: 0, hint: 'ear = หู', explain: 'ear + ache = <b>earache</b>' },
      { no: 'A7', keep: true, prompt: `Her head hurts. She might have a ____.`,
        choices: ['headache', 'toothache', 'cough', 'backache'], answer: 0, hint: 'head = หัว', explain: 'head + ache = <b>headache</b>' },

      { no: 'B1', keep: true, type: 'fill', prompt: `<b>Name the different illness.</b> Choose your answer from the box.<br>Nok shouted at the football game all afternoon. Now her throat is red and it hurts to talk. What illness does she have?`, visual: BANK,
        answer: art('sore throat'), show: ['sore throat'], hint: 'throat = คอ', explain: 'ตะโกนเสียงดัง คอแดง เจ็บ = <b>sore throat</b>' },
      { no: 'B2', keep: true, type: 'fill', prompt: `Whenever Pete plays in a dusty room, he sneezes and his nose is itchy. He has an ____.`, visual: BANK,
        answer: art('allergy'), show: ['allergy'], hint: 'จาม คันจมูก เพราะฝุ่น', explain: '<b>allergy</b> ภูมิแพ้' },
      { no: 'B3', keep: true, type: 'fill', prompt: `Sam sat in a bad chair for ten hours and now his back hurts. What illness does he have?`, visual: BANK,
        answer: art('backache'), show: ['backache'], hint: 'back = หลัง', explain: '<b>backache</b> ปวดหลัง' },
      { no: 'B4', keep: true, type: 'fill', prompt: `Pam drank dirty water and now she needs to go to the toilet many times. She has ____.`, visual: BANK,
        answer: art('diarrhea').concat(['diarrhoea']), show: ['diarrhea'], hint: 'น้ำสกปรก + เข้าห้องน้ำบ่อย', explain: '<b>diarrhea</b> ท้องเสีย' },
      { no: 'B5', keep: true, type: 'fill', prompt: `Joe studied for three hours without a break. Now his head hurts. What illness does he have?`, visual: BANK,
        answer: art('headache'), show: ['headache'], hint: 'head = หัว', explain: '<b>headache</b> ปวดหัว' },
      { no: 'B6', keep: true, type: 'fill', prompt: `Nan ate lots of ice cream and candy yesterday. Now her tooth hurts. She has a ____.`, visual: BANK,
        answer: art('toothache'), show: ['toothache'], hint: 'tooth = ฟัน', explain: '<b>toothache</b> ปวดฟัน' },
      { no: 'B7', keep: true, type: 'fill', prompt: `Mike ate too fast and now he feels pain in his stomach. He has a ____.`, visual: BANK,
        answer: art('stomachache').concat(['stomach ache']), show: ['stomachache'], hint: 'stomach = ท้อง', explain: '<b>stomachache</b> ปวดท้อง' },
      { no: 'B8', keep: true, type: 'fill', prompt: `Tim swam in the pool and now there is pain inside his ear. What illness does he have?`, visual: BANK,
        answer: art('earache'), show: ['earache'], hint: 'ear = หู', explain: '<b>earache</b> ปวดหู' },
      { no: 'B9', keep: true, type: 'fill', prompt: `Dan feels very hot and weak. The thermometer says his body temperature is high. What illness does he have?`, visual: BANK,
        answer: art('fever'), show: ['fever'], hint: 'อุณหภูมิสูง', explain: '<b>fever</b> ไข้' },

      { no: '1 (Complete the answer)', keep: true, type: 'fill', count: 2, prompt: `<b>What do you do when you are sick?</b> (เขียน 2 บรรทัด)`, img: IMG('eng-sick-pic1'),
        answer: SICK_DO, show: ['I go to the doctor', 'I take medicine'], hint: 'ไปหาหมอ กินยา ดื่มน้ำ พักผ่อน',
        explain: 'ตัวอย่าง: I go to the doctor. / I take medicine. / I drink water. / I rest.' },
      { no: '2 (Complete the answer)', keep: true, type: 'fill', prompt: `Alan: I have got 39 degrees of Celcius.<br>Bill: What’s the matter?<br>Alan: I think, I’ve got a ____.`, img: IMG('eng-sick-pic2'),
        answer: art('fever'), show: ['fever'], hint: '39 °C', explain: '39° = <b>fever</b>' },
    ],
  });
})();
