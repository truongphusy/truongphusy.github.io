# Sy Truong | Visual style v1.0

Use the Chapman BIOL 204L files in references/ as the approved design. Preserve their original code and work on copies. Apply this design to personal sites, teaching materials, and interactive diagrams unless Sy requests another style. If a visual change is necessary, ask first.

## What to reuse

* Use references/index.html for illustrated menus, lab1.html for navigation and step diagrams, lab2.html for nested sections and graph-in-excel.html for charts.
* Use sy-art.js for the actual SVG strokes, alphabet, icons and title functions. Use sy.css for the original grid. Draw new subjects with the existing primitives. Never replace the lettering with a handwriting font or the artwork with stock icons.
* White background, #111 ink, rounded caps and joins, light diagonal hatching, no gradients, colored accents, shadows or card borders. Draw in a 300 by 185 coordinate area. Main stroke 2.7, hatch 1.1, letters 1.88 at their native scale. Preserve the slight rotations and baseline variations in txt().
* Keep labels short and uppercase. Keep scientific symbols and units case sensitive. Check every glyph against SyArt.alphabet. Add missing characters as SVG paths if needed. Give every link and button an accessible text name.
* Arrange three illustrations per row, stacking on phones. Make the whole illustration clickable, use same-tab links, keep keyboard focus visible and keep hover free of outlines. No motion or transitions. For breakouts use fixed Back and Fullscreen controls. Back returns one level and restores scroll position.
* Keep the main screen uncluttered. For labs, show quantities and brief visual cues. Refer students to tables by purpose and appendices by letter. Avoid page and table numbers.
* Test links and layout at desktop and phone widths, inspect the rendered artwork and compare it to the approved references. Preserve unrelated content and functionality.
