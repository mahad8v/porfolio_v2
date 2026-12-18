import type { ReactNode } from 'react';
import type { Go } from '@/types';

const PageLink = ({ go, to, children }: { go: Go; to: number; children: ReactNode }) => (
  <button onClick={() => go(to)} className="mt-6 self-start font-bold text-[#4d5a40]">{children} ↗</button>
);

export default PageLink;
