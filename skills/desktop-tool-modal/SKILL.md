---
name: desktop-tool-modal
description: "设计深色桌面工具弹窗，在 Figma 中组织标题、配置项、操作区及不同控件状态。"
---

# PC Tool Modal Design

Use this skill for all `PC 工具类弹窗` design work.

This skill is for Figma output, especially when creating or iterating:

- PC 游戏工具弹窗
- PC 影音工具弹窗
- 启动器/助手/工具箱弹窗
- 桌面端功能配置弹窗
- 左侧配置 + 右侧操作区的工具面板

If the user asks for a different visual system, follow the user. Otherwise this skill is the default for desktop utility dialogs.

## Core Rules

- The popup must be placed on a canvas sized `1920 x 1080`.
- The canvas background color must be `#959595`.
- The popup must be horizontally and vertically centered on that canvas unless the user explicitly asks for a different presentation layout.
- Modal width is always `718`.
- Modal height is adaptive, with a minimum height of `400`.
- The popup shell background color is `#202634`.
- The popup shell corner radius is `16`.
- The top background image is fixed, not optional, unless the user explicitly asks for a different top structure.
- The top background image area is fixed at `718 x 298`.
- Use the bundled background asset `assets/hero/header.svg` as the default top image for this visual system unless the user provides another specific image.
- Scale the header to cover the top area. Do not invent a different scaling or cropping rule per popup.
- A gradient overlay rectangle must be placed above the background image with the same `718 x 298` size and top-left origin.
- The top overlay uses this radial gradient reference: `radial-gradient(112% 110% at 96% -20%, rgba(32, 38, 52, 0.38) 0%, #202634 100%)`.
- The top overlay border radius must be `16 16 0 0`.
- Modal inner padding is always `36` on top, right, bottom, and left unless the user explicitly overrides it.
- When content height exceeds `600`, keep the outer modal structure stable and enable an internal scroll area for the main content region.
- Use `Noto Sans SC` by default.
- Font sizes are restricted to `12 / 14 / 16 / 18 / 20 / 24`.
- All spacing, padding, gaps, offsets, radii, and component dimensions should use multiples of `4` unless an existing component token already defines the size.
- Text must use `Auto layout` containers. Do not place editable copy in fixed-height text frames.
- Text height should usually be adaptive. Use the font's default line height unless there is a clear reason not to.
- In the target design file, the popup should be built by reusing the designated Figma components whenever they are available, instead of redrawing equivalent structures from scratch.
- When generating UI in Figma, always search the current Figma file's component library first.
- Prefer calling and reusing existing Figma components before generating any new UI structure.
- Only generate new UI when no suitable component exists in the current Figma file's component library.

## Fonts

Use Noto Sans SC if installed or an available sans-serif with complete glyph coverage. Check weights in the design tool. No fonts are bundled.

## Color System

- Primary color: `#16B982`
- Primary hover color: `#35CE96`
- Error color: `#EF525D`

### Text opacity systems

Use different text systems by background type:

- On dark modal surfaces, default to white text opacity steps: `100% / 80% / 60% / 30% / 10%`
- On light surfaces, use black text opacity steps: `100% / 80% / 60% / 30% / 5%`

General priority guidance:

- Highest emphasis: `100%`
- Important secondary content: `80%`
- Regular supporting content: `60%`
- Weak hint text or separators: `30%`
- Very soft disabled/background hint: `10%` for white system, `5%` for black system

## Popup Structure Template

Unless the user asks for a different layout, build tool popups in this order:

1. Top area
2. Main content area
3. Footer/source area

### 1. Top area

Default structure:

- Game or product label
- Tool title
- Optional VIP switch/tag
- Optional subtitle/description
- Top-right utility controls with at least a close icon

Top area should feel compact and information-dense, not marketing-like.
Do not treat the top area as an open composition area. It should follow the title layout below.
The title region is fixed to a left-aligned information block.
The left-aligned title block should keep this reading order:

1. Game or product label
2. Tool title
3. Optional VIP tag or switch
4. Optional subtitle/description

The title block should sit on top of the fixed background image and gradient overlay, using the popup's standard `36` edge inset.
The top-right utility controls remain right-aligned within the same top region.
The only guaranteed required control is `close`. Other controls such as help and minimize are optional and should be added only when needed by the scenario.
Do not center the title group and do not spread the title elements into a poster-like composition.

### Top Hero Rules

- The top hero area is a fixed visual module, not a flexible banner.
- The popup shell itself uses background `#202634`.
- The popup shell uses overall corner radius `16`.
- Base image: `assets/hero/header.svg`
- Image size: `718 x 298`
- Image position: `x=0, y=0`
- Overlay size: `718 x 298`
- Overlay position: `x=0, y=0`
- Overlay gradient: `radial-gradient(112% 110% at 96% -20%, rgba(32, 38, 52, 0.38) 0%, #202634 100%)`
- Overlay corner radius: `16 16 0 0`
- The visible title content sits above the overlay and stays left-aligned.
- The background image is a visual layer only. It must not push down or otherwise affect the layout flow of the title bar and content area.
- The title bar and the main content area should be laid out as normal popup content on top of the visual background, not below a reserved image block.
- The vertical spacing between the title bar and the main content area is fixed at `24`.
- Do not reserve a large empty image-only block between the title bar and the content area unless the user explicitly asks for a hero-gap layout.

### 2. Main content area

Default structure:

- Left side: configuration items, selectors, text inputs, state rows
- Right side: primary action zone, compact controls, button group, slider, mini-form, switch, or image preview

Use the existing pattern when possible:

- Left rows are the content backbone
- Right side is for the action or result of that row
- If a preview/image area is used, its height is customizable. Do not force it into a single fixed-height preview module.

### 3. Footer/source area

Use a light, low-priority source or attribution line at the bottom.

Typical content:

- Third-party source
- Provider attribution
- Optional help tooltip entry

Footer component rule:

- If the current Figma spec provides a dedicated bottom explanation/source component, prefer reusing that component.
- This footer explanation component is bottom-aligned with the popup shell itself.
- It is a special layout exception and is not constrained by the standard `36` bottom inner padding.
- In other words, the main content area follows the `36` padding shell, but the footer explanation bar can sit flush with the popup bottom edge.
- Do not push this footer explanation component upward just to preserve the standard bottom padding.

## Component Rules

Component rules are strong defaults. Reuse the existing component variants in Figma whenever available.

### Buttons

Allowed sizes:

- Large: height `40`, min width `88`
- Medium: height `32`, min width `72`
- Small: height `22`, min width `56`

Allowed button types:

- Primary
- Secondary
- Primary outline
- Primary light

Rules:

- Button height is fixed by size token
- Width is content-driven, but never smaller than the min width
- Keep button labels centered
- Disabled states must visibly reduce contrast
- Hover states must use the defined hover treatment, not ad hoc color changes

### Inputs

Large input:

- Height `40`
- Min/default width `280`
- Width can expand with content or layout need

Small input:

- Height `32`
- Min/default width `65`
- Width can expand with content or layout need

Input states:

- Normal
- Hover
- Active
- Error
- Disabled

Rules:

- Do not hardcode text into fixed-height wrappers
- If helper or error text exists, keep the input and the helper text in one vertical auto-layout group
- Error messaging uses `#EF525D`

### Tabs

Use compact desktop tabs.

Rules:

- Active state must be obvious
- Keep labels concise
- Use the selected accent for the active underline and keep label positions stable on hover.

### Selection Controls

Applies to:

- Checkbox
- Radio
- Multi-select chips
- Switch
- VIP switch

Rules:

- Use the existing green accent for active states
- Disabled states must reduce contrast, not just remove fills
- Keep hit areas visually compact but usable

### Progress / Slider / Drawer

Keep the controls compact.

- Slim
- Functional
- Minimal ornament
- Clear active contrast

Do not style these like consumer marketing widgets.

## List Row Pattern

When building tool rows, prefer these left-side item types:

- Single line with icon
- Single line without icon
- Double line without icon
- Double line with icon

And these right-side content types:

- Button
- Button plus slider
- Icon action
- Small input
- Switch
- Shortcut plus switch

This row grammar should stay consistent across tools so different popups feel like one family.

## Layout Behavior

- Presentation canvas size is `1920 x 1080`
- Presentation canvas background is `#959595`
- The popup is centered on the presentation canvas by default
- Modal outer width stays fixed at `718`
- Outer shell should not stretch wider for convenience
- Structural inner padding is `36` on all four sides
- Vertical spacing between the title bar and the content area is `24`
- Main body can grow vertically until `600`
- After that, switch the content region to internal scrolling
- Preserve header and footer readability when scrolling is enabled
- Internal spacing between rows, helper text, and controls must still follow the `4px` grid inside the `36` padding shell
- Footer explanation/source components are a deliberate exception to the `36` bottom padding rule and may align directly to the popup bottom edge

## Figma Construction Rules

When writing to Figma:

- Search the current Figma file for suitable components first
- Prefer calling existing Figma library components before creating new UI
- Only create new structures after confirming there is no suitable reusable component in the current file
- Prefer `Auto layout` for the popup shell and for nearly all internal UI structures
- Use plain `Frame` only when there is a clear structural reason and `Auto layout` would be inappropriate
- In normal popup generation, default to `Auto layout` first and treat non-auto-layout `Frame` as the exception
- Use auto layout for text-bearing structures by default
- Use `Hug contents` for text groups, labels, helper text, and content-driven controls
- Use fixed width only where the system explicitly requires it, such as modal shell width, table-like alignment, or anchored action areas
- Avoid fixed text heights
- Prefer reusable components or instances over one-off redraws
- Reuse the title bar, utility controls, overlay and list row if available. Otherwise build editable equivalents.
- The right-side image/preview area may use a custom height as needed by the popup content.

## Validation Order

After generating a popup in Figma, validate it in this order:

1. First, check the finished Figma nodes and component usage against this skill rule-by-rule
2. Then, use a screenshot for final visual confirmation

### Structural validation first

Before relying on screenshots, inspect the actual Figma node structure and properties to confirm:

- The popup is on a `1920 x 1080` canvas
- The canvas background is `#959595`
- The popup is centered on that canvas
- The popup shell background is `#202634`
- The popup shell corner radius is `16`
- The background image, overlay, title block, and row structures follow the required component reuse rules
- Existing Figma components were reused before generating new UI
- `Auto layout` was used by default
- Plain `Frame` was only used where structurally necessary
- Spacing, sizing, and component usage follow this skill's hard rules

### Screenshot second

After the structural check passes, use a screenshot to confirm:

- Visual alignment
- Cropping and clipping
- Spacing rhythm
- Obvious rendering issues
- Final overall appearance

Do not use screenshot-only checking as the primary validation method when the rule can be verified directly from Figma nodes and component usage.

## Design Tone

The visual tone should feel:

- Desktop-native
- Utility-first
- Compact
- Professional
- Slightly game/tool flavored when appropriate

Avoid:

- Large marketing hero sections
- Airy SaaS landing-page spacing
- Overly rounded toy-like controls
- Bright multicolor decoration
- Mobile-app style layouts

## Default Workflow

When using this skill:

1. Inspect the target file and any supplied examples. Use the bundled defaults for a blank file.
2. Reuse existing component variants where possible.
3. Build the popup with the standard structure: top, main content, footer.
4. Apply strict size tokens, 4px spacing, and allowed typography only.
5. Ensure text containers are editable with auto layout and adaptive height.
6. If content is long, prefer internal scroll after `600` height instead of growing the modal indefinitely.
7. Before finishing, self-check against the rules below.

## Final Self-Check

- Width is exactly `718`
- Height is adaptive and at least `400`
- Internal scroll is used when content exceeds `600`
- Font is `Noto Sans SC or the selected fallback`
- Font sizes only use `12 / 14 / 16 / 18 / 20 / 24`
- Primary green and hover green are correct
- Error color is `#EF525D`
- Text opacity system matches dark or light background correctly
- Spacing uses multiples of `4`
- Text is in auto-layout structures, not fixed-height text frames
- Buttons and inputs use fixed height + minimum width + content-driven width
- Structure follows the popup template unless user requested otherwise
