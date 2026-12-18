'use client';
import { useCallback, useEffect, useState } from 'react';
import Sheet from './Sheet';
import PageTurn from './PageTurn';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { spreads, ids } from '@/components/spreads';


export default function Book() {
  const [page, setPage] = useState(0);
  const [from, setFrom] = useState<number | null>(null);

  const go = useCallback((to: number) => {
    if (from !== null || to === page || to < 0 || to >= spreads.length) return;
    const animate = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches;
    if (animate) setFrom(page);
    setPage(to);
    history.replaceState(null, '', `#${ids[to]}`);
  }, [page, from]);

  useEffect(() => {
    const i = ids.indexOf(window.location.hash.slice(1));
    if (i > 0) setPage(i);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(page + 1);
      if (e.key === 'ArrowLeft') go(page - 1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, page]);

  const turning = from !== null;
  const next = turning && page > from;
  const left = spreads[turning && next ? from : page](go).left;
  const right = spreads[turning && !next ? from : page](go).right;

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-[6.67%]">
      <Header page={page} go={go} />


      <main key={turning ? 'book' : page} className="relative mt-6 grid rounded-md shadow-2xl [container-type:inline-size] [perspective:2500px] max-lg:animate-[fade_.4s] lg:h-[817px] lg:grid-cols-[551fr_697fr]">
        <Sheet side="left">{left}</Sheet>
        <Sheet side="right">{right}</Sheet>

        {turning && <PageTurn from={from} page={page} go={go} onDone={() => setFrom(null)} />}
      </main>

      <Footer page={page} go={go} />
    </div>
  );
}
