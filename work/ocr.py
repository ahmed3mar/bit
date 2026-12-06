from PIL import Image
import subprocess, csv, io, sys
f = sys.argv[1]
scale = int(sys.argv[2]) if len(sys.argv)>2 else 2
im = Image.open(f).convert('L')
im = im.resize((im.width*scale, im.height*scale), Image.LANCZOS)
im.save('/tmp/_o.png')
out = subprocess.run(['tesseract','/tmp/_o.png','stdout','--psm','6','tsv'],capture_output=True,text=True).stdout
rows=[r for r in csv.DictReader(io.StringIO(out), delimiter='\t')]
lines={}
for r in rows:
    try: conf=float(r['conf'])
    except: conf=-1
    if r['text'] and r['text'].strip() and conf>30:
        key=(r['block_num'],r['par_num'],r['line_num'])
        lines.setdefault(key,[]).append((int(r['left'])//scale,int(r['top'])//scale,int(r['height'])//scale,r['text']))
print('==',f,Image.open(f).size)
for k,v in sorted(lines.items(), key=lambda kv: kv[1][0][1]):
    print(f"y={v[0][1]:4d} x={v[0][0]:4d} h={v[0][2]:2d} | {' '.join(t for _,_,_,t in v)}")
