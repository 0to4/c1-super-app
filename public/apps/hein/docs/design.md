# Hein — Visual Design

## Direction

- Dark theme with flat cards and yellow-green accents.
- Keep the calculator focused, readable, and calm.
- This document specifies the visual direction; it does not change the implementation.

## Palette

| Token | Value | Use |
|---|---|---|
| Page | `#111510` | Main background |
| Surface | `#1B2118` | Flat calculator and result cards |
| Input | `#141A12` | Input backgrounds |
| Border | `#46513D` | Input outlines and subtle dividers |
| Text | `#F1F5EA` | Headings and primary text |
| Muted | `#B0BBA5` | Supporting text and placeholders |
| Accent | `#D1F267` | Primary button, focus ring, calculated result |
| Accent hover | `#DEFA8A` | Primary button hover |
| On accent | `#18200D` | Text on yellow-green backgrounds |
| Error | `#FFAAA0` | Validation messages and invalid input borders |

## Surfaces and Layout

- Flat cards: solid fills, no shadows, gradients, blur, or raised effects.
- Use a subtle 1px border only where separation is needed.
- Card radius: 12px. Inputs and buttons: 8px.
- Desktop: introduction beside the form, with the result below the form.
- Mobile: one column, with introduction, inputs, button, and result in reading order.
- Use a 4px spacing scale: 8px within small groups, 16px between related elements, 24px between fields, and 32–48px between sections.

## Typography

- Use a Myanmar-capable font stack: `"Noto Sans Myanmar", "Myanmar Text", "Pyidaungsu", system-ui, sans-serif`.
- Body and inputs: 16px minimum; supporting text: 14px.
- Heading: 28–36px, bold. Calculated result: 30px, bold.
- Myanmar text line height: 1.9 for readable stacked characters.
- Use tabular numerals for money inputs and month counts.

## Interaction and States

- Primary action: yellow-green fill with dark text; brighten on hover.
- Keyboard focus: visible 3px accent outline with a 3px offset.
- Errors: error-colored border and field-specific text; never rely on color alone.
- Initial result: “မတွက်ရသေးပါ” in muted text.
- Valid result: month count in yellow-green.
- Edited input: remove the old result and show the recalculation message.
- Invalid input: show validation messages without retaining a calculated result.
- Keep the existing local calculation and `hein.inputs` persistence behavior; no loading state is needed.
- Use no decorative animation.