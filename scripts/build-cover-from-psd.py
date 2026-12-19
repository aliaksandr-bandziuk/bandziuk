"""
Builds a portfolio cover from the DevicesMockup.psd template: the four device
screens are replaced with site screenshots, everything else (bodies, bezels,
shadows) is rendered from the PSD itself, and the background stays
transparent, like the other portfolio covers.

Usage:
    python scripts/build-cover-from-psd.py <DevicesMockup.psd> <out.png> \
        --desktop shot.png --tablet shot.png --laptop shot.png --mobile shot.png

Each screenshot should already have the screen's proportions (it is resized,
not cropped): desktop 1583x900, tablet 563x788, laptop 890x560,
mobile 211x452 (e.g. 390x836 CSS px for a phone). The output is cropped from
the 3000x2000 canvas to 3000x1688 (16:9).

Requires: pip install psd-tools pillow
"""

import argparse

from PIL import Image, ImageChops
from psd_tools import PSDImage

CROP = (0, 180, 3000, 1868)
GROUPS = {"desktop": "Desktop", "tablet": "Tablet", "laptop": "Laptop", "mobile": "Phone"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("psd")
    ap.add_argument("out")
    for k in GROUPS:
        ap.add_argument(f"--{k}", required=True)
    args = ap.parse_args()

    psd = PSDImage.open(args.psd)
    w, h = psd.size
    vp = (0, 0, w, h)
    top = {layer.name: layer for layer in psd}

    def render(layer):
        # Everything visible except the smart objects (the old screen contents).
        im = layer.composite(viewport=vp, layer_filter=lambda l: l.is_visible() and l.kind != "smartobject")
        return (im or Image.new("RGBA", (w, h), (0, 0, 0, 0))).convert("RGBA")

    def screen(group, path):
        scr = next(x for x in group if x.name == "Screen")
        so = next(x for x in scr if x.kind == "smartobject")
        x0, y0, x1, y1 = so.bbox
        shot = Image.open(path).convert("RGBA").resize((x1 - x0, y1 - y0), Image.LANCZOS)
        layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        layer.paste(shot, (x0, y0))
        if so.mask is not None and so.mask.topil() is not None:
            full = Image.new("L", (w, h), so.mask.background_color)
            full.paste(so.mask.topil(), (so.mask.left, so.mask.top))
            layer.putalpha(ImageChops.multiply(layer.getchannel("A"), full))
        return layer

    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    canvas.alpha_composite(render(top["Shadows"]))
    for key, name in GROUPS.items():
        group = top[name]
        shot = screen(group, getattr(args, key))
        for part in group:  # bottom to top, so the phone body stays above its screen
            canvas.alpha_composite(render(part))
            if part.name == "Screen":
                canvas.alpha_composite(shot)

    canvas.crop(CROP).save(args.out, optimize=True)
    print("Wrote", args.out)


if __name__ == "__main__":
    main()
