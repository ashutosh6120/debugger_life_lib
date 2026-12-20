// =============================================================================
// BUILT-IN ICONS of @debugger-life/ui
// -----------------------------------------------------------------------------
// Each icon is just the `d` value of an SVG <path> (the drawing instructions),
// on a 24x24 grid. They are drawn with lines (stroke), not filled.
//
// Quick SVG path cheat-sheet (enough to read these):
//   M x y    = Move the pen to (x, y) without drawing
//   L x y    = draw a Line to (x, y)          (lowercase l = relative to current point)
//   h / v    = draw a horizontal / vertical line
//   a ...    = draw an arc (part of a circle)
//   z        = close the shape
//
// A circle of radius 9 in the middle of the 24x24 box, used by several icons:
//   M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z
// =============================================================================

const CIRCLE = 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z';

export const DL_ICONS = {
  refresh: 'M20 12a8 8 0 1 1-2.34-5.66 M20 4v5h-5',
  close: 'M6 6l12 12 M18 6L6 18',
  check: 'M5 12.5l4.5 4.5L19 7',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-right': 'M9 6l6 6-6 6',
  search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M20 20l-4-4',
  edit: 'M4 20h4L19 9l-4-4L4 16v4z',
  trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13',
  info: `${CIRCLE} M12 11v5 M12 8h.01`,
  warning: `${CIRCLE} M12 7v6 M12 16h.01`,
  success: `${CIRCLE} M8.5 12.5l2.5 2.5 4.5-5`,
} as const;

/** Names of the built-in icons (gives autocomplete in the editor). */
export type DlBuiltInIconName = keyof typeof DL_ICONS;
