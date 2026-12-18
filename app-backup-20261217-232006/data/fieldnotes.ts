import Fieldnotes from '@/components/art/Fieldnotes';
import type { Study } from '@/types';

export const fieldnotes: Study = {
  no: '05', next: '06', meta: 'CASE STUDY 01 / 2025', name: 'Fieldnotes', discipline: 'Design system', year: '2025', Art: Fieldnotes,
  summary: 'A shared visual language for a planning workspace.',
  challenge: 'Teams were building similar parts in different ways, so screens felt inconsistent.',
  approach: 'I documented the foundations and turned repeated patterns into shared components.',
  figure: 'FIG. 01 / FOUNDATIONS', heading: 'One source for every team',
  decisions: [['Start with foundations', 'Agree on colour and type before building components.'], ['Document by use', 'Show when to choose each pattern.']],
};
