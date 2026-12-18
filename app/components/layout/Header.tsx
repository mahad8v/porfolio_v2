import { profile } from '@/data/profile';
import type { Go } from '@/types';

export default function Header({ page, pageCount, go }: { page: number; pageCount: number; go: Go }) {
  const last = pageCount - 1;
  const active = page === 0 ? 0 : page === last ? last : 1;
  const nav = [['Résumé', 0], ['Projects', 1], ['Contact', last]] as const;
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efead8]/20 py-5 lg:h-[100px]">
      <button onClick={() => go(0)} className="flex items-center gap-3">
        <i className="grid size-8 place-items-center rounded-full border border-[#efead8]/40 font-serif text-lg">{profile.initials}</i>
        <span className="font-mono text-[11px] tracking-widest">{(profile.first + ' ' + profile.last.replace('.', '')).toUpperCase()}</span>
      </button>
      <nav className="order-last flex w-full gap-8 lg:order-none lg:w-auto">
        {nav.map(([label, i]) => (
          <button key={label} onClick={() => go(i)} className={`border-b pb-0.5 ${active === i ? 'border-[#aebc8a] font-bold text-white' : 'border-transparent text-[#c3c8b4]'}`}>{label}</button>
        ))}
      </nav>
      <a href="/cv.pdf" download className="rounded-sm border border-[#efead8]/40 px-4 py-2.5 text-[13px] font-semibold">Download CV ↓</a>
    </header>
  );
}
