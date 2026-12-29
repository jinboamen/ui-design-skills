# Responsive design reference

## Semantic variables

Inspect the target file first. Map variables by purpose and type, never by a stored ID. For a new file, possible defaults are accent #485AC8, hover #3749AF, surface #F5F7FB, foreground #19202B, success #18835E, warning #B55212 and error #CD364C. Test contrast against each intended surface.
Use spacing steps of 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 and 120. Bind opacity separately. Corners of controls, cards and large panels default to 8, 12 and 16 respectively.

## Component roles

Look for navigation, footer, section title, form field, selection, tab, button, icon and dismiss controls. Use matching variants for desktop/mobile, default, hover, active, disabled and validation states where applicable. Check long labels. Size tabs to fit their text with 16 px on both sides. Keep focus, selection and error feedback distinct.

## Layout and responsive rules

- PC artboard: 1440px wide. Standard content max width: 1200px. Standard horizontal page padding: 120px.
- Mobile artboard: 375px wide. Standard content width: 343px. Standard horizontal page padding: 16px.
- PC header: 76px. Mobile header: 44px, Logo and menu entry only.
- Use 96px as the common major-section vertical padding where a suitable spacing variable is available. Use 64px between a section heading group and its primary content. Use 24px between stacked cards.
- Convert PC two- and three-column card sets to a single mobile column. Retain content order. Change horizontal layouts to vertical layouts where content would become cramped.
- PC footer is multi-column; mobile footer is a vertical information flow.
- Use shallow white or tinted cards on light surfaces, and accent CTA bands for primary conversion moments.

## Type scale: normalized future rule

Use Inter or the selected fallback; line height must be Auto. Use only even sizes, minimum 10px.

| Semantic role | PC | Mobile | Weight | Typical use |
|---|---:|---:|---|---|
| Hero H1 | 54 | 32 | Bold 700 | primary page value proposition |
| Section H2 | 40 | 32 | Bold 700 | major section or page title |
| Subsection H3 | 28 | 24 | Semi Bold 600 / Bold 700 | second-level content block |
| Card title | 20 | 20 | Semi Bold 600 | product and use-case cards |
| Interactive text | 16 | 14 | Semi Bold 600 | navigation, FAQ question, primary button |
| Body | 16 | 14 | Regular 400 | descriptions and explanatory copy |
| Compact content | 14 | 12 | Regular 400 / Medium 500 | tags, tables, secondary buttons |
| Auxiliary | 12 | 10 | Regular 400 | copyright and dense secondary details; use 10 only when necessary on mobile |

Use Extra Bold 800 only for high-salience numerical prices or metrics; retain an allowed even font size.
