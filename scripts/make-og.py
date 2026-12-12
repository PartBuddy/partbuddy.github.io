"""Build public/og.png, the social card, from the app screenshot clarify-dark.png.

Run from anywhere: python scripts/make-og.py [screenshot.png]. Made by Codex (12.12.2026).
Uses Pillow, NumPy and the sharp of this repository's node_modules for the SVG logo.
"""
import argparse
import io
from pathlib import Path
import shutil
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
WIDTH, HEIGHT = 1200, 630
S = 2  # Supersample type and clipped edges.


def render_logo():
    js = """const sharp = require('sharp');
        sharp('public/logo-inverse.svg', {density: 288}).resize({height: 68}).png()
            .toBuffer().then(buffer => process.stdout.write(buffer));"""
    png = subprocess.check_output([shutil.which("node") or "node", "-e", js], cwd=ROOT)
    return Image.open(io.BytesIO(png)).convert("RGBA")


def background():
    y, x = np.ogrid[:HEIGHT * S, :WIDTH * S]
    intensity = .39 * np.exp(-((x / S - 980) / 320)**2 - ((y / S - 126) / 245)**2)
    base, glow = np.array([8, 9, 11]), np.array([47, 106, 214])
    return Image.fromarray(np.rint(base + intensity[..., None] * (glow - base)).astype("uint8"))


def place_window(card, screenshot):
    # Crop the project tree and top bar, retaining the viewport and question card.
    with Image.open(screenshot) as source:
        unit = source.width / 1200
        region = source.crop((round(267 * unit), round(33 * unit), source.width, source.height))
        width = 630 * S
        window = region.convert("RGB").resize((width, round(width * region.height / region.width)),
                                               Image.Resampling.LANCZOS)
    x, y = 578 * S, 157 * S
    shadow = Image.new("L", card.size)
    ImageDraw.Draw(shadow).rounded_rectangle((x, y + 8*S, x + width, y + window.height + 8*S),
                                             radius=12*S, fill=110)
    card.paste((0, 0, 0), (0, 0), shadow.filter(ImageFilter.GaussianBlur(16*S)))
    mask = Image.new("L", window.size)
    bounds = (0, 0, width - 1, window.height - 1)
    ImageDraw.Draw(mask).rounded_rectangle(bounds, radius=12*S, fill=255)
    ImageDraw.Draw(window).rounded_rectangle(bounds, radius=12*S, outline="#343943", width=S)
    card.paste(window, (x, y), mask)


def label(card, wording, x, baseline, size, weight, color, tracking=0):
    font = ImageFont.truetype(str(ROOT / "public" / "fonts" / "inter-var.woff2"), size * S)
    font.set_variation_by_axes([weight])
    draw = ImageDraw.Draw(card)
    if not tracking:
        draw.text((x*S, baseline*S), wording, font=font, fill=color, anchor="ls")
        return
    for i, char in enumerate(wording):
        # Prefix advance includes Inter's pair kerning.
        advance = font.getlength(wording[:i+1]) - font.getlength(char)
        draw.text((x*S + advance + i*tracking*S, baseline*S), char,
                  font=font, fill=color, anchor="ls")


def build(screenshot):
    card = background()
    place_window(card, screenshot)
    logo = render_logo()
    card.paste(logo, (64*S, 60*S), logo)
    label(card, "Parts that fit.", 61, 253, 74, 700, "#f5f6f8", -3.2)
    label(card, "First print.", 61, 326, 74, 700, "#9da5b3", -3.2)
    label(card, "Free CAD for 3D printing. Describe a part or shape it yourself.",
          64, 444, 17, 430, "#c5cbd4", -.25)
    label(card, "partbuddy.github.io", 64, 565, 17, 570, "#a4afbf")
    card.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS).save(ROOT / "public" / "og.png", optimize=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("screenshot", type=Path, nargs="?", default=ROOT / "src" / "assets" / "shots" / "clarify-dark.png")
    build(parser.parse_args().screenshot)
