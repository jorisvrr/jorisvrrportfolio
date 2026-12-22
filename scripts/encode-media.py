"""
ENCODE MEDIA — project stills, from source to what the site serves.

Drop a project's source image (JPG/PNG) in media/work/, then run:

    python3 scripts/encode-media.py

For every source it writes WebP variants into public/work/, at each of the
widths below that the source can fill (it never enlarges), and records the
real size and the variants that exist in content/media.json. Content refers to
an image by its source name, without the extension; content/work.ts looks the
rest up. So a wrong width, height or missing variant is not something a
content edit can introduce.

    <name>-2400.webp   Retina, for a surface the full width of a case study
    <name>-1680.webp   Retina laptops, the home page previews
    <name>-960.webp    phones, small tablets, 1x desktops

Unchanged sources are skipped; pass --force to encode everything again.
"""
import json
import os
import sys
from PIL import Image

SRC = "media/work"
OUT = "public/work"
MANIFEST = "content/media.json"
WIDTHS = (960, 1680, 2400)
FORCE = "--force" in sys.argv
os.makedirs(OUT, exist_ok=True)

manifest = {}
for name in sorted(os.listdir(SRC)):
    base, ext = os.path.splitext(name)
    if ext.lower() not in (".jpg", ".jpeg", ".png"):
        continue
    src = os.path.join(SRC, name)
    im = Image.open(src).convert("RGB")
    if base.endswith("-thumb"):        # index thumbnails ship once, as they are
        im.save(os.path.join(OUT, f"{base}.webp"), "WEBP", quality=82, method=6)
        continue
    # a source between two steps is also served at its own width
    widths = [w for w in WIDTHS if w <= im.width]
    if not widths or (im.width < WIDTHS[-1] and im.width > widths[-1] * 1.1):
        widths.append(im.width)
    for w in widths:
        path = os.path.join(OUT, f"{base}-{w}.webp")
        if FORCE or not os.path.exists(path) or os.path.getmtime(path) < os.path.getmtime(src):
            img = im if im.width == w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            img.save(path, "WEBP", quality=84, method=6)
            print(f"{path:48} {img.width}x{img.height}  {os.path.getsize(path) // 1024}KB")
    manifest[base] = {"width": im.width, "height": im.height, "widths": widths}

with open(MANIFEST, "w") as f:
    json.dump(manifest, f, indent=2)
    f.write("\n")
print(f"{MANIFEST}: {len(manifest)} images")
