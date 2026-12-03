---
name: Mobile Vista
description: A warm, precise collection for browsing and comparing sample devices.
colors:
  paper: "#f7f7f2"
  ink: "#222c28"
  muted: "#626c66"
  line: "#dddfd5"
  accent: "#b64925"
  sage: "#e8ebdf"
  photo: "#eeeee7"
  white: "#fff"
  primary-hover: "#41513c"
  selected-compare: "#dfe6d4"
  saved-fill: "#fff2e8"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(32px, 3.3vw, 51px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-1.7px"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "27px"
    fontWeight: 600
    letterSpacing: "-0.7px"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    letterSpacing: "-0.35px"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "14px"
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "11px"
rounded:
  badge: "3px"
  compare: "4px"
  action: "5px"
  search: "6px"
  image: "9px"
  floating-bar: "10px"
  dialog: "13px"
  hero: "14px"
spacing:
  compact: "10px"
  mobile-gutter: "20px"
  grid-gap: "22px"
  filter-gap: "34px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.action}"
    padding: "13px 18px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: "12px 15px"
  search:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.search}"
    padding: "11px 13px"
  compare-selected:
    backgroundColor: "{colors.selected-compare}"
    textColor: "{colors.ink}"
    rounded: "{rounded.compare}"
    padding: "6px 8px"
---

# Design System: Mobile Vista

## Overview

**Creative North Star: "A warm, precise product collection"**

Off-white paper, green-black ink and a sage photographic hero frame a dense sample-device collection. Clay adds emphasis to small marks, focus and saved states. This documents the implemented public catalog in `Frontend/src/vista/Vista.jsx` and `vista.css`; existing Ant Design authenticated management screens sit outside this design system. It is a code-led record, not a seed or final review verdict.

**Key Characteristics:**
- Warm paper with restrained sage surfaces.
- Precise, compact catalog controls.
- Bounded comparison with explicit sample-data context.

## Colors

### Primary
- **Clay:** focus rings, saved hearts, title hover and brand punctuation.
- **Green-black ink:** main text and filled primary actions; primary hover shifts toward forest.

### Secondary
- **Sage:** broad hero background and related quiet selected surfaces.

### Neutral
- **Paper / white:** page and input/floating surfaces.
- **Muted green-gray / quiet line:** supporting copy, borders and separators.
- **Photo neutral:** background behind device imagery.

## Typography

Manrope supplies the wordmark, hero, catalog headings, device titles and dialog headings. DM Sans supports body copy, controls and specifications. Both load through Google Fonts with sans-serif fallbacks; network availability can change the rendered metrics.

The frontmatter records base roles. Hero display is (36px) up to (1100px), (34px) up to (650px), and (53px) from (1600px). Device titles reduce from (17px) to (14px) on mobile. Catalog metadata commonly uses (9–12px); supporting paragraphs use explicit line-height (1.7–1.8). Prices use tabular numerals. The native dialog heading uses (31px/1.2), reducing to (27px) on mobile.

## Layout

Header, main and footer share a centered maximum width (1600px). Desktop header height is (98px), horizontal gutters are (5.5%), and main starts with (40px) top padding. The hero uses (1.1fr / 1fr) columns with minimum height (405px). Catalog filters occupy (185px), followed by a flexible result area across a (34px) gap; product cards use three columns with (22px) gaps. A desktop list alternative uses one column and (160px) image widths.

Up to (1100px), gutters become (4%), filter width becomes (150px), results use two columns, and view-toggle controls and comparison selection chips hide. Up to (650px), header height is (76px), page gutters become (20px), the hero stacks, and its image has minimum height (255px). Filters are hidden until toggled, then appear between the toolbar and result count. The mobile catalog retains two columns with gaps (23px 14px); photos use aspect ratio (0.95). Management/source and avatar links hide in the mobile header. The comparison bar spans the viewport minus (24px) and sits (12px) above the bottom. Details stack vertically and comparison tables scroll horizontally with minimum table width (520px). From (1600px), hero minimum height is (440px) with (55px) copy padding.

## Elevation & Depth

The catalog is flat: photos and bottom dividers define cards. Only task overlays use shadows: comparison bar (`0 8px 40px #26312225`) and native dialog (`0 25px 80px #0003`). The dialog backdrop uses (`#152017aa`); a dark image-caption gradient supports white hero text.

## Shapes

Soft rectangles follow the observed radii in the frontmatter, with circular saved controls and small radio markers. Device images use clipped crops; no enclosing raised product-card shell is used. The hero is the broadest rounded surface.

## Components

- **Buttons:** ink primary actions, outlined secondary/export actions, clay focus. Disabled actions reduce opacity (0.45) and use a not-allowed cursor. Primary hover transitions background over (0.15s).
- **Navigation and filters:** active navigation has an ink underline and weight 600; brand filters use circular indicators, system filters use a light selected fill. Saved mode, search, brand, system and sorting combine.
- **Search and sorting:** labeled search with clear action, native sort select, grid/list controls at desktop. Search matches brand, model and color. Reset clears search, brand, system and saved-only mode.
- **Device cards:** sample image, save heart, brand/system metadata, model title, key specifications, USD sample price and pressed-state comparison control. Image hover scales (1.04) over (0.3s ease-out). Missing or failed images become a visible “Image unavailable” panel.
- **Comparison:** at most three devices; the fixed action opens only after at least two selections. Chips can remove devices; clear empties the selection. A fourth selection produces a notice. Comparison is session state, not a persisted shortlist.
- **Detail and comparison dialog:** native modal with labeled title, close control, Escape/cancel and backdrop dismissal; focus is restored to its opener. Specifications retain sample labels and supplied values. CSV exports the current filtered catalog.
- **Persistence and feedback:** saved model numbers persist under `vista-saved`; storage failure keeps session state with a notice. Toasts use `role="status"` and clear after (4000ms). No configured API uses bundled sample data; a configured API reports loading/error states, supports retry, and offers explicit sample fallback rather than silently replacing a failed connection.
- **Accessibility:** skip link, explicit input/icon labels, pressed/expanded states, native dialog semantics and scoped table headers. Focus outline is clay (2px, offset 4px; dialog offset 3px). Reduced-motion preference removes transitions and smooth scrolling. This is a source record, not an accessibility certification.

## Do's and Don'ts

### Do:
- **Do** preserve paper, sage and ink hierarchy with flat image-led catalog cards.
- **Do** keep sample pricing, original image context and missing-data states visible.
- **Do** preserve keyboard focus, modal focus return and the three-device comparison limit.

### Don't:
- **Don't** present sample records as current retail inventory or imply checkout.
- **Don't** apply this public-catalog system to legacy management screens without an explicit redesign.
- **Don't** imply source images verify current product appearance; consult `docs/asset-provenance.json`.
