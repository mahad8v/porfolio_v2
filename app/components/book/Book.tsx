'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Sheet from './Sheet';
import PageTurn from './PageTurn';
import Cover from './Cover';
import CoverLeaf from './CoverLeaf';
import PageEdges from './PageEdges';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { createBook } from '@/components/spreads';
import { ProjectCard } from '@/components/spreads/work';
import {
  defaultArchivePages,
  packArchivePages,
  type ArchivePage,
} from '@/components/spreads/pagination';
import { projects } from '@/data/projects';
import { publishBookState } from '@/components/three/bookState';
import {
  BOOK_OPEN_DELAY_MS,
  BOOK_OPEN_DURATION_MS,
} from '@/components/book/timing';

type Phase = 'closed' | 'opening' | 'open';
const canAnimate = () =>
  window.matchMedia(
    '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  ).matches;

const samePages = (a: ArchivePage[], b: ArchivePage[]) =>
  a.length === b.length &&
  a.every(
    (p, i) =>
      p.left.join() === b[i].left.join() &&
      p.right.join() === b[i].right.join(),
  );

export default function Book() {
  const [phase, setPhase] = useState<Phase>('closed');
  const [page, setPage] = useState(0);
  const [from, setFrom] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false); // true once a page turn starts painting
  const [fadeKey, setFadeKey] = useState(0); // re-triggers the mobile page fade
  const [archivePages, setArchivePages] =
    useState<ArchivePage[]>(defaultArchivePages);
  const measureRef = useRef<HTMLDivElement>(null);

  const { spreads, ids } = useMemo(
    () => createBook(archivePages),
    [archivePages],
  );

  const measure = useCallback(() => {
    const root = measureRef.current;
    if (!root) return;
    const left = Array.from(
      root.querySelectorAll<HTMLElement>(
        '[data-measure-left] [data-project-card]',
      ),
    );
    const right = Array.from(
      root.querySelectorAll<HTMLElement>(
        '[data-measure-right] [data-project-card]',
      ),
    );
    if (left.length !== projects.length || right.length !== projects.length)
      return;
    const next = packArchivePages(
      left.map((el) => el.offsetHeight),
      right.map((el) => el.offsetHeight),
    );
    setArchivePages((prev) => (samePages(prev, next) ? prev : next));
  }, []);

  useEffect(() => {
    measure();
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) measure();
    });
    const root = measureRef.current;
    if (!root || typeof ResizeObserver === 'undefined') {
      return () => {
        alive = false;
      };
    }
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(root);
    root
      .querySelectorAll('[data-measure-left], [data-measure-right]')
      .forEach((el) => observer.observe(el));
    return () => {
      alive = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  const open = useCallback(() => {
    const target: Phase = canAnimate() ? 'opening' : 'open';
    setPhase((p) => (p === 'closed' ? target : p));
  }, []);

  const go = useCallback(
    (to: number) => {
      if (
        phase !== 'open' ||
        from !== null ||
        to === page ||
        to < 0 ||
        to >= spreads.length
      )
        return;
      if (canAnimate()) {
        setRevealed(false);
        setFrom(page);
      } else {
        setFadeKey((k) => k + 1);
      }
      setPage(to);
      history.replaceState(null, '', `#${ids[to]}`);
    },
    [page, from, phase, spreads.length, ids],
  );

  // Linking straight to a page skips the cover, and the page stays anchored
  // to its hash if responsive re-measuring changes the archive page count.
  useEffect(() => {
    const i = ids.indexOf(window.location.hash.slice(1));
    if (i > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPage(i);
      setPhase((p) => (p === 'closed' ? 'open' : p));
    }
  }, [ids]);

  // The book opens by itself after a moment
  useEffect(() => {
    if (phase !== 'closed') return;
    let t: ReturnType<typeof setTimeout>;
    let stop = false;
    document.fonts.ready.then(() => {
      if (!stop) t = setTimeout(open, BOOK_OPEN_DELAY_MS);
    });
    return () => {
      stop = true;
      clearTimeout(t);
    };
  }, [phase, open]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (phase === 'closed' && ['Enter', ' ', 'ArrowRight'].includes(e.key))
        return open();
      if (e.key === 'ArrowRight') go(page + 1);
      if (e.key === 'ArrowLeft') go(page - 1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, page, phase, open]);

  const turning = from !== null;
  const next = turning && page > from;
  // The page underneath keeps its old content until the turn has started,
  // so the new page can never flash before the turning leaf is painted.
  const leftAt = !turning ? page : next ? from : revealed ? page : from;
  const rightAt = !turning ? page : next ? (revealed ? page : from) : from;
  const left = spreads[leftAt](go).left;
  const right = spreads[rightAt](go).right;
  const shown = phase === 'open';
  // Keep the opening and closing spreads in line with their neighbours instead
  // of pushing the gutter shadow and page stacks to their most extreme
  // thicknesses. With 4 spreads, pages 0–1 share the first inner state and
  // pages 2–3 share the second.
  const spreadCount = spreads.length;
  const progress =
    spreadCount <= 2
      ? spreadCount === 2
        ? 0.5
        : 0
      : Math.min(
          (spreadCount - 2) / (spreadCount - 1),
          Math.max(1 / (spreadCount - 1), page / (spreadCount - 1)),
        );

  useEffect(() => {
    publishBookState({ phase, progress });
  }, [phase, progress]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-[6.67%]">
      <div
        ref={measureRef}
        aria-hidden
        className="pointer-events-none invisible grid h-0 w-full grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,551fr)_minmax(0,697fr)]"
      >
        <div data-measure-left className="px-6 lg:px-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
        <div data-measure-right className="px-6 lg:px-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <div
        className={`transition-opacity duration-1000 ${shown ? '' : 'pointer-events-none opacity-0'}`}
      >
        <Header page={page} pageCount={spreads.length} go={go} />
      </div>

      <main
        key={fadeKey}
        style={{ transitionDuration: `${BOOK_OPEN_DURATION_MS}ms` }}
        className={`relative mt-6 grid rounded-md [container-type:inline-size] [perspective:2500px] max-lg:animate-[fade_.4s] lg:h-[817px] lg:grid-cols-[minmax(0,551fr)_minmax(0,697fr)] lg:grid-rows-[817px] lg:transition-transform lg:ease-in-out ${shown ? 'shadow-2xl lg:translate-x-0' : phase === 'opening' ? 'lg:translate-x-0' : 'lg:translate-x-[-22.07%]'}`}
      >
        {phase === 'closed' && (
          <div className="h-[520px] lg:hidden">
            <Cover />
          </div>
        )}
        {shown && <PageEdges progress={progress} />}
        <div
          className={`h-full min-h-0 overflow-hidden ${shown ? '' : 'max-lg:hidden lg:invisible'}`}
        >
          <Sheet side="left" progress={progress}>
            {left}
          </Sheet>
        </div>
        <div
          className={`h-full min-h-0 overflow-hidden ${shown || phase === 'opening' ? '' : 'max-lg:hidden lg:invisible'}`}
        >
          <Sheet side="right" progress={progress}>
            {right}
          </Sheet>
        </div>

        {!shown && (
          <>
            <CoverLeaf
              back={spreads[0](go).left}
              opening={phase === 'opening'}
              onDone={() => setPhase('open')}
            />
            {phase === 'closed' && (
              <button
                onClick={open}
                aria-label="Open the book"
                className="absolute inset-0 z-20 cursor-pointer lg:inset-y-0 lg:left-[44.15cqw] lg:w-[55.85cqw]"
              />
            )}
          </>
        )}
        {turning && (
          <PageTurn
            from={from}
            page={page}
            go={go}
            spreads={spreads}
            onStart={() => setRevealed(true)}
            onDone={() => setFrom(null)}
          />
        )}
      </main>

      <div
        className={`transition-opacity duration-1000 ${shown ? '' : 'pointer-events-none opacity-0'}`}
      >
        <Footer page={page} pageCount={spreads.length} go={go} />
      </div>
    </div>
  );
}
