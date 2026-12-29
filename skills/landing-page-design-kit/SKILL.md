---
name: landing-page-design-kit
description: "根据需求和原型在 Figma 或 Pencil 中制作营销网站、专题页和对比页。"
---

# Landing Page Web Design System

Use this skill whenever the user asks to create, revise, or evaluate Landing Page web design output. The skill is for design generation and design guidance, not implementation code unless the user explicitly asks for code.

## Priority

1. The user's latest written requirements override this skill and any existing Figma/Pencil design.
2. This skill's hard rules override visual details found in older drafts.
3. Current source designs, prototypes, or docs provide content structure and context.
4. Ant Design conventions guide components where they do not conflict with Landing Page rules.

## Default Workflow

1. Identify the target: default to Figma; use Pencil only when the user asks for Pencil.
2. Inspect the input:
   - For Figma links, use Figma MCP metadata and design context, not screenshots alone.
   - For images or screenshots, extract structure, content, and intent before designing.
   - For documents, identify business goal, search intent, required sections, CTAs, and content hierarchy.
3. Before generating any canvas/design, summarize the intended page structure, key sections, and any assumptions. Ask the user to confirm unless they explicitly said to proceed without confirmation.
4. Load `references/page-patterns.md` as a set of design experience notes, not a fixed module library. Adapt structure to the current brief instead of forcing a preset page template.
5. After confirmation, generate the design in the chosen target using the rules below.
6. Validate the result against the checklist in `references/layout-rules.md` and the visual stability checks in `references/page-patterns.md`.

## Hard Visual Rules

Load `references/layout-rules.md` before creating or revising a design. Core rules:

- Base system: Ant Design.
- Canvas width: 1920.
- Content width: 1320.
- Module horizontal padding: 300 on each side.
- All spacing, sizes, widths, heights, and coordinates must be integers.
- All spacing must be multiples of 4.
- Letter spacing must be 0.
- Font: use the current design system’s sans-serif font or an installed sans-serif covering the supplied text.
- Allowed font sizes: 12, 14, 16, 18, 20, 24, 32, 48.
- Hero title: 48.
- Module titles: 32.
- Multi-line text line-height: 1.5x rounded to an integer.
- Single-line text uses default font line-height.
- Text color may only be black at 100%, 85%, 65%, 45%, or 10% opacity.
- Primary color: #2864D7.
- Auxiliary colors: rgba(40, 100, 215, 0.05), #F6F6F6, #FFFFFF.
- Module backgrounds: only #FFFFFF and #F4F7FC.
- Adjacent modules must not share the same background color.
- Default hero background: #FFFFFF.
- Module vertical padding: 120 top and 120 bottom.
- Gap between modules: 0.
- Allowed radii: 8, 16, 24.
- Buttons: radius 8.
- Normal cards: radius 16.
- Large visual containers: radius 24.
- Small card padding: 16.
- Large card padding: 24.
- Do not wrap text in standalone frames; place text inside auto-layout structures.
- Do not place decorative or categorical tags above modules unless the user explicitly asks for them.
- Use only the copy provided by the user. Do not invent replacement headings, summaries, CTA text, labels, or helper copy.
- Module title and module subtitle/lead text should be center-aligned within the page unless the user explicitly asks otherwise.
- The vertical gap between a module title and its subtitle/lead text must be 16.
- In the same module, peer cards in the same row should be normalized to the tallest / widest required card so the row reads as a unified grid.
- Table cells in the same row should also be normalized to the tallest / widest required cell within that row, unless the layout intentionally uses a different role-based width system.
- FAQ item containers must use #F6F6F6 background and no stroke unless the user explicitly asks otherwise.
- FAQ item cards must use 48px vertical gap between adjacent items.

## Landing Page Design Experience

Load `references/page-patterns.md` when deciding page structure and module treatment. Use it to infer:

- how Landing Page pages balance density and readability
- how comparison-heavy content should be simplified
- how cards, tables, CTA blocks, FAQs, and lead paragraphs are visually weighted
- how to keep a B2B service page polished without looking like a rigid component template
- how to choose structure from the brief instead of forcing a predefined page type

## Copy Style

Load `references/content-style.md` before writing or rewriting user-facing copy.

Use the supplied terms, supported claims and exact action labels. Keep calls to action short.

Do not write UI self-description such as "this section shows" or "the page includes".

## Figma Target

When working in Figma

- Default to Figma unless the user specifies Pencil.
- Use Figma MCP/Plugin workflows appropriate to the environment.
- Create a 1920-wide frame for each page.
- Use auto layout for sections, cards, text groups, and repeated rows.
- Use Ant Design-inspired components where practical: Button, Card, Table, Collapse/FAQ, Tabs, Tag, Statistic, Alert, and Steps.
- Map Ant components visually to Landing Page tokens rather than using Ant defaults when they conflict.
- Use the agreed structure when creating nodes.
- Prefer content-safe auto layout: text should expand vertically before it clips, and containers should stretch to fit realistic Chinese copy.
- For tables and dense comparison blocks, size columns by content role and expected copy length instead of equal-width splitting.
- After creation, inspect the design visually and fix clipping, awkward wrapping, broken alignment, and collapsed auto-layout before considering the page done.
- Remove any auto-generated section eyebrow/tag unless it came from the user brief.
- Equalize peer-card rows after content is placed so uneven copy length does not leave mismatched card heights or widths.
- Equalize table rows after content is placed so cells in the same row share a unified height baseline, and unify peer-cell widths when the design calls for matched columns.

## Pencil Target

When outputting to Pencil:

- Use the Pencil MCP tools to create a 1920-wide page frame.
- Prefer reusable auto-layout frames for sections, cards, tables, FAQ rows, and CTA blocks.
- Apply the same tokens and page patterns as Figma.
- After generating, take a screenshot of the resulting node and inspect it for spacing, clipping, text fit, and alternating module backgrounds.

## Validation Checklist

Before finalizing, verify:

- Page width is 1920 and main content width is 1320.
- Sections alternate #FFFFFF and #F4F7FC, starting with white by default.
- No non-allowed font sizes, radii, text opacities, or module backgrounds are used.
- All spacing and dimensions are integers and multiples of 4 where applicable.
- Text line-height follows single-line vs multi-line rules.
- Cards use only 16 or 24 padding as appropriate.
- Buttons use #2864D7 and radius 8 unless a confirmed exception exists.
- The visual hierarchy supports the supplied message and primary action.
- No text is clipped, vertically stacked by accident, or hidden by fixed-height containers.
- Auto-layout remains stable with the actual Chinese copy length used in the design.
- Tables, cards, FAQs, and CTA groups still read cleanly at full-page zoom without manual guessing.
- No copy appears that was not provided by the user.
- No module begins with an unsolicited top tag/eyebrow.
- Module title and subtitle are center-aligned and separated by exactly 16px unless the brief explicitly says otherwise.
- In each row of peer cards, card dimensions are normalized to the largest card in that row.
- In each table row, cell dimensions are normalized to the largest cell in that row unless a role-based width rule explicitly overrides width.
- FAQ item cards use #F6F6F6 fill and no stroke.
- FAQ item cards are separated by 48px vertical spacing.
