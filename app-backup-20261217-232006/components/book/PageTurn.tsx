import Sheet from './Sheet';
import { spreads } from '@/components/spreads';
import type { Go } from '@/types';

type Props = { from: number; page: number; go: Go; onDone: () => void };

export default function PageTurn({ from, page, go, onDone }: Props) {
  const next = page > from;
  return (
          <div
            onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}
            className={`pointer-events-none absolute inset-y-0 z-10 shadow-2xl transform-3d ${next ? 'left-[44.15cqw] origin-left animate-[turn-next_.9s_ease-in-out_forwards]' : 'right-[55.85cqw] origin-right animate-[turn-prev_.9s_ease-in-out_forwards]'}`}
          >
            <div className="absolute inset-0 overflow-hidden backface-hidden">
              <div className={`absolute inset-y-0 ${next ? 'left-0 w-[55.85cqw]' : 'right-0 w-[44.15cqw]'}`}>
                <Sheet side={next ? 'right' : 'left'}>{spreads[from](go)[next ? 'right' : 'left']}</Sheet>
              </div>
            </div>
            <div className="absolute inset-0 overflow-hidden backface-hidden [transform:rotateY(180deg)]">
              <div className={`absolute inset-y-0 left-0 ${next ? 'w-[44.15cqw]' : 'w-[55.85cqw]'}`}>
                <Sheet side={next ? 'left' : 'right'}>{spreads[page](go)[next ? 'left' : 'right']}</Sheet>
              </div>
            </div>
          </div>
  );
}
