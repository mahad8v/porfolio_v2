'use client';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';

export default function BookCover({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpening(true));
    const fallback = setTimeout(onOpened, 2600);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fallback);
    };
  }, [onOpened]);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-50 overflow-hidden [perspective:2500px]"
    >
      <div
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) onOpened();
        }}
        className={`absolute inset-0 origin-left transform-3d backface-hidden ${
          opening ? 'book-cover-open' : ''
        }`}
      >
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-linear-to-br from-[#33402f] via-[#252c23] to-[#171d16] p-8 text-[#efead8] md:p-14 lg:p-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-4 border-r border-white/10 bg-black/25 md:w-6"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-4 rounded-sm border border-[#aebc8a]/25 md:inset-7"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-[420px] rounded-full border border-[#aebc8a]/15"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-20 size-[360px] rounded-full border border-[#aebc8a]/10"
          />

          <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.28em] text-[#aebc8a] md:text-xs">
            <span>A SOFTWARE PORTFOLIO</span>
            <span>VOL. 01 / 2026</span>
          </div>

          <div className="relative max-w-[1000px]">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#aebc8a] md:text-xs">
              PORTFOLIO OF
            </p>
            <h1 className="mt-4 font-serif text-[clamp(4rem,14vw,11rem)] leading-[0.82] tracking-tight">
              {profile.first}
              <br />
              <em className="text-[#c8d3ae]">{profile.last}</em>
            </h1>
            <p className="mt-6 font-serif text-2xl text-[#d7dcc8] italic md:text-4xl">
              {profile.role}
            </p>
          </div>

          <div className="relative flex items-end justify-between border-t border-[#efead8]/20 pt-5 font-mono text-[10px] tracking-[0.24em] text-[#c3c8b4] md:text-xs">
            <span>{profile.location.toUpperCase()}</span>
            <span className="flex items-center gap-4">
              <span className="hidden sm:inline">OPENING THE BOOK…</span>
              <i className="grid size-11 place-items-center rounded-full border border-[#efead8]/40 font-serif text-lg not-italic">
                {profile.initials}
              </i>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
