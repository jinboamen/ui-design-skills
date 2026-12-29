# Layout Rules

This file is the source of truth for Landing Page visual rules unless the user provides newer written rules.

## Canvas And Grid

- Design canvas/page width: 1920.
- Main content width: 1320.
- Horizontal page padding: 300 left and 300 right.
- Do not use fractional sizes, positions, spacing, or line heights.
- All spacing values must be multiples of 4.
- Module-to-module gap: 0.
- Each module has 120 top padding and 120 bottom padding.
- Default first module/hero background: #FFFFFF.
- Module backgrounds may only be #FFFFFF or #F4F7FC.
- Adjacent modules must alternate backgrounds and cannot use the same background.

## Color

- Primary: #2864D7.
- Auxiliary:
  - rgba(40, 100, 215, 0.05)
  - #F6F6F6
  - #FFFFFF
- #F6F6F6 is allowed for dividers, borders, subtle table row surfaces, or local neutral fills. It is not allowed as a full module background.
- Text color is black only, at one of these opacities:
  - 100%
  - 85%
  - 65%
  - 45%
  - 10%

## Typography

- Font family: the chosen sans-serif family.
- Letter spacing: 0.
- Allowed font sizes only:
  - 12
  - 14
  - 16
  - 18
  - 20
  - 24
  - 32
  - 48
- Hero title: 48.
- Module title: 32.
- Use 24 for strong card titles, hero subtitles, or section lead text.
- Use 20 or 18 for card titles and table headers.
- Use 16 or 14 for body and supporting text.
- Use 12 for tags, captions, metadata, and small labels.
- Multi-line line-height is 1.5x, rounded to an integer:
  - 12 -> 18
  - 14 -> 21
  - 16 -> 24
  - 18 -> 27
  - 20 -> 30
  - 24 -> 36
  - 32 -> 48
  - 48 -> 72
- Single-line text uses default font line-height.
- Module titles and their subtitles/lead text should be center-aligned in the page by default.
- The gap between a module title and its subtitle/lead text is fixed at 16.
- Do not add small eyebrow tags, chips, or labels above module titles unless the user explicitly includes them in the brief.
- In the same module, cards arranged as peers in the same row should use the largest card in that row as the sizing reference so the row appears equalized.
- In tables or matrix-style comparison blocks, all cells in the same row should use the tallest cell in that row as the height reference.
- In tables or matrix-style comparison blocks, widths should also be normalized across peer cells when that group is meant to visually match; only role-based columns may intentionally differ.

## Radius And Padding

- Allowed radius values: 8, 16, 24.
- Buttons: 8.
- Small cards and compact controls: 8 or 16.
- Normal cards: 16.
- Large visual containers, large CTA panels, hero visuals: 24.
- Small card padding: 16.
- Large card padding: 24.
- Card inner text padding must be either 16 or 24.

## Components

- Base design system: Ant Design.
- Code implementation should map to Ant Design components when practical, but visual rules still win.
- Preferred mappings:
  - Primary CTA -> Ant Button primary.
  - Feature card -> Ant Card.
  - Comparison matrix -> Ant Table.
  - FAQ -> Ant Collapse.
  - Metrics -> Ant Statistic.
  - Labels such as "推荐" -> Ant Tag.
- Avoid decorative colors outside the approved palette.
- Text must live in auto-layout content groups, not isolated text frames.
- The design must use only user-provided copy. Do not generate replacement or helper copy on your own.
- FAQ item containers should use #F6F6F6 fill and no stroke by default.
- FAQ item containers should use 48px vertical gap between adjacent items.

## Self-Check

Before delivering, scan for:

- Any font size outside the allowed set.
- Any nonzero letter spacing.
- Any text color not matching black with an allowed opacity.
- Any section background outside #FFFFFF or #F4F7FC.
- Adjacent sections with the same background.
- Any spacing not divisible by 4.
- Any card padding outside 16 or 24.
- Any radius outside 8, 16, or 24.
- Fractional width, height, x, y, gap, padding, or line-height values.
- Any fixed-height text container that causes clipping.
- Any comparison table using equal-width columns when the content clearly needs role-based widths.
- Any long Chinese text that wraps into awkward vertical stacks.
- Any card row or table row whose height is constrained below its actual content height.
- Any module with an unsolicited top tag/eyebrow above the title.
- Any title/subtitle pair that is not centered by default or does not use a 16px gap.
- Any copy that was invented instead of taken from the user brief.
- Any peer-card row whose cards do not visually equalize to the largest card in that row.
- Any table row whose cells do not visually equalize to the tallest cell in that row.
- Any group of peer cells that should visually match in width but does not.
- Any FAQ card using a stroke or a background other than #F6F6F6.
- Any FAQ list whose adjacent items do not use 48px vertical spacing.
