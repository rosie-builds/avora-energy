from PIL import Image
import os, glob
src='assets/img'; out='dist/assets/img'
os.makedirs(out, exist_ok=True)
for p in sorted(glob.glob(src+'/*.png')):
    name=os.path.splitext(os.path.basename(p))[0]
    im=Image.open(p).convert('RGB'); w,h=im.size
    if w>1600: im=im.resize((1600,int(h*1600/w)), Image.LANCZOS)
    im.save(f'{out}/{name}.webp','WEBP',quality=84,method=5)
og=Image.open(src+'/hero-home.png').convert('RGB'); ow,oh=og.size; target=1200/630
if ow/oh>target:
    nw=int(oh*target); og=og.crop(((ow-nw)//2,0,(ow+nw)//2,oh))
else:
    nh=int(ow/target); og=og.crop((0,(oh-nh)//2,ow,(oh+nh)//2))
og.resize((1200,630), Image.LANCZOS).save(out+'/hero-home.jpg','JPEG',quality=86)
print('images', len(os.listdir(out)))
