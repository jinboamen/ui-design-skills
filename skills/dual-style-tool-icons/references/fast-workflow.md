# Fast production workflow

Optimize repeated work and tool round trips, not the delivery contract or product styling. Default output remains nine files. Do not promise a fixed completion time; service queues, revisions and template availability vary.

## Three concepts, two PNG treatments

- Make three separate image-generation calls, one per concept. Generate neutral foregrounds with explicit functional negative spaces; the same approved contour can receive Color and Frost materials. Do not convert a coloured finished badge into a mask or reuse the newly authored SVG.
- Share only the contour. Color must reuse one of its 24 catalogued original baseplates; Frost must reuse one of its nine original templates. Keep each product's own foreground styling, optical scale and spacing.
- Add a product-specific generation only if the shared contour cannot meet both product styles, or the user asks for independently different product compositions. Retry only the failing option. Do not regenerate passed options when a template, size or export issue is the cause.
- Where the runtime permits concurrent image requests, submit independent concepts concurrently. Otherwise use three sequential calls. Do not spawn agents or change models/API providers just to force concurrency.
- Author Color SVGs and prepare templates while image requests are running when tool scheduling allows. Avoid waiting without doing independent preparation.

## Local templates only

- `assets/manifest.json` is the available-asset inventory. Load its actual bundled PNG/SVG and stored foreground recipe; verify hashes with `scripts/check_offline_assets.py`. Do not scan Figma, re-export nodes, or request account access during generation.
- The allowed library remains Color 24 / Frost 9. Do not fill gaps by recolouring another template. Select a suitable available original; report a specifically requested missing entry.
- Reuse `scripts/compose_offline.py` for PNG composition. Dependencies: Python and Pillow; no author-specific absolute paths. Image generation still needs its normal image-generation service; absence of a Figma requirement does not mean the AI generator works without network.
- Prepare the three image-generated contours once, check filled geometry, then apply separate product treatments locally. Write Color SVGs independently using the original bundled vector base.
- Produce final 80px files before enlarging previews. Frost is fit into 78px and placed on an 80px transparent canvas; Color uses its full 80px base.
- Complete-library verification (`--require-complete`) is an authoring/release gate. A subset must be labelled as a subset, never distributed as the complete 33-template package.

## One consolidated quality pass

Create one sheet outside the delivery folder containing each option at actual size and a nearest-neighbour enlargement, with light/dark backgrounds where alpha matters. Check functional holes, fold gaps, centring, corner radii and rim completeness. Run file/alpha validation once after final composition; repeat only checks affected by corrections. Fix the specific failure rather than rerunning generation for all assets.

Record generation call count, cache hits/misses, elapsed generation time and final QA status in the working notes. Use these measurements to report a real improvement on the next run, rather than an untested speed claim.
