import type { Go } from '@/types';

export default function Header({ page, go }: { page: number; go: Go }) {
  const active = page === 0 ? 0 : page === 4 ? 4 : 1;
  return (
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efead8]/20 py-5 lg:h-[100px]">
        <button onClick={() => go(0)} className="flex items-center gap-3">
          <i className="grid size-8 place-items-center rounded-full border border-[#efead8]/40 font-serif text-lg">MP</i>
          <span className="font-mono text-[11px] tracking-widest">MAYA PARK</span>
        </button>
        <nav className="order-last flex w-full gap-8 lg:order-none lg:w-auto">
          {([['Résumé', 0], ['Selected work', 1], ['Contact', 4]] as const).map(([label, i]) => (
            <button key={label} onClick={() => go(i)} className={`border-b pb-0.5 ${active === i ? 'border-[#aebc8a] font-bold text-white' : 'border-transparent text-[#c3c8b4]'}`}>{label}</button>
          ))}
        </nav>
        <a href="/cv.pdf" download className="rounded-sm border border-[#efead8]/40 px-4 py-2.5 text-[13px] font-semibold">Download CV ↓</a>
      </header>
  );
}
