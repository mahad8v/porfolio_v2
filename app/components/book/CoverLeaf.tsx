import type { ReactNode } from 'react';
import Cover from './Cover';
import Sheet from './Sheet';
import { BOOK_OPEN_DURATION_MS } from './timing';

type Props = { back: ReactNode; opening: boolean; onDone: () => void };

// The front cover. It sits over the right page while the book is closed, then
// swings open around the spine. Its reverse side carries the left page, so the
// spread is revealed as one continuous motion with no page flash underneath.
export default function CoverLeaf({ back, opening, onDone }: Props) {
  return (
    <div
      onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}
      style={
        opening
          ? { animation: `turn-next ${BOOK_OPEN_DURATION_MS}ms ease-in-out forwards` }
          : undefined
      }
      className="pointer-events-none absolute inset-y-0 left-[44.15cqw] z-10 w-[55.85cqw] origin-left transform-3d max-lg:hidden"
    >
      <div className="absolute inset-0 backface-hidden">
        <Cover />
      </div>
      <div className="absolute inset-0 overflow-hidden backface-hidden [transform:rotateY(180deg)]">
        <div className="absolute inset-y-0 right-0 w-[44.15cqw]">
          <Sheet side="left">{back}</Sheet>
        </div>
      </div>
    </div>
  );
}
