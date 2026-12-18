import Daylight from '@/components/art/Daylight';
import type { Study } from '@/types';

export const daylight: Study = {
  no: '07',
  next: '08',
  meta: 'CASE STUDY 02 / 2024',
  name: 'Daylight',
  discipline: 'Onboarding',
  year: '2024',
  Art: Daylight,
  summary: 'A calmer first run for a weekly planning app.',
  challenge:
    'Getting started meant making several setup decisions before seeing what the app could do. The first session felt more like filling out a form than planning a week.',
  approach:
    'I reduced setup to a welcome and one question about what the user wanted to make time for. The answer gives the first plan a starting point without locking in a routine.',
  figure: 'FIG. 01 / WELCOME AND PREFERENCES',
  heading: 'Making the first step smaller',
  decisions: [
    [
      'Ask one useful question',
      'A single prompt gives people a way to personalize their first plan.',
    ],
    [
      'Keep the tone practical',
      'Plain language and one primary action per screen make the next step clear.',
    ],
  ],
};
