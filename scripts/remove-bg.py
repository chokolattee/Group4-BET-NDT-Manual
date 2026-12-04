# pip install rembg[cpu] pillow
from rembg import remove, new_session
from PIL import Image
from pathlib import Path

src = Path("public/images/components")
out = src / "cutout"
out.mkdir(exist_ok=True)
session = new_session("isnet-general-use")

for p in sorted(src.glob("*.png")):
    img = remove(Image.open(p), session=session, alpha_matting=True)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    img.save(out / f"{p.stem}.webp", "WEBP", quality=90, lossless=False)
    print("done", p.name)
