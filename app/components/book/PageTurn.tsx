import Sheet from './Sheet';
import type { SpreadFactory } from '@/components/spreads';
import type { Go } from '@/types';

type Props = {
  from: number;
  page: number;
  go: Go;
  spreads: SpreadFactory[];
  onStart: () => void;
  onDone: () => void;
};

// The turning leaf is always as wide as the right-hand page. The left page is
// narrower, so the part of the leaf that is not needed is clipped away.
// Nothing resizes while it turns, which keeps the flip smooth in both directions.
export default function PageTurn({
  from,
  page,
  go,
  spreads,
  onStart,
  onDone,
}: Props) {
  const next = page > from;
  const front = spreads[from](go)[next ? 'right' : 'left'];
  const back = spreads[page](go)[next ? 'left' : 'right'];

  const leaf = next
    ? 'left-[44.15cqw] origin-left animate-[turn-next_.9s_ease-in-out_forwards]'
    : 'right-[55.85cqw] origin-right animate-[turn-prev_.9s_ease-in-out_forwards]';
  const narrow = 'absolute inset-y-0 right-0 w-[44.15cqw]';
  const full = 'absolute inset-0';

  return (
    <div
      onAnimationStart={(e) => e.target === e.currentTarget && onStart()}
      onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}
      className={`pointer-events-none absolute inset-y-0 z-10 w-[55.85cqw] will-change-transform transform-3d ${leaf}`}
    >
      <div
        className={`absolute inset-0 overflow-hidden backface-hidden ${next ? '' : '[clip-path:inset(0_0_0_20.95%)]'}`}
      >
        <div className={next ? full : narrow}>
          <Sheet side={next ? 'right' : 'left'}>{front}</Sheet>
        </div>
      </div>
      <div className="absolute inset-0 overflow-hidden backface-hidden [transform:rotateY(180deg)]">
        <div className={next ? narrow : full}>
          <Sheet side={next ? 'left' : 'right'}>{back}</Sheet>
        </div>
      </div>
    </div>
  );
}
