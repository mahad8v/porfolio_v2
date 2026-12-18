import resume from './resume';
import { WorkIntro, WorkArchiveSide } from './work';
import study from './caseStudy';
import contact from './contact';
import { projects } from '@/data/projects';
import type { ArchivePage } from './pagination';
import type { Go, Spread } from '@/types';

export type SpreadFactory = (go: Go) => Spread;
export type BookModel = { spreads: SpreadFactory[]; ids: string[] };

/**
 * Builds the full book around the measured project-archive pages:
 * résumé, archive spreads (first one paired with the work intro),
 * one case study per project, then contact.
 */
export function createBook(archivePages: ArchivePage[]): BookModel {
  const archiveCount = archivePages.length;
  const caseStart = 1 + archiveCount;
  const spreads: SpreadFactory[] = [resume(caseStart)];
  const ids = ['resume'];

  archivePages.forEach((archive, i) => {
    const spreadIndex = 1 + i;
    const leftPage = spreadIndex * 2 + 1;
    const rightPage = leftPage + 1;
    spreads.push((go) => ({
      left:
        i === 0
          ? WorkIntro({ go, caseStart })
          : WorkArchiveSide({ indices: archive.left, go, caseStart, page: leftPage }),
      right: WorkArchiveSide({ indices: archive.right, go, caseStart, page: rightPage }),
    }));
    ids.push(i === 0 ? 'work' : `work-${i + 1}`);
  });

  projects.forEach((p, i) => {
    spreads.push(study(p, caseStart + i, i + 1));
    ids.push(p.id);
  });

  spreads.push(contact(caseStart + projects.length));
  ids.push('contact');

  return { spreads, ids };
}
