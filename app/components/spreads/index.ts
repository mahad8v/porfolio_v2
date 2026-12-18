import resume from './resume';
import { WorkIntro, WorkArchiveSide } from './work';
import contact from './contact';
import type { ArchivePage } from './pagination';
import type { Go, Spread } from '@/types';

export type SpreadFactory = (go: Go) => Spread;
export type BookModel = { spreads: SpreadFactory[]; ids: string[] };

/**
 * Builds the full book around the measured project-archive pages:
 * résumé, archive spreads (first one paired with the work intro), then contact.
 */
export function createBook(archivePages: ArchivePage[]): BookModel {
  const spreads: SpreadFactory[] = [() => resume()];
  const ids = ['resume'];

  archivePages.forEach((archive, i) => {
    const spreadIndex = 1 + i;
    const leftPage = spreadIndex * 2 + 1;
    const rightPage = leftPage + 1;
    spreads.push((go) => ({
      left:
        i === 0
          ? WorkIntro({ go })
          : WorkArchiveSide({ indices: archive.left, page: leftPage }),
      right: WorkArchiveSide({ indices: archive.right, page: rightPage }),
    }));
    ids.push(i === 0 ? 'work' : `work-${i + 1}`);
  });

  spreads.push(contact(spreads.length));
  ids.push('contact');

  return { spreads, ids };
}
