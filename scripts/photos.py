# usage: python3 scripts/photos.py <photo-folder>   (re-encoding drops EXIF/GPS)
import sys,glob,os
from PIL import Image,ImageOps
os.makedirs('src/assets/g',exist_ok=True)
for f in sorted(glob.glob(sys.argv[1]+'/*.jpeg')):
    i=ImageOps.exif_transpose(Image.open(f)).convert('RGB');i.thumbnail((1100,1100))
    i.save('src/assets/g/'+os.path.basename(f)[4:8]+'.webp',quality=70)
