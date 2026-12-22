interface HashedRow {
  hash: string;
}

export interface ScrollAnchorArgs {
  previousRows: readonly HashedRow[];
  /** Where each row is now, by commit hash. */
  rowIndexByHash: ReadonlyMap<string, number>;
  scrollTop: number;
  rowHeight: number;
}

/**
 * The scrollTop that keeps the row at the top of the viewport where it is after
 * the list changed, or null when nothing needs to move.
 *
 * At the very top there is nothing to hold on to: a new commit should appear
 * there. When the top row itself is gone, the next surviving row is used.
 */
export function anchoredScrollTop({ previousRows, rowIndexByHash, scrollTop, rowHeight }: ScrollAnchorArgs): number | null {
  if (scrollTop < rowHeight) return null;
  const topIndex = Math.floor(scrollTop / rowHeight);
  const topRow = previousRows[topIndex];
  // The common case, a page appended at the end, stops here.
  if (!topRow || rowIndexByHash.get(topRow.hash) === topIndex) return null;

  for (let previousIndex = topIndex; previousIndex < previousRows.length; previousIndex++) {
    const index = rowIndexByHash.get(previousRows[previousIndex].hash);
    if (index !== undefined) return Math.max(0, scrollTop + (index - previousIndex) * rowHeight);
  }
  return null;
}
