/* รายการเกาะและด่านของเทอมนี้ — AI ทุกตัวแก้ไฟล์นี้เมื่อเพิ่มด่านใหม่
   levels: ชื่อไฟล์ใน levels/ (ไม่ต้องใส่ .js) เรียงตามลำดับที่ต้องผ่าน
   x, y: ตำแหน่งเกาะบนแผนที่ (กรอบ 1000 × 640), r: ขนาดเกาะ */
Quest.setCourse({
  termId: 'p3-2569-q3',
  title: 'โลกผจญภัย ป.3 · Quarter 3',
  islands: [
    { id: 'math', name: 'Math Island', nameTh: 'เกาะคณิต: การวัดและเศษส่วน', icon: '📏', color: '#FFB547', x: 250, y: 190, r: 120,
      levels: ['math-measure', 'math-fractions', 'math-th-review3'] },
    { id: 'science', name: 'Science Island', nameTh: 'เกาะวิทย์: ขยะและการรักษ์โลก', icon: '🌱', color: '#6CCB7C', x: 720, y: 170, r: 115,
      levels: ['sci-rubbish'] },
    { id: 'chinese', name: '中文 Island', nameTh: 'เกาะภาษาจีน: วันและเวลา', icon: '🏮', color: '#F2665E', x: 760, y: 450, r: 110,
      levels: ['zh-days'] },
    { id: 'english', name: 'English Island', nameTh: 'เกาะภาษาอังกฤษ: อาการป่วย เทศกาล การอ่าน', icon: '🔤', color: '#8C7BF0', x: 430, y: 470, r: 100,
      levels: ['eng-sick', 'eng-body', 'eng-festivals', 'eng-reading'] },
    { id: 'social', name: 'Social Island', nameTh: 'เกาะสังคม: เงิน ผู้ผลิต และความต้องการ', icon: '🏛️', color: '#4FA3E0', x: 130, y: 470, r: 88,
      levels: ['soc-needs', 'soc-producers', 'soc-money'] },
  ],
});
