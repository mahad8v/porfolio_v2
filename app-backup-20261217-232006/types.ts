import type { ReactNode } from 'react';

export type Go = (page: number) => void;
export type Spread = { left: ReactNode; right: ReactNode };

export type Study = {
  no: string; next: string; meta: string; name: string; summary: string; discipline: string; year: string;
  challenge: string; approach: string; figure: string; heading: string; decisions: string[][]; Art: () => ReactNode;
};
