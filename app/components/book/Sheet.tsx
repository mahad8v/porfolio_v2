import type { CSSProperties, ReactNode } from 'react';

type Props = {
  side: 'left' | 'right';
  children: ReactNode;
  progress?: number;
};

export default function Sheet({ side, children, progress }: Props) {
  const p = Math.min(1, Math.max(0, progress ?? 0));
  const look =
    side === 'left'
      ? 'sheet-left rounded-l-md lg:px-12'
      : 'sheet-right rounded-r-md lg:px-14';

  const shade =
    progress === undefined
      ? undefined
      : ({
          '--gutter-w': `${side === 'left' ? 1.6 + p * 7.4 : 9 - p * 7.4}cqw`,
          '--gutter-o': side === 'left' ? 0.04 + p * 0.48 : 0.52 - p * 0.48,
        } as CSSProperties);

  return (
    <div
      style={shade}
      className={`relative flex h-full min-h-0 flex-col overflow-hidden bg-[#f4efdf] px-6 py-8 text-[#252c23] ${look}`}
    >
      {children}
    </div>
  );
}
