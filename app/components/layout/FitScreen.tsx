import type { ReactNode } from 'react';

// The desktop fit-scale is set by an inline script in the root layout before
// the page paints, so the 1440 x 1050 design never flashes at full size.
export default function FitScreen({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 lg:flex lg:h-dvh lg:items-center lg:overflow-hidden">
      <div className="fit-screen-inner w-full">{children}</div>
    </div>
  );
}
