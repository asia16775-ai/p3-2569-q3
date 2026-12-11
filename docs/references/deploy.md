# อัปขึ้น GitHub Pages (1 repo ต่อ 1 เทอม)

> ต้องถามพี่ก่อนสร้าง repo หรือ push ทุกครั้ง เพราะเว็บเป็นสาธารณะ

ชื่อ repo ใช้ `<termId>` เช่น `p3-2569-q3` แล้วเว็บจะอยู่ที่ `https://<github-user>.github.io/<termId>/`
(ชื่อบัญชี GitHub ให้ถามพี่ก่อน ห้ามเดา)

## ครั้งแรก
```bash
cd "<โฟลเดอร์งานของพี่>/Quest Sites/<termId>"
git init -b main && git add . && git commit -m "เปิดเทอม <termId>"
```
แล้วให้พี่สร้าง repo เปล่า (Public) บน github.com แล้วรัน:
```bash
git remote add origin https://github.com/<user>/<termId>.git && git push -u origin main
```
จากนั้นเข้า Settings → Pages → Source: `main` / `(root)`
(ถ้าเครื่องติดตั้ง `gh` แล้ว ใช้ `gh repo create <termId> --public --source . --push` แทนได้)

## เพิ่มด่านครั้งต่อไป
```bash
git add levels course.js LOG.md student-profile.md && git commit -m "เพิ่มด่าน <id>" && git push
```
รอประมาณ 1 นาที แล้วเปิดลิงก์เช็กว่าด่านขึ้นจริง
