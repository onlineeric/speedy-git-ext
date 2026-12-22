import { describe, expect, it } from 'vitest';
import { anchoredScrollTop } from '../scrollAnchor';

const rowHeight = 28;
const rows = (...hashes: string[]) => hashes.map((hash) => ({ hash }));
const rowIndex = (...hashes: string[]) => new Map(hashes.map((hash, index) => [hash, index]));
const previousRows = rows('a', 'b', 'c', 'd', 'e');

describe('anchoredScrollTop', () => {
  it('moves by the rows inserted above, keeping the partial-row offset', () => {
    expect(anchoredScrollTop({ previousRows, rowIndexByHash: rowIndex('x', 'y', ...'abcde'), scrollTop: 2 * rowHeight + 5, rowHeight }))
      .toBe(4 * rowHeight + 5);
  });

  it('moves back when rows above are removed', () => {
    expect(anchoredScrollTop({ previousRows, rowIndexByHash: rowIndex('b', 'c', 'd', 'e'), scrollTop: 3 * rowHeight, rowHeight }))
      .toBe(2 * rowHeight);
  });

  it('stays at the top, where a new commit should appear', () => {
    expect(anchoredScrollTop({ previousRows, rowIndexByHash: rowIndex('x', ...'abcde'), scrollTop: 0, rowHeight })).toBeNull();
  });

  it('does nothing when rows are only appended', () => {
    expect(anchoredScrollTop({ previousRows, rowIndexByHash: rowIndex(...'abcdef'), scrollTop: 2 * rowHeight, rowHeight })).toBeNull();
  });

  it('holds on to the next surviving row when the top one is gone', () => {
    expect(anchoredScrollTop({ previousRows, rowIndexByHash: rowIndex('x', 'y', 'z', 'd', 'e'), scrollTop: 2 * rowHeight, rowHeight }))
      .toBe(2 * rowHeight);
  });

  it('leaves an unrelated list alone', () => {
    expect(anchoredScrollTop({ previousRows, rowIndexByHash: rowIndex('p', 'q', 'r'), scrollTop: 2 * rowHeight, rowHeight })).toBeNull();
  });
});
