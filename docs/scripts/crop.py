"""ครอปรูปจากภาพหน้ากระดาษ (ที่ได้จาก pdf2png.swift)
ใช้: python3 crop.py <ภาพหน้า.png> <ปลายทาง.png> x1 y1 x2 y2 [กว้างสูงสุด=1000]
พิกัดเป็นพิกเซลของภาพต้นฉบับ ถ้าดูภาพผ่าน Read แล้วมีข้อความ "Multiply coordinates by X" ให้คูณพิกัดก่อน
ครอปเสร็จต้องเปิดดูภาพผลลัพธ์ทุกครั้ง ว่าไม่ตัดตัวเลขหรือสเกลขาด"""
import sys
from PIL import Image
src, dst, *b = sys.argv[1:]
x1, y1, x2, y2 = map(int, b[:4]); maxw = int(b[4]) if len(b) > 4 else 1000
im = Image.open(src).crop((x1, y1, x2, y2))
if im.width > maxw:
    im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
im.save(dst, optimize=True)
print(dst, im.size)
