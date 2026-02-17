import Foundation
import PDFKit
let url = URL(fileURLWithPath: "/Users/erezshetreat-klein/Downloads/Food Writing.pdf")
if let doc = PDFDocument(url: url) {
  print("PAGES", doc.pageCount)
  for i in 0..<doc.pageCount {
    guard let p = doc.page(at: i) else { continue }
    let text = (p.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    print("\n=== PAGE \(i+1) ===")
    if text.isEmpty {
      print("<NO_TEXT>")
    } else {
      let lines = text.split(separator: "\n", omittingEmptySubsequences: false)
      for l in lines.prefix(80) { print(l) }
    }
  }
} else {
  print("FAILED_OPEN")
}
