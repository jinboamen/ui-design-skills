---
name: dual-style-tool-icons
description: "为同一个工具制作三套图标方案，输出三个可编辑 SVG 和六个 PNG 文件。"
---

# Color & Frost Tool Icons

Create a single delivery folder named after the tool. It must contain six Color files and three Frost files; do not add files at the delivery-folder root. Read [delivery.md](references/delivery.md) before producing files.

Use the default [fast workflow](references/fast-workflow.md): three image-generated foreground concepts shared between the two PNG product treatments, with three separately authored Color SVGs. Independence means PNGs are independent of the new SVGs; it does not require generating the same concept twice for two products.

## No Figma at generation time

Use the local files in `assets/manifest.json`. Each style has a distinct template library. Use a separate image generation tool for foregrounds.

Read [offline-use.md](references/offline-use.md) and run `python3 scripts/check_offline_assets.py` before selecting templates. The current package has only the assets declared in its manifest; never claim all 33 are present unless the complete-library check passes.

## Start

1. Identify the tool name, its primary action, object, and outcome. Ask one concise question only if the function is genuinely unclear.
2. Develop three distinct *visual metaphors*, not three unrelated art styles. For example, a repair tool can use a wrench + spark, a shield + patch, and a chip + restore arrow.
3. Select a locally bundled original template from `assets/manifest.json`; do not query Figma. Keep the 24-item Color catalogue and nine-item Frost catalogue as the allowed universe, but select only entries with actual files. If a requested template is missing, report the missing asset to the package owner, not a Figma login requirement to the colleague.
4. Read [Color](references/color-style.md) and [Frost](references/frost-style.md) before composing.
5. Load and follow the `imagegen` skill before creating any PNG asset.
6. Read [foreground-quality.md](references/foreground-quality.md) before generating or extracting a foreground. Approve the contour at its final display size before applying template effects. Evaluate the actual pixels before accepting a result.

## Design the Three Concepts

Use one shared function brief for all deliverables, then adapt it per product. Keep each option recognizably about the same tool while varying the central silhouette or supporting motif.

Default to precise geometric UI foregrounds: shared line weights and radius tokens, centred details, equal mirrored parts and controlled curves. Cuteness means rounded proportions, not hand-drawn irregularity. Follow the construction and geometry checks in `references/foreground-quality.md` before approving any foreground.

Foregrounds must be filled (面性) icons, not outline/linear icons. Keep the primary object as a substantial solid mass; use only small cutouts or contrasting filled details for meaning. For a clock, the clock face/body is filled and the hands are small contrasting details; never hollow the entire dial into a ring. A thin decorative inner contour may accent the filled object but cannot replace its fill.

Never use text, watermark, generic AI illustration scenery, people, arbitrary brand logos, or a copied competitor icon. Use a platform/game mark only when the tool explicitly concerns that platform/game and the user provides an authorized asset.

## Produce Color

### SVG

Create three native, editable 40×40 SVG files. Follow `references/color-style.md`: choose a catalogued baseplate from the 24 supplied vector bases, preserve its vector geometry and ALL original gradient, opacity, outline, blend and shadow properties, and add a new foreground above it. Do not replace the template with a generic gradient circle. The final SVG must contain no embedded raster or external asset. Give every foreground corner and endpoint a real radius of at least 1px; any foreground contour must use the exact rounded silhouette clipped inward. Inspect centring, corners and template fidelity at actual size and 8×.

### PNG

Create three separate 80×80 PNGs from three image-generated foreground concepts. By default reuse those concepts for Frost's PNG treatment as well, retaining holes/folds that both products need. They must not be exported, rasterized, traced, composited from, or passed as reference from the just-created SVG files. Give image generation the shared function brief plus the confirmed reference shapes and a request for clean neutral foregrounds; then apply Color's own documented colours and materials. Use only the bundled original 80×80 baseplate PNG named in the manifest. Never repaint it in pixels or with image generation. Exporting that ORIGINAL blank template is allowed; exporting the NEW complete SVG as a PNG is forbidden. Same-number SVG and PNG must select the same approved template. No extra 1px border for Color; preserve natural transparent corners and the entire rim without cropping or erasing edge pixels.

The PNG counterpart shares the option number and function brief with its SVG, but need not be pixel-identical. It must still look like a Color icon at 80px.

## Produce Frost

Create three 80×80 PNGs using the Frost template system and the same approved image-generated foreground concepts as Color by default. There are exactly nine approved baseplates, not nine freely interpreted colour palettes. Follow `references/frost-style.md`: reuse the bundled original baseplate and foreground recipe, and compose locally with `scripts/compose_offline.py`. Reuse the baseplate unchanged apart from uniform sizing/placement. Only the central functional silhouette is new; its gradient fill, gradient outline, and two shadows must reuse the selected template's actual parameters. Never feed a complete badge to image generation and accept a repainted baseplate. If a requested template is not bundled, report it as missing; do not connect to Figma or invent a substitute.

Use image generation to create or refine the foreground concept; do not allow it to invent a new baseplate. Render at a larger working size if helpful, then export the final 80×80 PNG with transparent outer corners and a fully transparent one-pixel border on all four sides.

## Verify and Deliver

Run from the skill directory. Replace the first Timer with the delivery path and the second with the tool name. Use the validator before handing over. It checks folder structure, filenames, PNG dimensions/alpha, and SVG constraints:

```bash
python3 scripts/validate_icon_output.py Timer Timer
```

Visually inspect each option at 80px against bundled references and baseplate assets. Regenerate any option whose feature is unclear, cropped, inconsistent in style, or too similar to another option.

In the handoff, state the three metaphors and the Frost baseplate selected for each option. Do not claim a Color PNG was independently generated unless it was actually produced without using the new SVG as its source.
