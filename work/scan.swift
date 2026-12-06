import Foundation
import AppKit
let path = CommandLine.arguments[1]
let yFrac = Double(CommandLine.arguments[2])!
guard let img = NSImage(contentsOfFile: path), let tiff = img.tiffRepresentation, let bmp = NSBitmapImageRep(data: tiff) else { exit(1) }
let w = bmp.pixelsWide, h = bmp.pixelsHigh
let y = Int(Double(h) * yFrac)
var prev: (Int,Int,Int)? = nil
var runStart = 0
print("size \(w)x\(h) scan y=\(y)")
for x in 0..<w {
  guard let c = bmp.colorAt(x: x, y: y) else { continue }
  let r = Int(c.redComponent*255), g = Int(c.greenComponent*255), b = Int(c.blueComponent*255)
  if let p = prev, abs(p.0-r) < 3, abs(p.1-g) < 3, abs(p.2-b) < 3 { continue }
  if let p = prev, x - runStart > 6 {
    print("x \(runStart)..\(x-1) (len \(x-runStart)) rgb \(p.0),\(p.1),\(p.2)")
  }
  prev = (r,g,b); runStart = x
}
if let p = prev { print("x \(runStart)..\(w-1) (len \(w-runStart)) rgb \(p.0),\(p.1),\(p.2)") }
