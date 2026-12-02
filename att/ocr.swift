import Vision
import AppKit
let url = URL(fileURLWithPath: CommandLine.arguments[1])
let img = NSImage(contentsOf: url)!
var r = img.cgImage(forProposedRect: nil, context: nil, hints: nil)!
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
try VNImageRequestHandler(cgImage: r, options: [:]).perform([req])
for o in req.results ?? [] { let b=o.boundingBox; print(String(format:"%.2f,%.2f\t", b.minX, 1-b.maxY) + (o.topCandidates(1).first?.string ?? "")) }
