#!/usr/bin/env python3
"""Build launcher, splash, and Play Store graphics from web/public/img/hoa.jpg.

Writes into the Capacitor Android res/ paths (legacy + adaptive mipmaps, splash
drawables) and android-app/play/ drafts. Safe to re-run.
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

REPO = Path(__file__).resolve().parents[2]
SRC = REPO / "web" / "public" / "img" / "hoa.jpg"
APP = Path(__file__).resolve().parents[1]
RES = APP / "android" / "app" / "src" / "main" / "res"
PLAY = APP / "play"
BG = (13, 18, 54, 255)  # #0d1236
GOLD = (243, 204, 107, 255)
CREAM = (244, 241, 255, 255)

LEGACY = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}
# Adaptive-icon foreground layer (108dp baseline)
ADAPTIVE_FG = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}
SPLASH = {
    "drawable": (480, 800),
    "drawable-port-mdpi": (320, 480),
    "drawable-port-hdpi": (480, 800),
    "drawable-port-xhdpi": (720, 1280),
    "drawable-port-xxhdpi": (1080, 1920),
    "drawable-port-xxxhdpi": (1440, 2560),
    "drawable-land-mdpi": (480, 320),
    "drawable-land-hdpi": (800, 480),
    "drawable-land-xhdpi": (1280, 720),
    "drawable-land-xxhdpi": (1920, 1080),
    "drawable-land-xxxhdpi": (2560, 1440),
}


def write_png(path: Path, im: Image.Image) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "PNG", optimize=True)


def fox_square(size: int, pad_ratio: float, background) -> Image.Image:
    fox = Image.open(SRC).convert("RGBA")
    canvas = Image.new("RGBA", (size, size), background)
    inner = max(1, int(size * (1 - 2 * pad_ratio)))
    fox = fox.resize((inner, inner), Image.Resampling.LANCZOS)
    off = (size - inner) // 2
    canvas.alpha_composite(fox, (off, off))
    return canvas


def rounded(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, im.size[0] - 1, im.size[1] - 1), fill=255)
    out = im.copy()
    out.putalpha(mask)
    return out


def splash(size: tuple[int, int]) -> Image.Image:
    w, h = size
    canvas = Image.new("RGBA", (w, h), BG)
    side = int(min(w, h) * 0.46)
    fox = fox_square(side, 0.0, (0, 0, 0, 0))
    canvas.alpha_composite(fox, ((w - side) // 2, (h - side) // 2))
    return canvas


def feature_graphic() -> Image.Image:
    feat = Image.new("RGBA", (1024, 500), BG)
    glow = Image.new("RGBA", (1024, 500), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse((280, -80, 744, 460), fill=(243, 204, 107, 48))
    feat = Image.alpha_composite(feat, glow.filter(ImageFilter.GaussianBlur(48)))
    fox = Image.open(SRC).convert("RGBA").resize((360, 360), Image.Resampling.LANCZOS)
    feat.alpha_composite(fox, (80, 70))
    draw = ImageDraw.Draw(feat)
    font_big = font_sm = ImageFont.load_default()
    for cand in (
        "/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
        "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ):
        if Path(cand).exists():
            try:
                font_big = ImageFont.truetype(cand, 52)
                font_sm = ImageFont.truetype(cand, 26)
                break
            except OSError:
                pass
    draw.text((480, 160), "Hoa the Fox Sage", font=font_big, fill=GOLD)
    draw.text((480, 230), "손금보는 호아도사", font=font_big, fill=CREAM)
    draw.text((480, 310), "Palm reading on your phone", font=font_sm, fill=(198, 190, 230, 255))
    return feat


def main() -> None:
    if not SRC.exists():
        raise SystemExit(f"missing mascot: {SRC}")
    if not (RES / "mipmap-anydpi-v26").exists():
        raise SystemExit(f"Android res/ not found at {RES}; run npx cap add android first")

    for folder, size in LEGACY.items():
        # Leave a margin so legacy icons do not fill the entire square.
        icon = fox_square(size, 0.14, BG)
        write_png(RES / folder / "ic_launcher.png", icon)
        write_png(RES / folder / "ic_launcher_round.png", rounded(icon))

    for folder, size in ADAPTIVE_FG.items():
        # Transparent padding so the fox stays inside the 66% safe zone.
        write_png(RES / folder / "ic_launcher_foreground.png", fox_square(size, 0.17, (0, 0, 0, 0)))

    # Themed-icon monochrome layer: white fox, transparent background.
    fox = Image.open(SRC).convert("RGBA")
    grey = fox.convert("L")
    # Keep the fox body, drop the near-black night background.
    alpha = grey.point(lambda v: 0 if v < 30 else 255)
    mono = Image.merge("RGBA", (
        Image.new("L", fox.size, 255),
        Image.new("L", fox.size, 255),
        Image.new("L", fox.size, 255),
        alpha,
    ))
    for folder, size in ADAPTIVE_FG.items():
        canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        inner = int(size * 0.66)
        m = mono.resize((inner, inner), Image.Resampling.LANCZOS)
        off = (size - inner) // 2
        canvas.alpha_composite(m, (off, off))
        write_png(RES / folder / "ic_launcher_monochrome.png", canvas)

    for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
        (RES / "mipmap-anydpi-v26" / name).write_text(
            """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>
</adaptive-icon>
"""
        )

    (RES / "values" / "ic_launcher_background.xml").write_text(
        """<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#0D1236</color>
</resources>
"""
    )

    for folder, size in SPLASH.items():
        write_png(RES / folder / "splash.png", splash(size))

    PLAY.mkdir(parents=True, exist_ok=True)
    write_png(PLAY / "icon-512.png", fox_square(512, 0.08, BG))
    write_png(PLAY / "feature-graphic-1024x500.png", feature_graphic().convert("RGB"))
    print(f"Wrote launcher, splash, and Play graphics under {RES} and {PLAY}")


if __name__ == "__main__":
    main()
