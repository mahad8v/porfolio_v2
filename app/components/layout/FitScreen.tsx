import type { ReactNode } from 'react';

export default function FitScreen({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 lg:flex lg:h-dvh lg:items-center lg:overflow-hidden">
      <div className="fit-screen-inner w-full">{children}</div>
    </div>
  );
}
