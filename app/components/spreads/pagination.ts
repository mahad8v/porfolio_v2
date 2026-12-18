import { projects } from '@/data/projects';

export type ArchivePage = { left: number[]; right: number[] };
export type ProjectPage = (projectIndex: number) => number;

// Usable height inside a desktop page after the top/bottom rows and padding.
export const PAGE_CONTENT_HEIGHT = 675;

const DEFAULT_LEFT_CARD_HEIGHT = 260;
const DEFAULT_RIGHT_CARD_HEIGHT = 280;

function range(start: number, end: number) {
  return Array.from({ length: end - start }, (_, i) => start + i);
}

/**
 * Packs project indices into archive pages in reading order.
 * The first spread's left page is the intro, so its first project side is right.
 * Every following spread has a left and a right project side.
 */
export function packArchivePages(
  leftHeights: number[],
  rightHeights: number[],
  leftAvailable = PAGE_CONTENT_HEIGHT,
  rightAvailable = PAGE_CONTENT_HEIGHT,
): ArchivePage[] {
  const total = projects.length;
  const pages: ArchivePage[] = [{ left: [], right: [] }];
  if (total === 0) return pages;

  let next = 0;
  let spread = 0;
  let side: 'left' | 'right' = 'right';

  while (next < total) {
    while (spread >= pages.length) pages.push({ left: [], right: [] });

    const heights = side === 'right' ? rightHeights : leftHeights;
    const available = side === 'right' ? rightAvailable : leftAvailable;

    let used = 0;
    let count = 0;
    while (next + count < total) {
      const height =
        heights[next + count] ??
        (side === 'right' ? DEFAULT_RIGHT_CARD_HEIGHT : DEFAULT_LEFT_CARD_HEIGHT);
      if (count > 0 && used + height > available) break;
      used += height;
      count += 1;
    }
    if (count === 0) count = 1;

    const indices = range(next, next + count);
    if (side === 'right') pages[spread].right = indices;
    else pages[spread].left = indices;
    next += count;

    if (spread === 0) {
      spread = 1;
      side = 'left';
    } else if (side === 'left') {
      side = 'right';
    } else {
      spread += 1;
      side = 'left';
    }
  }

  return pages;
}

export const defaultArchivePages = packArchivePages(
  projects.map(() => DEFAULT_LEFT_CARD_HEIGHT),
  projects.map(() => DEFAULT_RIGHT_CARD_HEIGHT),
);
