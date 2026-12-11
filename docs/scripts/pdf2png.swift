// แปลง PDF ทุกหน้าเป็น PNG ด้วย PDFKit ของ macOS (ไม่ต้องติดตั้งอะไรเพิ่ม)
// ใช้: swift pdf2png.swift <ไฟล์.pdf> <โฟลเดอร์ปลายทาง> [scale=2.5]
import PDFKit
import AppKit
let a = CommandLine.arguments
guard a.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else { print("usage: pdf2png <pdf> <outdir> [scale]"); exit(1) }
let scale = a.count > 3 ? CGFloat(Double(a[3]) ?? 2.5) : 2.5
try? FileManager.default.createDirectory(atPath: a[2], withIntermediateDirectories: true)
for i in 0..<doc.pageCount {
  guard let page = doc.page(at: i) else { continue }
  let box = page.bounds(for: .mediaBox)
  let w = Int(box.width * scale), h = Int(box.height * scale)
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  NSGraphicsContext.saveGraphicsState()
  let ctx = NSGraphicsContext(bitmapImageRep: rep)!
  NSGraphicsContext.current = ctx
  ctx.cgContext.setFillColor(NSColor.white.cgColor)
  ctx.cgContext.fill(CGRect(x: 0, y: 0, width: w, height: h))
  ctx.cgContext.scaleBy(x: scale, y: scale)
  page.draw(with: .mediaBox, to: ctx.cgContext)
  NSGraphicsContext.restoreGraphicsState()
  let out = "\(a[2])/page-\(i + 1).png"
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
  print(out, w, h)
}
