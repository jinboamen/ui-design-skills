---
name: instant-voice-avatar
description: "根据一句话直接生成三张同风格声音头像或音效图标，跳过分轮问答。"
---

# 快捷声音头像

Generate three separate images immediately from a single brief. No wizard, prompt confirmation or selection step.

## Choose the framing before writing a prompt

Classify each request or spreadsheet row by what the user wants the icon to represent. Explicit intent takes priority. In mixed tables, use the module and description alongside the name.

- **Sound effect (`sfx`)** — depict an audible event, including laughter or thunder. Read [sound effects](references/sound-effects.md). Use the entire sound motif, without the portrait crop or shoulder rules.
- **Portrait (`bust`)** — a voice persona or character. For example, a drummer is a portrait and a drumbeat is an effect.
- **Standalone object (`object`)** — retain the existing object mode for other objects with no sound-effect intent. For a mixed list, never select one layout for the whole file. Ask only if the intended subject is genuinely unresolved.

## Illustration style

Use one cohesive two-dimensional pop sticker style. Keep the outer contour smooth and round, with a dark ink outline, large color blocks, two-tone hard cel shading, and a few crisp highlights. Use two saturated candy colors and one quieter accent. Simplify hair and accessories into readable masses. Avoid photographic or glossy 3D rendering, excess detail, letters, logos and scene backgrounds. Use the supplied gradient for the background. References supplied by the user guide appearance only.

## One-Line Keyword Template

Offer this template when the user needs help writing a brief:

```text
对象：[真人姓名｜游戏角色+游戏名｜动漫角色+动漫名｜音效名｜物品]；特征：[外观、表情、气质]；服装/配色：[内容]；参考图：[外观参考，可选]；不要：[内容，可选]
```

Example:

```text
对象：戴耳机的橘猫；特征：自信；配色：薄荷绿与橙色；不要：文字
```

Accept ordinary natural-language one-sentence requests too. If a non-critical field is absent, use a restrained default consistent with the subject and locked house art style. If the subject cannot be identified, ask one concise clarification before generating.

## Consistency

Use the supplied brief and authorized references. Avoid searching for private names or uploading reference photos elsewhere. Keep the same silhouette, palette and outfit across all three alternatives. Vary expression or a small gesture. Face and shoulders should be front-facing for busts.

## Output Contract & Strict Framing Constraints

Every delivered image must be:

- One independent `256 x 256` opaque PNG (`hasAlpha: no`); create exactly three files, never a collage, contact sheet, or multi-avatar canvas.
- Placed on the **exact standardized deep blue-teal gradient backdrop** (`assets/avatar-bg-gradient.png`: pure black `#000000` at the top smoothly transitioning into a soft dark cyan-teal glow `#18495B` centered at the bottom edge). **Never use a plain `#000000` solid black background**, and guarantee every avatar has the exact same gradient backdrop. Never supply transparent corners or a circular mask; the host applies its own circle.
- One clear centered subject, with no text, numbering, logos, watermark, border, unrelated objects, or extra characters.

For `sfx` use the sound-effect framing and review rules above. The following framing applies to portraits:

1. **Consistent Head Proportion (头部占比高度统一):** Head (face + hair/main headwear) must uniformly occupy **~68%–74% of canvas height** across all avatars—bold and full inside the circle, never too small with excessive empty margin.
2. **Strict Horizontal Centering & Visual Center (严格水平居中 + 视觉中心对齐):** Subject MUST be **strictly horizontally centered (`X center = 50%`)**, with the head/face centered squarely in the visual center of the canvas (around 45%–50% vertically). Zero left/right drift.
3. **Bottom-Flush Extension & Uniform Neck/Shoulder Exposure (底部贴底延展 + 颈肩露出量统一):**
   - For people or human-like characters, show ONLY a compact, uniform band of neck + collar + upper-shoulder edge (**~18%–22% of canvas height at bottom**)—never only a bare neck on one avatar and full chest/upper arms on another.
   - The bottom collar/shoulder edge MUST **extend seamlessly flush to the very bottom edge (`y = 100%`)** of the square with **zero gap, zero empty strip, and zero horizontal/curved/floating cutout**, preventing bottom clipping bars inside the circular UI mask.
   - Reserve a tight **4%–6% clear safety space** (`10–15 px` at 256 px) above the highest head detail and **6%–10% clear space** on both left and right so the full head, hair, ears, and headwear stay safely inside the circular crop while keeping the face large and punchy.
4. **Standardized Gradient Backdrop (统一渐变底板):** Always composite onto or strictly match `assets/avatar-bg-gradient.png`.

## Generation and delivery

Make three separate image requests. Deliver each final square PNG independently. Keep new revisions in separate files. See composition instructions below.

## Prompt Core for Portraits (use references/sound-effects.md for sfx)

Use this structure for each direct image call, filling it with the parsed one-line brief:

```text
Asset type: one direct mobile voice-avatar PNG
Subject: the described character and its approved identifying features.
Style/medium: bright two-dimensional chibi illustration with clean ink contours and graphic two-tone highlights.
Layout: one image, one strictly centered avatar, one square canvas; no grid, collage, divider, label, number, or frame
Camera: exact straight-on front-facing view; face, headwear, and shoulders strictly parallel to the image plane; zero head turn, tilt, side view, or three-quarter view
Composition: strictly horizontally centered (X center = 50%), head positioned squarely in the visual center; consistent large chibi head proportion (head + hair/headwear ~68%–74% of canvas height); compact uniform neck + collar + upper-shoulder edge band (~18%–22% at bottom, never bare neck only and never full chest/upper arms) extending seamlessly flush to the very bottom edge (y = 100%) with zero bottom gap or cutout; reserve tight 4%–6% top margin and 6%–10% side margins
Backdrop: transparent outside the sticker silhouette. Apply the gradient during composition.
Constraints: one subject only; no text, logos, watermarks, extra characters, or unrelated props; preserve key identity anchors with charming comic-portrait likeness (recognizable without literal copying)
Avoid: 3D render, photorealism, realistic skin, literal photo tracing, stiff exact copy of reference image, soft airbrush gradients on character, painterly shading, glossy anime rendering, messy sketchy lines, glow aura, solid plain pure-black #000000 background, off-center positioning, tiny head, bottom gap under shoulders, floating curved bust cutout, full chest or upper arms, <user exclusions plus relevant defaults>
```

## Local composition

Ask the image generator for one centered, transparent PNG per call. Keep temporary sources outside the skill. Use a new output path per result. On macOS set SOURCE_PNG and FINAL_PNG to absolute input and output paths outside the skill folder. Run from the skill directory.

```sh
osascript -l JavaScript scripts/compose_on_gradient.js "$SOURCE_PNG" "$FINAL_PNG" bust "$PWD/assets/avatar-bg-gradient.png"
```

Use `bust` for a bottom-aligned portrait, `object` for a standalone object with a maximum extent of 78%, or `sfx` for a sound with its whole silhouette inside a circle of radius 120 px. Outside macOS use an equivalent compositor with those dimensions. For opaque-only generators, supply the included background as a reference and explicitly check the result for deviations. Never label an approximate background an exact match.

Check each square PNG is 256 × 256 with no alpha channel. Inspect previews at 52 and 76 px using a temporary circular mask. Verify the subject, margins and color consistency. Deliver the three square files without the mask. Keep reference material and identifying names out of output filenames.
