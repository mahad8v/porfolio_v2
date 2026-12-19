import { profile } from '@/data/profile';
import type { Go } from '@/types';

export default function Header({
  page,
  pageCount,
  go,
}: {
  page: number;
  pageCount: number;
  go: Go;
}) {
  const last = pageCount - 1;
  const active = page === 0 ? 0 : page === last ? last : 1;
  const nav = [
    ['About', 0],
    ['Projects', 1],
    ['Contact', last],
  ] as const;
  return (
    <header className="flex flex-wrap items-center justify-between gap-4  py-5 lg:h-[100px]">
      <button onClick={() => go(0)} className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-widest">
          {(profile.first + ' ' + profile.last.replace('.', '')).toUpperCase()}
        </span>
      </button>
      <nav className="order-last flex w-full gap-8 lg:order-none lg:w-auto">
        {nav.map(([label, i]) => (
          <button
            key={label}
            onClick={() => go(i)}
            className={`border-b pb-0.5 ${active === i ? ' text-white' : 'border-transparent text-[#c3c8b4]'}`}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="flex items-center gap-5 text-[13px] font-semibold text-[#c3c8b4]">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-white"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-white"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}
