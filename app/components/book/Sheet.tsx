import type { ReactNode } from 'react';

export default function Sheet({ side, children }: { side: 'left' | 'right'; children: ReactNode }) {
  const look = side === 'left'
    ? 'rounded-l-md bg-linear-to-r from-[#f0ebd9] from-95% to-[#dcd6c2] lg:px-12'
    : 'rounded-r-md bg-linear-to-r from-[#e3decb] to-[#f7f3e6] to-5% lg:px-14';
  return <div className={`flex h-full min-h-0 flex-col overflow-hidden px-6 py-8 text-[#252c23] ${look}`}>{children}</div>;
}
