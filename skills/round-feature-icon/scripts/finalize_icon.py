#!/usr/bin/env python3
from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image


def square_crop(image: Image.Image) -> Image.Image:
    width, height = image.size
    side = min(width, height)
    left = (width - side) // 2
    top = (height - side) // 2
    return image.crop((left, top, left + side, top + side))


def alpha_bbox(image: Image.Image):
    alpha = image.getchannel("A")
    return alpha.point(lambda value: 255 if value > 8 else 0).getbbox()


def fit_foreground(foreground: Image.Image, fit: int, y_offset: int) -> Image.Image:
    foreground = foreground.convert("RGBA")
    bbox = alpha_bbox(foreground)
    if bbox is None:
        return Image.new("RGBA", (320, 320), (0, 0, 0, 0))

    cropped = foreground.crop(bbox)
    scale = fit / max(cropped.size)
    new_size = (
        max(1, round(cropped.width * scale)),
        max(1, round(cropped.height * scale)),
    )
    resized = cropped.resize(new_size, Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (320, 320), (0, 0, 0, 0))
    x = (320 - resized.width) // 2
    y = (320 - resized.height) // 2 + y_offset
    canvas.alpha_composite(resized, (x, y))
    return canvas


def finalize_foreground(args: argparse.Namespace) -> Image.Image:
    background = Image.open(args.background).convert("RGBA")
    background = square_crop(background).resize((320, 320), Image.Resampling.LANCZOS)
    foreground = Image.open(args.foreground).convert("RGBA")
    foreground = fit_foreground(foreground, args.fit, args.y_offset)
    background.alpha_composite(foreground)
    return background.resize((args.size, args.size), Image.Resampling.LANCZOS)


def finalize_full_icon(args: argparse.Namespace) -> Image.Image:
    icon = Image.open(args.foreground).convert("RGBA")
    icon = square_crop(icon)
    return icon.resize((args.size, args.size), Image.Resampling.LANCZOS)


def parse_args() -> argparse.Namespace:
    skill_dir = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(
        description="Composite a transparent icon foreground onto the fixed background."
    )
    parser.add_argument("--foreground", required=True, help="Transparent foreground PNG.")
    parser.add_argument("--output", required=True, help="Final 240x240 PNG path.")
    parser.add_argument(
        "--background",
        default=str(skill_dir / "assets" / "icon-background.png"),
        help="Fixed background PNG. Defaults to this skill's bundled background.",
    )
    parser.add_argument("--size", type=int, default=240, help="Final square output size.")
    parser.add_argument(
        "--fit",
        type=int,
        default=200,
        help="Foreground bounding-box max size on the 320px source canvas.",
    )
    parser.add_argument("--y-offset", type=int, default=0, help="Vertical foreground offset.")
    parser.add_argument(
        "--mode",
        choices=("foreground", "full-icon"),
        default="foreground",
        help="Use foreground mode to preserve the fixed background.",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    if args.mode == "foreground":
        final = finalize_foreground(args)
    else:
        final = finalize_full_icon(args)

    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    final.save(output, "PNG")


if __name__ == "__main__":
    main()
