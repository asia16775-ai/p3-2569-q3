# อัปขึ้น GitHub Pages (1 repo ต่อ 1 เทอม)

> สร้าง repo หรือ push ได้ก็ต่อเมื่อพี่สั่งเท่านั้น เพราะเว็บเป็นสาธารณะ

- บัญชี GitHub ของพี่คือ `asia16775-ai` เครื่องนี้มี SSH key ที่ push ได้แล้ว แต่ไม่มีคำสั่ง `gh`
- ชื่อ repo ใช้ `<termId>` แล้วเว็บจะอยู่ที่ `https://asia16775-ai.github.io/<termId>/`
- เทอมแรก: `p3-2569-q3` → https://asia16775-ai.github.io/p3-2569-q3/

## เปิดเทอมใหม่ (ครั้งแรกของ repo)
1. สร้าง repo ผ่านเบราว์เซอร์ที่ `https://github.com/new` (ถ้าเจอหน้าล็อกอิน ให้พี่ล็อกอินเอง)
   ตั้งชื่อเป็น `<termId>` เลือก **Public** และไม่ต้องเพิ่ม README
2. push:
   ```bash
   cd "<โฟลเดอร์เว็บเทอม>"
   git init -b main && git add . && git commit -m "เปิดเทอม <termId>"
   git remote add origin git@github.com:asia16775-ai/<termId>.git && git push -u origin main
   ```
3. ไปที่ `https://github.com/asia16775-ai/<termId>/settings/pages` → Branch: `main` / `(root)` → Save
4. รอประมาณ 30–60 วินาที แล้วเปิดลิงก์ เช็กว่าเกาะครบ ด่านโหลดได้ และรูปขึ้น

## เพิ่มด่านครั้งต่อไป
```bash
git add -A && git commit -m "เพิ่มด่าน <id>" && git push
```
รอประมาณ 1 นาที แล้วเปิดลิงก์ `.../play.html?level=<id>` เช็กว่าด่านขึ้นจริง

ก่อน push ทุกครั้ง: เช็กว่าไม่มีชื่อจริงของน้อง ชื่อโรงเรียน หรือ path ในเครื่องพี่ (`/Users/...`) อยู่ในไฟล์ที่จะขึ้นเว็บ
