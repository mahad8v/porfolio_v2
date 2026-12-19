import { profile } from '@/data/profile';

export default function Cover() {
  const c = profile.cover;
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-r-lg bg-[#27392c] text-[#e6d49a] shadow-2xl [background-image:radial-gradient(circle_at_30%_20%,#ffffff14,transparent_55%),radial-gradient(#00000026_1px,transparent_1.5px)] [background-size:auto,5px_5px]">
      <div className="absolute inset-y-0 left-0 w-[7%] bg-linear-to-r from-[#0f1a12] via-[#1d2d21] to-[#2b4030]" />
      <div className="absolute inset-y-0 left-[7%] w-px bg-[#e6d49a]/30" />
      <div className="absolute inset-y-6 right-6 left-[11%] border border-[#c9a959]/70" />
      <div className="absolute inset-y-8 right-8 left-[calc(11%+8px)] border border-[#c9a959]/30" />

      <div className="relative flex flex-1 flex-col items-center justify-between py-16 pr-[12%] pl-[16%] text-center lg:py-24">
        <p className="font-mono text-[11px] tracking-[.25em]">{c.volume}</p>
        <div className="flex flex-col items-center">
          <span className="mb-8 grid size-20 place-items-center rounded-full border border-[#c9a959]/70 font-serif text-3xl ">
            {profile.initials}
          </span>
          <h1 className="font-serif text-[44px] leading-[.95] lg:text-[46px]">
            {c.title[0]}
            <em>{c.title[1]}</em>
          </h1>
          <span className="my-6 block h-px w-24 bg-[#c9a959]/70" />
          <p className="font-serif text-xl italic lg:text-[26px]">
            {c.subtitle}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[.25em]">
            {c.author.toUpperCase()}
          </p>
          <p className="mt-4 animate-pulse font-mono text-[10px] tracking-[.2em] opacity-70">
            OPEN THE BOOK ↗
          </p>
        </div>
      </div>
    </div>
  );
}
