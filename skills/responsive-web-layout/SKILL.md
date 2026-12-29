---
name: responsive-web-layout
description: "把文档转成桌面与移动两套网页，复用组件、绑定变量并检查响应式布局。"
---

# Responsive website design

Create desktop and mobile pages by default. Use the design file specified by the user for components and variables. For a new library, use the suggested roles below.

Read [references/design-system.md](references/design-system.md) before editing Figma. Its token and component rules are mandatory.

## Required workflow

1. Read the input document. Extract page goal, target audience, information hierarchy, sections, CTAs, data/tables, and image needs. Treat it as the sole authority for visible copy.
2. Use the available design tools and the connected file. Inspect existing variables, components, and relevant page examples before creating nodes.
3. Reuse matching instances and select the needed states. Preserve overrides. Create a reusable component for repeated patterns when a suitable component is unavailable.
4. Create the PC page at 1440px and the mobile page at 375px, unless the user explicitly requests only one. Apply the responsive rules in the reference.
5. Bind colors, spacing, radius and opacity to the target library. When starting a new file, define local semantic variables. Report gaps before changing a shared library.
6. Generate images where content benefits from a visual and suitable user-provided imagery is unavailable. Before each image-generation call, load the `imagegen` skill. Use `image_gen` to create a polished, content-specific image; then upload it to Figma and apply it as an image fill. Do not use generic placeholders, stock-looking imagery, or text baked into images.
7. Build the page with auto layout, bind variables and components, then run the two-pass completion review below. Do not hand off until both passes are complete and every discovered issue is fixed.

## Non-negotiable construction rules

- **Copy fidelity is mandatory.** Use only visible text explicitly supplied in the current source document or existing reused component instances. Do not invent example product names, categories, headings, descriptions, search placeholders, benefits, sidebar links, CTA wording, or card data to make a layout look complete. When the document specifies a data field but does not supply values, preserve the field as an empty/dynamic layout slot or use the exact field name from the document; ask the user for values before inserting real copy. Do not infer copy from an image, brand, or general product knowledge.
- Use auto layout for every structural container: page sections, containers, cards, card groups, forms, navigation, and button content rows. Only decorative backgrounds, isolated icons, and art-directed image layers may use absolute positioning.
- In auto layout, structural containers **must use `FILL` width by default**: sections, content columns, card bodies, input controls, lists, card grids, and mobile content. `HUG` is permitted only for text layers and content-sized controls such as buttons, tags, and icon groups. `FIXED` is permitted only for logos, icons, images, fixed-ratio artwork, and intentionally fixed columns. Do not leave a structural container on `HUG` merely because it visually happens to fit.
- Apply the same Fill-first principle to text layers that carry page content: headings, descriptions, article intros, body copy, card titles, card descriptions, and side-card copy must be **Fill container** inside their auto-layout parent and use auto-height. `HUG` text is allowed only for short button labels, tag labels, navigation labels, pagination labels, and icon-adjacent microcopy.
- Prefer `HUG` height for content containers. Do not fix text-container heights.
- Use Inter or a sans-serif fallback covering the required glyphs. Use `{unit: 'AUTO'}` line height for every new text layer.
- Use only even font sizes, with a minimum of 10px. Use the type scale in the reference rather than creating one-off sizes.
- Preserve reading order when changing PC multi-column content into mobile single-column stacks.

## Mandatory two-pass completion review

After the final section is built, complete both passes in this order. Take full-page screenshots and section screenshots for PC and mobile; inspect the actual rendered bounds, not only layer metadata. Fix issues and repeat the affected pass until it passes.

### Pass 1 — design-system compliance

- PC wrappers are exactly 1440px and mobile wrappers exactly 375px. Full-bleed surfaces (header, hero background, section background, footer, CTA band) use `FILL` and span the complete artboard width.
- Each horizontal content band has exactly one page-gutter owner: its outermost content-layout frame. On PC it owns the 120px left/right relationship; on mobile it owns the 16px relationship. Never repeat those page gutters in a child frame. The page root itself remains unpadded when it also contains full-bleed Header/Footer.
- Use a desktop content pattern as the reference: full-width outer layout → one gutter owner → internal Article / Navigation / card groups with 0 page-gutter padding. Never allow a section, inner container, or column to use `HUG` width when it contains `FILL` children. Explicitly verify the whole sizing chain: 1440px content layout (`FILL`) → 1200px usable area (one 120px gutter per side) → fixed side module(s) + tokenized gap + one remaining `FILL` content column. Confirm the children sum to exactly 1200px. For example, a 296px sidebar plus a 64px gap leaves an 840px article column; the article must never independently expand to 1440px.
- Every standard mobile inner-content container is 343px wide and centered (16px page padding). No visible child may overflow its artboard.
- In each repeated sibling group, same-type modules share the same width, height policy, image ratio, padding, radius, CTA placement, and baseline alignment. This includes cards in a grid, sidebar modules, tabs, inputs, and buttons in the same group.
- Verify every structural group uses auto layout; sections and columns use `FILL` width where possible; text uses the selected font with Auto line height, even size, and a minimum of 10px; colors, spacing, radii, and opacity use existing variables; reusable components remain instances. Inspect the selected node *and its full parent/child sizing chain* in metadata; a screenshot alone is not sufficient.
- Explicitly audit every auto-layout frame's width mode before handoff. For each structural frame, the Figma inspector must show **“Fill container”**; any frame showing **“Hug contents / 适应”** is a failure unless it is a text layer or content-sized control listed above.
- Run a mandatory text-clipping audit before handoff: take full-page and section screenshots at readable scale; inspect every long text layer (heading, description, body, card copy, CTA card copy) for ellipsis, cut-off glyphs, hidden lines, overflow, and collision. In metadata, flag any long text that remains `Hug contents`, exceeds its parent width, or sits in a clipping parent without enough height. Fix by switching it to Fill container plus auto-height, then re-check. A design with any unreviewed text crop cannot be handed off.
- Run a mandatory copy-source audit before handoff: enumerate all non-component visible text on each new screen and match each string to the source document. Remove every unmatched string. If a required content value is missing from the source, stop at a dynamic/empty slot and request the value rather than fabricating a realistic example.

### Pass 2 — senior UI designer visual review

Review the result as a critical senior web/UI designer, at full page and section level. Check hierarchy, rhythm, balance, contrast, whitespace, alignment, consistency, truncation, clipping, accidental gaps, image crop quality, CTA emphasis, and whether the desktop-to-mobile transformation still feels intentional.

For every issue, apply a targeted Figma fix and re-screenshot. The final handoff must explicitly state that the compliance pass and visual review passed, or list any unresolved user decision.

## Image direction

Write image prompts from the corresponding section purpose. Produce refined editorial-quality 3D, abstract, or technical illustrations that support the message. Keep the image free of UI text, tiny labels, watermarks, and invented brand logos. Use the palette and lighting of the target page. Keep one clear visual subject and leave space around text.

For every generated image, specify:

- Subject and intended section
- Composition and crop ratio for its Figma frame
- Lighting and palette based on the supplied brief
- Explicit exclusion of readable text, logos, watermarks, dashboards, and irrelevant objects

## Final handoff

Report the Figma link, pages/frames created, reused components, generated image count, and any user decision still needed. Do not claim completion until both PC and mobile versions have been visually checked.
