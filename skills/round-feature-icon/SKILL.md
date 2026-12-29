---
name: round-feature-icon
description: "根据关键词制作一枚 240×240 PNG 功能入口图标，使用固定圆形底图。"
---

# 圆形功能入口图标

Use this skill to generate one finished `240x240` PNG icon from a short user keyword or prompt.

## Core Rules

- Always use `assets/icon-background.png` as the final background. Never ask the image model to redraw, reinterpret, recolor, crop, blur, or replace the background.
- Prefer generating only the foreground symbol as a transparent PNG, then composite it over the fixed background with `scripts/finalize_icon.py`.
- Use the style guide and any authorized references supplied for this request.
- Output exactly one final PNG at `240x240`.
- Do not add text unless the user requests it or the concept requires a very short mark such as `CDK`, `译`, or `G`.
- Avoid white/gray edge halos. If the image generator cannot return a real alpha PNG, ask it to generate the foreground on a solid near-black temporary matte (`#101414` or pure black), not on white, gray, or checkerboard. Remove that temporary matte before compositing onto the fixed background.
- If image generation is unavailable, rate-limited, or cannot produce a suitable foreground, do not deliver a hand-drawn/local procedural approximation as the final icon unless the user explicitly approves that fallback.

## Visual Style

- Dark circular app icon background: black/charcoal top and center, subtle blue glow at the bottom edge.
- Centered soft 2.5D / lightly raised object. Keep it close to the guide: mostly flat front-facing shapes with gentle thickness, not a strong 3D render.
- Rounded, friendly geometry with shallow bevels, low-gloss highlights, soft ambient occlusion, and a very subtle contact shadow.
- Bright gradients and high-saturation accents: green, orange, cyan, blue, purple, pink, yellow.
- One main symbol, sometimes with one small supporting symbol. Keep detail sparse and readable at 240px.
- Subject occupies roughly 62-72% of the 320px canvas, with comfortable circular safe margins.
- Prefer a mostly front-facing icon with only slight top/side visibility. Avoid obvious isometric depth, dramatic perspective, and thick extruded volume.
- Avoid visible sketch lines, flat strokes, procedural-looking vector shapes, thin outlines, extra decorative stripes, complex ribbons, many tiny decorations, pure 3D product-rendering, glassy reflections, and strong 3D realism.

## Workflow

1. Interpret the user prompt as the icon subject keyword and any optional modifiers.
2. Use the prompt template in `references/style-guide.md`.
3. Generate the foreground with this priority:
   - Best: a real transparent PNG with alpha, centered on a transparent square canvas.
   - If the output is RGB, checkerboard-backed, white-backed, or gray-backed: reject and regenerate on a solid near-black temporary matte (`#101414` or black). Do not accept checkerboard or white backgrounds because they cause visible white edge halos after extraction.
4. Remove any temporary near-black matte carefully before compositing. Defringe the edge so there is no white/gray outline.
5. Run:

```bash
python3 scripts/finalize_icon.py --foreground foreground.png --output final-icon.png
```

Requires Python 3.10+ with Pillow. Run from the skill folder. Install using `python3 -m pip install -r scripts/requirements.txt` in a virtual environment.

6. If the image tool only returns a full icon image, regenerate or edit until the foreground is available separately. Use `--mode full-icon` only as a last-resort resize helper because it cannot guarantee the fixed background.
7. Verify the output dimensions are `240x240` and PNG.
8. Compare the result against the style guide before delivering. Reject and regenerate if the object has obvious white/gray edge halos, looks too pure-3D, too realistic, too thick, too glossy, too detailed, too small, too thin, flat, line-art-like, or materially different from the approved style.

## Prompt Skeleton

Use this structure, replacing bracketed fields:

```text
Generate ONLY the foreground object for a mobile app icon, square canvas.
Subject: [具体（不要抽象描述）的图标，比如：会员、客服、充值、任务中心].
Style: soft 2.5D / lightly raised app icon, mostly flat front-facing rounded shapes, shallow bevels, clean simplified silhouette, bright saturated gradients, low-gloss restrained highlight, subtle ambient occlusion, very soft contact shadow, friendly premium utility aesthetic. Slightly dimensional only, not a pure 3D render.
Composition: centered mostly front-facing icon render with only slight top/side thickness, subject fills about 62-72% of the canvas, readable at 240px, no outer circle, no frame.
Background for generation: true transparent alpha PNG if supported. If true transparency is not supported, use a solid near-black temporary matte (#101414 or black), never checkerboard, white, gray, or light background.
Color direction: [可选，比如：自由发挥、绿色+黄色、蓝色+青色、橙色+粉色].
Avoid: photorealism, pure 3D product-render look, isometric toy render, thick extrusion, overly strong depth, glassy reflections, complex tiny decorations, flat vector line icon, hand-drawn/procedural illustration look, hard black outlines, thin line details, extra text, letters, watermark, checkerboard background, white/gray background, changing the fixed dark circular background.
```

Read `references/style-guide.md` when more detail or Chinese wording is useful.
