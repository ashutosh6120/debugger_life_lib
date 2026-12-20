import { Injectable } from '@angular/core';

import { DL_ICONS } from './icons';

/**
 * Keeps the list of all icons: name → SVG path.
 *
 * `providedIn: 'root'` = ONE shared instance for the whole app (a singleton),
 * so an icon registered anywhere can be used everywhere.
 *
 * Apps can add their own icons (same idea as Angular Material's MatIconRegistry):
 *
 * ```ts
 * // e.g. in app.config.ts or a component constructor
 * inject(DlIconRegistry).register('rocket', 'M12 2l4 8H8z M10 14h4v6h-4z');
 * ```
 * then: `<dl-icon name="rocket" />`
 */
@Injectable({ providedIn: 'root' })
export class DlIconRegistry {
  // Map = a key/value list. Starts with the built-in icons.
  private readonly icons = new Map<string, string>(Object.entries(DL_ICONS));

  /** Adds (or replaces) an icon. `path` = the `d` value of an SVG <path> on a 24x24 grid. */
  register(name: string, path: string): void {
    this.icons.set(name, path);
  }

  /** Returns the SVG path of an icon, or `undefined` if no icon has that name. */
  get(name: string): string | undefined {
    return this.icons.get(name);
  }

  /** Names of all registered icons (used by the Storybook gallery). */
  names(): string[] {
    return [...this.icons.keys()];
  }
}
