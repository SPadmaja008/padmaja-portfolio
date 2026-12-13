export const HOMEPAGE_MAX = 2;

export const HOMEPAGE_LIMIT_MESSAGE = `Limit reached: only ${HOMEPAGE_MAX} items can be shown on the homepage for this category. Deselect one first.`;

// Homepage boxes show selected items first, then the rest by sort order.
export function homepageFirst<T extends { show_on_homepage: boolean; sort_order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) =>
    a.show_on_homepage === b.show_on_homepage
      ? a.sort_order - b.sort_order
      : a.show_on_homepage ? -1 : 1
  );
}

// A free homepage slot exists when fewer than the max are selected,
// ignoring the item currently being edited (its own flag doesn't block itself).
export function homepageSlotAvailable<T extends { id: string; show_on_homepage: boolean }>(
  items: T[],
  editingId: string | null
): boolean {
  return items.filter(i => i.show_on_homepage && i.id !== editingId).length < HOMEPAGE_MAX;
}
