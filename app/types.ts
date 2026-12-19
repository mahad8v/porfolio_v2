import type { ComponentType, ReactNode } from 'react';

export type Go = (page: number) => void;
export type Spread = { left: ReactNode; right: ReactNode };

export type Study = {
  no: string;
  next: string;
  meta: string;
  name: string;
  discipline: string;
  year: string;
  Art: ComponentType;
  summary: string;
  challenge: string;
  approach: string;
  figure: string;
  heading: string;
  decisions: [string, string][];
};

export type Project = {
  id: string;            // used in the page address, e.g. #my-app
  name: string;
  summary: string;
  discipline: string;    // e.g. 'Mobile app'
  role: string;
  year: string;
  challenge: string;
  approach: string;
  heading: string;
  decisions: [string, string][]; // two items: [title, description]
  image?: string;        // e.g. '/projects/my-app.png' (file in public/projects)
  imageNote?: string;    // small caption under the picture
  url: string;           // live project website, opened in a new tab
};
