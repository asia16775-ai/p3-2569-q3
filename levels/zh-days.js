/* ที่มา: 11122569/第三单元 ทบทวนหน่วยที่ 3 วันและเวลา.pdf (ชีททบทวน ไม่ใช่ข้อสอบ — ใช้คำศัพท์และพินอินตามชีทครูทุกคำ)
   หมายเหตุ: ชีทครูพิมพ์พินอิน 我三点放学 เป็น "Wǒ jiǔ diǎn" ซึ่งพิมพ์ผิด ที่ถูกคือ "Wǒ sān diǎn" */
(function () {
  const Z = Quest.zh;
  const row = (h, p, th) => `<tr><td lang="zh">${Z(h, p)}</td><td>${th}</td><td><button class="mini" data-say="${h}" data-lang="zh">🔊</button></td></tr>`;
  Quest.addLevel({
    id: 'zh-days',
    title: '星期 · 月 · 号',
    subtitle: 'วัน เดือน วันที่ ภาษาจีน',
    goal: 'อ่านวันในสัปดาห์ เดือน และบอกวันที่เป็นภาษาจีนได้ เรียง 月 → 号 → 星期',
    monster: { name: '年兽 Nian Monster', color: '#E04B3F' },
    sticker: { emoji: '🏮', name: 'Lantern Star' },

    teach: [
      { type: 'slide', title: 'ชีทของครู 📄', html: `<p>นี่คือชีทจริงที่ครูให้มา ศัพท์ทุกคำในด่านนี้มาจากตรงนี้</p><img class="sheetimg" src="levels/img/zh-sheet-vocab.png" alt="ตารางคำศัพท์จากชีทครู">` },

      { type: 'slide', title: 'คำศัพท์ทั่วไป', lang: 'zh', say: '锅，困，花，号，星期',
        html: `<table class="vocab">${row('锅', 'guō', 'หม้อ')}${row('困', 'kùn', 'ง่วง')}${row('花', 'huā', 'ดอกไม้')}${row('号', 'hào', 'วันที่')}${row('星期', 'xīngqī', 'สัปดาห์')}</table>` },

      { type: 'slide', title: 'เมื่อวาน วันนี้ พรุ่งนี้', lang: 'zh', say: '昨天，今天，明天',
        html: `<table class="vocab">${row('昨天', 'zuótiān', 'เมื่อวาน')}${row('今天', 'jīntiān', 'วันนี้')}${row('明天', 'míngtiān', 'พรุ่งนี้')}${row('生日', 'shēngrì', 'วันเกิด')}${row('上学', 'shàngxué', 'เข้าเรียน')}${row('放学', 'fàngxué', 'เลิกเรียน')}</table>` },

      { type: 'slide', title: '星期 = สัปดาห์ (วันในสัปดาห์)', lang: 'zh', say: '星期一，星期二，星期三，星期四，星期五，星期六，星期天',
        html: `<p><b lang="zh">${Z('星期', 'xīngqī')}</b> + เลข 1–6 = จันทร์–เสาร์ · วันอาทิตย์ใช้ <b lang="zh">天 / 日</b></p>
          <table class="vocab">${row('星期一', 'xīngqīyī', 'วันจันทร์')}${row('星期二', 'xīngqīèr', 'วันอังคาร')}${row('星期三', 'xīngqīsān', 'วันพุธ')}${row('星期四', 'xīngqīsì', 'วันพฤหัสบดี')}${row('星期五', 'xīngqīwǔ', 'วันศุกร์')}${row('星期六', 'xīngqīliù', 'วันเสาร์')}${row('星期天', 'xīngqītiān', 'วันอาทิตย์')}${row('星期日', 'xīngqīrì', 'วันอาทิตย์')}</table>` },

      { prompt: `<span lang="zh">${Z('星期三', 'xīngqīsān')}</span> คือวันอะไร?`, say: '星期三', lang: 'zh', choices: ['วันพุธ', 'วันอังคาร', 'วันพฤหัสบดี', 'วันเสาร์'], answer: 0, hint: '三 = 3 · นับจากจันทร์เป็นวันที่ 1' },

      { type: 'slide', title: '月 = เดือน (1–6)', lang: 'zh', say: '月，一月，二月，三月，四月，五月，六月',
        html: `<p>เลข + <b lang="zh">${Z('月', 'yuè')}</b> = เดือนที่เท่านั้น · ง่ายมาก!</p>
          <table class="vocab">${row('月', 'yuè', 'เดือน')}${row('一月', 'yī yuè', 'เดือนมกราคม')}${row('二月', 'èr yuè', 'เดือนกุมภาพันธ์')}${row('三月', 'sān yuè', 'เดือนมีนาคม')}${row('四月', 'sì yuè', 'เดือนเมษายน')}${row('五月', 'wǔ yuè', 'เดือนพฤษภาคม')}${row('六月', 'liù yuè', 'เดือนมิถุนายน')}</table>` },

      { type: 'slide', title: '月 = เดือน (7–12)', lang: 'zh', say: '七月，八月，九月，十月，十一月，十二月',
        html: `<table class="vocab">${row('七月', 'qī yuè', 'เดือนกรกฎาคม')}${row('八月', 'bā yuè', 'เดือนสิงหาคม')}${row('九月', 'jiǔ yuè', 'เดือนกันยายน')}${row('十月', 'shí yuè', 'เดือนตุลาคม')}${row('十一月', 'shí yī yuè', 'เดือนพฤศจิกายน')}${row('十二月', 'shí èr yuè', 'เดือนธันวาคม')}</table>
          <p><b lang="zh">${Z('号', 'hào')}</b> = วันที่ &nbsp; เช่น <span lang="zh">六号</span> = วันที่ 6</p>` },

      { prompt: `<span lang="zh">${Z('九月', 'jiǔ yuè')}</span> คือเดือนอะไร?`, say: '九月', lang: 'zh', choices: ['กันยายน', 'สิงหาคม', 'ตุลาคม', 'กรกฎาคม'], answer: 0, hint: '九 = 9' },

      { type: 'slide', title: 'เรียงวันที่แบบจีน 🧩', lang: 'zh', say: '一月一号星期一。八月十五号星期三',
        html: `<div class="big-eq" lang="zh">月 → 号 → 星期</div>
          <p>ภาษาจีนเรียงจาก <b>ใหญ่ไปเล็ก</b>: เดือน → วันที่ → วัน</p>
          <div class="note">วันจันทร์ ที่ 1 มกราคม = <b lang="zh">${Z('一月一号星期一', 'yī yuè yí hào xīng qī yī')}</b><br>วันพุธ ที่ 15 สิงหาคม = <b lang="zh">${Z('八月十五号星期三', 'bā yuè shí wǔ hào xīng qī sān')}</b></div>` },

      { type: 'slide', title: 'ถาม–ตอบ 💬', lang: 'zh', say: '今天是星期几？今天是星期天。你几点上学？我九点上学。',
        html: `<p lang="zh"><b>A:</b> ${Z('今天是星期几', 'jīntiān shì xīngqī jǐ')}？<br><small>วันนี้วันอะไร</small></p>
          <p lang="zh"><b>B:</b> 今天是星期天。<small>วันนี้วันอาทิตย์</small></p>
          <p lang="zh"><b>A:</b> ${Z('你几点上学', 'nǐ jǐ diǎn shàngxué')}？<small>เข้าเรียนกี่โมง</small></p>
          <p lang="zh"><b>B:</b> 我九点上学。<small>ฉันเข้าเรียนตอน 9 โมง</small></p>
          <p lang="zh"><b>A:</b> ${Z('你几点放学', 'nǐ jǐ diǎn fàngxué')}？<small>เลิกเรียนกี่โมง</small></p>
          <p lang="zh"><b>B:</b> ${Z('我三点放学', 'wǒ sān diǎn fàngxué')}。<small>เลิกเรียนบ่าย 3 โมง</small></p>
          <div class="note"><b lang="zh">几</b> (jǐ) = กี่ / อะไร ใช้ตั้งคำถาม<br>⚠️ ในชีทครูพิมพ์พินอิน 我三点放学 ว่า jiǔ diǎn ซึ่งพิมพ์ผิด 三 อ่านว่า <b>sān</b></div>` },

      { type: 'slide', title: 'ถาม–ตอบ: วัน วันที่ เดือน 💬', lang: 'zh', say: '今天是星期几？今天是星期天。今天是星期三，明天是星期几？明天是星期四。今天是几号？今天是六号。今天是几月几号？今天是五月八号。',
        html: `<p lang="zh"><b>A:</b> ${Z('今天是星期几', 'jīn tiān shì xīng qī jǐ')}？<small>วันนี้เป็นวันอะไร</small></p>
          <p lang="zh"><b>B:</b> ${Z('今天是星期天', 'jīn tiān shì xīng qī tiān')}。<small>วันนี้เป็นวันอาทิตย์</small></p>
          <p lang="zh"><b>A:</b> ${Z('今天是星期三，明天是星期几', 'jīn tiān shì xīng qī sān, míng tiān shì xīng qī jǐ')}？<small>วันนี้เป็นวันพุธ แล้วพรุ่งนี้เป็นวันอะไร</small></p>
          <p lang="zh"><b>B:</b> ${Z('明天是星期四', 'míng tiān shì xīng qī sì')}。<small>พรุ่งนี้เป็นวันพฤหัสบดี</small></p>
          <p lang="zh"><b>A:</b> ${Z('今天是几号', 'jīn tiān shì jǐ hào')}？<small>วันนี้เป็นวันที่เท่าไหร่</small></p>
          <p lang="zh"><b>B:</b> ${Z('今天是六号', 'jīn tiān shì liù hào')}。<small>วันนี้เป็นวันที่ 6</small></p>
          <p lang="zh"><b>A:</b> ${Z('今天是几月几号', 'jīn tiān shì jǐ yuè jǐ hào')}？<small>วันนี้เป็นวันที่เท่าไหร่ เดือนอะไร</small></p>
          <p lang="zh"><b>B:</b> ${Z('今天是五月八号', 'jīn tiān shì wǔ yuè bā hào')}。<small>วันนี้เป็นวันที่ 8 เดือนพฤษภาคม</small></p>` },

      { prompt: '<span lang="zh">今天是几号？</span> ถามว่าอะไร?', say: '今天是几号？', lang: 'zh', choices: ['วันนี้วันที่เท่าไหร่', 'วันนี้วันอะไร', 'วันนี้เดือนอะไร', 'พรุ่งนี้วันอะไร'], answer: 0, hint: '号 = วันที่ · 几 = เท่าไหร่' },

      { type: 'slide', title: 'ชีทของครู: วันที่และบทสนทนา 📄', html: `<img class="sheetimg" src="levels/img/zh-sheet-dates.png" alt="ชีทการบอกวันที่และบทสนทนา">` },
    ],

    practice: [
      { prompt: '<span lang="zh">明天</span> แปลว่าอะไร?', say: '明天', lang: 'zh', choices: ['พรุ่งนี้', 'วันนี้', 'เมื่อวาน', 'วันเกิด'], answer: 0 },
      { type: 'match', prompt: 'จับคู่วัน', pairs: [['<span lang="zh">星期一</span>', 'วันจันทร์'], ['<span lang="zh">星期五</span>', 'วันศุกร์'], ['<span lang="zh">星期六</span>', 'วันเสาร์'], ['<span lang="zh">星期天</span>', 'วันอาทิตย์']] },
      { prompt: 'เดือนพฤษภาคม ภาษาจีนคือ?', choices: ['<span lang="zh">五月</span>', '<span lang="zh">四月</span>', '<span lang="zh">六月</span>', '<span lang="zh">五号</span>'], answer: 0 },
      { prompt: '<span lang="zh">今天是星期三，明天是星期几？</span><br><small>วันนี้วันพุธ พรุ่งนี้วันอะไร</small>', say: '今天是星期三，明天是星期几？', lang: 'zh', choices: ['<span lang="zh">星期四</span>', '<span lang="zh">星期二</span>', '<span lang="zh">星期三</span>', '<span lang="zh">星期五</span>'], answer: 0 },
      { prompt: '<span lang="zh">今天是几月几号？</span> ถามว่าอะไร?', say: '今天是几月几号？', lang: 'zh', choices: ['วันนี้เดือนอะไร วันที่เท่าไหร่', 'วันนี้วันอะไร', 'พรุ่งนี้วันอะไร', 'เข้าเรียนกี่โมง'], answer: 0, hint: '几月 = เดือนอะไร · 几号 = วันที่เท่าไหร่' },
      { type: 'match', prompt: 'จับคู่คำศัพท์', pairs: [['<span lang="zh">锅</span>', 'หม้อ'], ['<span lang="zh">困</span>', 'ง่วง'], ['<span lang="zh">花</span>', 'ดอกไม้'], ['<span lang="zh">生日</span>', 'วันเกิด']] },
      { prompt: '<span lang="zh">放学</span> แปลว่าอะไร?', say: '放学', lang: 'zh', choices: ['เลิกเรียน', 'เข้าเรียน', 'วันเกิด', 'สัปดาห์'], answer: 0 },
    ],

    boss: [
      { prompt: '<span lang="zh">今天</span> แปลว่าอะไร?', say: '今天', lang: 'zh', choices: ['วันนี้', 'พรุ่งนี้', 'เมื่อวาน', 'วันที่'], answer: 0 },
      { prompt: 'วันอังคาร ภาษาจีนคือ?', choices: ['<span lang="zh">星期二</span>', '<span lang="zh">星期三</span>', '<span lang="zh">二月</span>', '<span lang="zh">二号</span>'], answer: 0 },
      { prompt: '<span lang="zh">十二月</span> คือเดือนอะไร?', say: '十二月', lang: 'zh', choices: ['ธันวาคม', 'กุมภาพันธ์', 'พฤศจิกายน', 'ตุลาคม'], answer: 0 },
      { type: 'order', prompt: 'เรียงให้เป็น “วันจันทร์ที่ 1 มกราคม”', items: ['<span lang="zh">一月</span>', '<span lang="zh">一号</span>', '<span lang="zh">星期一</span>'], hint: 'เดือน → วันที่ → วัน' },
      { prompt: '<span lang="zh">今天是五月八号。</span> แปลว่าอะไร?', say: '今天是五月八号。', lang: 'zh', choices: ['วันนี้วันที่ 8 พฤษภาคม', 'วันนี้วันที่ 5 สิงหาคม', 'พรุ่งนี้วันที่ 8 พฤษภาคม', 'วันนี้วันศุกร์'], answer: 0 },
      { type: 'order', prompt: 'เรียงให้เป็น “วันพุธที่ 15 สิงหาคม”', items: ['<span lang="zh">八月</span>', '<span lang="zh">十五号</span>', '<span lang="zh">星期三</span>'] },
      { prompt: '<span lang="zh">你几点上学？</span> ถามว่าอะไร?', say: '你几点上学？', lang: 'zh', choices: ['เข้าเรียนกี่โมง', 'เลิกเรียนกี่โมง', 'วันนี้วันอะไร', 'วันเกิดวันไหน'], answer: 0 },
      { prompt: '<span lang="zh">花</span> อ่านว่าอะไร และแปลว่าอะไร?', say: '花', lang: 'zh', choices: ['huā · ดอกไม้', 'guō · หม้อ', 'kùn · ง่วง', 'huā · หม้อ'], answer: 0 },
      { prompt: '<span lang="zh">我三点放学。</span> แปลว่าอะไร?', say: '我三点放学。', lang: 'zh', choices: ['ฉันเลิกเรียนบ่าย 3 โมง', 'ฉันเข้าเรียน 3 โมง', 'ฉันเลิกเรียน 9 โมง', 'วันนี้วันพุธ'], answer: 0 },
      { prompt: 'วันอาทิตย์ ข้อใดถูก <b>2 แบบ</b>?', choices: ['<span lang="zh">星期天 / 星期日</span>', '<span lang="zh">星期七 / 星期日</span>', '<span lang="zh">星期天 / 星期七</span>', '<span lang="zh">星期一 / 星期日</span>'], answer: 0, explain: 'ไม่มี 星期七 นะ! อาทิตย์ใช้ 天 หรือ 日' },
    ],
  });
})();
