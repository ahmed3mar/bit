import Foundation
import Vision
import AppKit
let path = CommandLine.arguments[1]
guard let img = NSImage(contentsOfFile: path), let tiff = img.tiffRepresentation, let bmp = NSBitmapImageRep(data: tiff), let cg = bmp.cgImage else { exit(1) }
let req = VNRecognizeTextRequest { r, e in
  guard let obs = r.results as? [VNRecognizedTextObservation] else { return }
  for o in obs {
    if let t = o.topCandidates(1).first {
      let b = o.boundingBox
      print(String(format: "%.3f %.3f %.3f %.3f | %@", b.origin.x, 1-b.origin.y-b.size.height, b.size.width, b.size.height, t.string))
    }
  }
}
req.recognitionLevel = .accurate
let h = VNImageRequestHandler(cgImage: cg, options: [:])
try? h.perform([req])
