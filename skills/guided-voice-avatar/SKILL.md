---
name: guided-voice-avatar
description: "通过三轮中文问答确定形象、参考和配色，生成三张声音头像或音效图标。"
---

# 问答式声音头像

Use the three-question wizard below. After the answers, generate one batch of three avatars.

## Choose the framing before writing a prompt

Classify each request or spreadsheet row by what the user wants the icon to represent. Explicit intent takes priority. In mixed tables, use the module and description alongside the name.

- **Sound effect (`sfx`)** — depict an audible event, including laughter or thunder. Read [sound effects](references/sound-effects.md). Use the entire sound motif, without the portrait crop or shoulder rules.
- **Portrait (`bust`)** — a voice persona or character. For example, a drummer is a portrait and a drumbeat is an effect.
- **Standalone object (`object`)** — retain the existing object mode for other objects with no sound-effect intent. For a mixed list, never select one layout for the whole file. Ask only if the intended subject is genuinely unresolved.

## Illustration style

Use one cohesive two-dimensional pop sticker style. Keep the outer contour smooth and round, with a dark ink outline, large color blocks, two-tone hard cel shading, and a few crisp highlights. Use two saturated candy colors and one quieter accent. Simplify hair and accessories into readable masses. Avoid photographic or glossy 3D rendering, excess detail, letters, logos and scene backgrounds. Use the supplied gradient for the background. References supplied by the user guide appearance only.

## Non-Negotiable Output Contract

Every delivered avatar must be:

- A `256 x 256` square PNG (`hasAlpha: no`, fully opaque).
- Placed on the **exact standardized deep blue-teal gradient backdrop** (`assets/avatar-bg-gradient.png`: pure black `#000000` at the top smoothly transitioning into a soft dark cyan-teal glow `#18495B` centered at the bottom edge). **Never use a plain `#000000` solid black background**, and never let different avatars have inconsistent background colors or glow positions. Do not output transparent corners or a circular mask; the host application applies its own circular mask.
- Free of text, numbering, logos, watermarks, borders, and extra characters.
- Saved as three independent files, never as a contact sheet or collage.

### Portrait Framing, Proportion & Alignment Rules (bust only)

1. **Consistent Head Proportion (头部占比高度统一):** Across all human/character avatars, keep the head proportion strictly uniform and bold: the head (face + hair/main headwear) must occupy roughly **68%–74% of the total canvas height**, filling the circular frame generously and punchily at small UI sizes (neither tiny with excessive empty margin nor clipped by the circular edge).
2. **Exact Horizontal Centering & Visual Center (严格水平居中 + 视觉中心对齐):** Every character or object MUST be **strictly horizontally centered** (`center X = 50%` of canvas width), with the head/face centered squarely in the visual center of the frame (around 45%–50% vertically). Never allow off-center left/right drift or vertical imbalance.
3. **Bottom-Flush Extension & Uniform Neck/Shoulder Exposure (底部贴底延展 + 颈肩露出量统一):**
   - For all human/character busts, the bottom content (neck, collar, upper shoulders) MUST **extend seamlessly all the way to the very bottom edge of the square (`y = 100%`)** with **zero gap, zero empty strip, and zero horizontal/curved/floating cutout** so the host's circular mask never reveals an awkward clipped bar at the bottom.
   - Keep neck and shoulder exposure **strictly uniform across every character**: show only a compact, consistent upper-collar / upper-shoulder band (**~18%–22% of canvas height at the bottom**). Never let one avatar show only a neck while another shows full shoulders, chest, and upper arms.
   - Reserve **4%–6% unobstructed top margin** (`10–15 px` at 256 px) above the highest hair/headwear point and **6%–10% unobstructed side margins** on left and right so the full head, ears, and headwear stay safely inside the host's circular crop while keeping the face large and impactful.
4. **Standardized Gradient Backdrop (统一渐变底板):** Every final avatar MUST sit on the exact same bundled `assets/avatar-bg-gradient.png` backdrop.

## Three-Question Wizard

Always read [the wizard](references/wizard.md) before the first question. Ask exactly one question per turn and do not generate during questions 1 through 2. After the user answers question 3, create the three independent base files in that same turn.

The three questions are fixed:

1. Subject type and identity: real person plus name/nickname; game character plus character and game name; anime character plus character and anime name; object name; sound effect name or a specific other concept.
2. Reference image: none or appearance reference (inspect every uploaded reference before continuing; always keep the locked house art style).
3. Optional extra brief: voice persona, emotion, colors, clothing/materials, signature details, and things to avoid. The user may leave this blank.

For effects, keep the same audible event across the batch. Change only the angle, expression or action intensity.

Use only authorized visual references. Do not submit private images or names to public searches. Keep distinguishing shapes and colors consistent across the three alternatives.

## Generation and Delivery

Use the composition instructions at the end for every output.

After the third answer:

1. Generate three independent square source PNGs as the base batch. Each call creates exactly one image with exactly one avatar; never use a contact sheet, grid, collage, or multi-panel source image.
2. Prefer generating on a **transparent background** (`background: transparent`) and running `scripts/compose_on_gradient.js` with the selected mode (`sfx`, `bust` or `object`) to center and composite onto the exact bundled `assets/avatar-bg-gradient.png` at `256 x 256` (`hasAlpha: no`). If the active generator cannot output transparency, pass `assets/avatar-bg-gradient.png` as the exact backdrop reference and enforce the gradient and the selected layout rules strictly in the prompt, then resize to `256 x 256` and visually verify.
3. When targeted refinement is needed, generate the repair image as a new file; keep the original file and do not overwrite, delete, or describe it as discarded.
4. Deliver the full generated set immediately: the three base PNGs plus any later refinement PNGs created in the same request. Group files by batch and make it clear that the user may use any image directly. Do not force the user through a separate choice step.

For later revisions, preserve all parts of the prior character lock and locked house art style unless the user explicitly changes them. Generate another complete set of three files; do not restart the three-question wizard unless the user asks for a new avatar concept.

## Rights and Privacy

Use only reference images the user supplies or is authorized to use. Treat a reference image as an input for the current request; do not copy it into the skill or reuse it in later work without an explicit user request. Do not infer sensitive personal traits from portraits.

## Local composition

Ask the image generator for one centered, transparent PNG per call. Keep temporary sources outside the skill. Use a new output path per result. On macOS set SOURCE_PNG and FINAL_PNG to absolute input and output paths outside the skill folder. Run from the skill directory.

```sh
osascript -l JavaScript scripts/compose_on_gradient.js "$SOURCE_PNG" "$FINAL_PNG" bust "$PWD/assets/avatar-bg-gradient.png"
```

Use `bust` for a bottom-aligned portrait, `object` for a standalone object with a maximum extent of 78%, or `sfx` for a sound with its whole silhouette inside a circle of radius 120 px. Outside macOS use an equivalent compositor with those dimensions. For opaque-only generators, supply the included background as a reference and explicitly check the result for deviations. Never label an approximate background an exact match.

Check each square PNG is 256 × 256 with no alpha channel. Inspect previews at 52 and 76 px using a temporary circular mask. Verify the subject, margins and color consistency. Deliver the three square files without the mask. Keep reference material and identifying names out of output filenames.
