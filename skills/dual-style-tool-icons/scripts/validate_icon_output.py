#!/usr/bin/env python3
"""Validate the fixed delivery contract for dual-style-tool-icons."""

from __future__ import annotations

import argparse
import json
import re
import struct
import sys
import xml.etree.ElementTree as ET
from pathlib import Path


def png_info(path: Path) -> tuple[int, int, int]:
    data = path.read_bytes()
    signature = b"\x89PNG\r\n\x1a\n"
    if data[:8] != signature or data[12:16] != b"IHDR":
        raise ValueError("not a valid PNG")
    width, height, bit_depth, color_type = struct.unpack(">IIBB", data[16:26])
    if bit_depth == 0:
        raise ValueError("invalid PNG header")
    return width, height, color_type


def has_transparent_safety_border(path: Path) -> bool:
    """Check the required fully transparent outer one-pixel border."""
    try:
        from PIL import Image
    except ImportError:
        raise ValueError("Pillow is required for pixel checks; transparency was NOT verified") from None
    image = Image.open(path).convert("RGBA")
    alpha = image.getchannel("A")
    width, height = image.size
    return all(alpha.crop(box).getextrema() == (0, 0) for box in (
        (0, 0, width, 1), (0, height - 1, width, height),
        (0, 0, 1, height), (width - 1, 0, width, height),
    ))


def validate_svg(path: Path) -> list[str]:
    errors: list[str] = []
    raw = path.read_text(encoding="utf-8")
    if (
        "<image" in raw.lower()
        or "data:image" in raw.lower()
        or re.search(r"(?:xlink:)?href\s*=\s*['\"]https?://", raw, flags=re.IGNORECASE)
    ):
        errors.append("contains an embedded or external raster/image source")
    try:
        root = ET.fromstring(raw)
    except ET.ParseError as exc:
        return [f"is not parseable SVG: {exc}"]
    if root.tag.rsplit("}", 1)[-1] != "svg":
        errors.append("root element is not svg")
    if root.attrib.get("viewBox") != "0 0 40 40":
        errors.append('viewBox must be "0 0 40 40"')
    catalog = Path(__file__).resolve().parent.parent / "assets" / "manifest.json"
    allowed = {item["id"] for item in json.loads(catalog.read_text())["templates"] if item["product"] == "color"}
    bases = [element for element in root.iter() if element.attrib.get("id") == "color-baseplate"]
    if len(bases) != 1:
        errors.append("must declare exactly one color-baseplate group")
    elif bases[0].tag.rsplit("}", 1)[-1] != "g" or bases[0].attrib.get("data-template-id") not in allowed:
        errors.append("baseplate must reference one of the 24 approved local templates")
    elif not list(bases[0]):
        errors.append("approved baseplate group is empty")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("delivery_folder", type=Path)
    parser.add_argument("tool_name")
    args = parser.parse_args()

    root = args.delivery_folder
    color = root / "Color"
    frost = root / "Frost"
    expected = set()
    for index in range(1, 4):
        expected.add(color / f"Color{args.tool_name}{index}.svg")
        expected.add(color / f"Color{args.tool_name}{index}.png")
        expected.add(frost / f"Frost{args.tool_name}{index}.png")

    errors: list[str] = []
    if not color.is_dir() or not frost.is_dir():
        errors.append("delivery folder must contain Color and Frost subfolders")
    actual = {path for path in root.rglob("*") if path.is_file()}
    missing = expected - actual
    unexpected = actual - expected
    errors.extend(f"missing: {path.relative_to(root)}" for path in sorted(missing))
    errors.extend(f"unexpected: {path.relative_to(root)}" for path in sorted(unexpected))

    for path in sorted(expected & actual):
        if path.suffix == ".svg":
            errors.extend(f"{path.relative_to(root)}: {message}" for message in validate_svg(path))
        else:
            try:
                width, height, colour_type = png_info(path)
                if (width, height) != (80, 80):
                    errors.append(f"{path.relative_to(root)}: must be 80×80, got {width}×{height}")
                if colour_type not in (4, 6):
                    errors.append(f"{path.relative_to(root)}: must include an alpha channel")
                elif path.parent == frost and not has_transparent_safety_border(path):
                    errors.append(f"{path.relative_to(root)}: outer one-pixel safety border must be fully transparent")
            except ValueError as exc:
                errors.append(f"{path.relative_to(root)}: {exc}")

    if errors:
        print("FAILED")
        print("\n".join(f"- {error}" for error in errors))
        return 1
    print("OK: file contract checks passed. Contour quality and template fidelity still require visual review.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
