# pip install rembg[cpu] pillow
import argparse
from collections import deque
from pathlib import Path
from PIL import Image
from rembg import new_session, remove


def flood_fill_white_edges(img: Image.Image, threshold: int = 235) -> Image.Image:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    visited = set()
    q = deque()

    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))

    while q:
        cx, cy = q.popleft()
        if (cx, cy) in visited or cx < 0 or cy < 0 or cx >= w or cy >= h:
            continue
        visited.add((cx, cy))
        r, g, b, a = px[cx, cy]
        if a > 0 and r > threshold and g > threshold and b > threshold:
            px[cx, cy] = (r, g, b, 0)
            q.extend([(cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)])

    return rgba


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", nargs="*", default=[])
    parser.add_argument("--model", default="isnet-general-use")
    parser.add_argument("--alpha-matting", action="store_true")
    args = parser.parse_args()

    src = Path("public/images/components")
    out = src / "cutout"
    out.mkdir(exist_ok=True)
    session = new_session(args.model)

    files = sorted(src.glob("*.png"))
    if args.only:
        files = [f for f in files if f.stem in args.only]

    for p in files:
        im = remove(Image.open(p), session=session, alpha_matting=args.alpha_matting)
        im = flood_fill_white_edges(im)
        bbox = im.getbbox()
        if bbox:
            im = im.crop(bbox)
        im.save(out / f"{p.stem}.webp", "WEBP", quality=90, lossless=False)
        print("done", p.name)


if __name__ == "__main__":
    main()
