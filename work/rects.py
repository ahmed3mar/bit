from PIL import Image
import sys, collections
f = sys.argv[1]
im = Image.open(f).convert('RGB')
w,h = im.size
px = im.load()
cnt = collections.Counter(px[x,y] for y in range(0,h,2) for x in range(0,w,2))
print(f, im.size)
print("top colors:", cnt.most_common(8))
# horizontal scan: runs along a given row
def runs_row(y, tol=4):
    out=[]; prev=None; start=0
    for x in range(w):
        c=px[x,y]
        if prev and max(abs(a-b) for a,b in zip(c,prev))<=tol: continue
        if prev is not None and x-start>3: out.append((start,x-1,x-start,prev))
        prev=c; start=x
    if prev is not None: out.append((start,w-1,w-start,prev))
    return out
def runs_col(x, tol=4):
    out=[]; prev=None; start=0
    for y in range(h):
        c=px[x,y]
        if prev and max(abs(a-b) for a,b in zip(c,prev))<=tol: continue
        if prev is not None and y-start>3: out.append((start,y-1,y-start,prev))
        prev=c; start=y
    if prev is not None: out.append((start,h-1,h-start,prev))
    return out
for y in [int(h*0.5)]:
    print(f"--- row y={y}")
    for r in runs_row(y): print("   x",r)
