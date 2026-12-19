import { line, mono, body, pad } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import Title from '@/components/ui/Title';
import { profile } from '@/data/profile';
import type { Go, Spread } from '@/types';

export default function contact(index: number) {
  return (go: Go): Spread => {
    const l = index * 2 + 1;
    const r = l + 1;
    const links: [string, string, string][] = [
      ['LinkedIn', 'Work history and professional updates', profile.linkedin],
      ['GitHub', 'Code and projects', profile.github],
    ];
    return {
      left: (
        <>
          <Row top a="PERSONAL DOSSIER" b={`${pad(l)} / CONTACT`} />
          <p className={`mt-12 ${mono}`}>
            A NOTE FROM {profile.first.toUpperCase()}
          </p>
          <Title a="Let’s" b="talk." />
          <p className={`mt-10 max-w-[390px] text-[17px] ${body}`}>
            I’d love to hear what you’re working on. If you’re reaching out
            about a role or a project, a short note about the work and your
            timing is plenty to start.
          </p>
          <div
            className={`mt-12 flex rounded-2xl items-center gap-4 bg-[#e9e4d1] p-6  text-1xl `}
          >
            <p>
              {profile.location.toUpperCase()}
              <br />
            </p>
          </div>
          <Row a={pad(l)} b="MUHAMMED BOJANG / PORTFOLIO" />
        </>
      ),
      right: (
        <>
          <Row top a="CORRESPONDENCE" b={`${pad(r)} / DETAILS`} />
          <p className={`mt-10 ${mono}`}>01 / PREFERRED CHANNEL</p>
          <h2 className=" text-[34px]">Send a note</h2>
          <p className={body}>
            Email me, or call{' '}
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
            .
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 flex items-center justify-between rounded-2xl  bg-[#e9e4d1] p-6"
          >
            <span className="grid size-20 place-items-center rounded-full border-5 text-[#97a085] border-double border-[#97a085] text-3xl">
              ✉
            </span>
            <span>
              <span className={mono}>EMAIL</span>
              <span className="block break-all text-[18px]">
                {profile.email}
              </span>
            </span>
            ↗
          </a>
          <p className={`mt-8 border-t pt-6 ${line} ${mono}`}>02 / ELSEWHERE</p>
          <h2 className="mb-3  text-[30px]">Find me online</h2>
          {links.map(([n, d, href]) => (
            <a
              key={n}
              href={href}
              className={`flex items-center justify-between border-b py-4 ${line}`}
            >
              <span>
                <b className="block">{n}</b>
                {d}
              </span>
              ↗
            </a>
          ))}
          <button
            onClick={() => go(0)}
            className="mt-10 self-start font-bold text-[#4d5a40]"
          >
            ← Back to resume
          </button>
          <Row a="END OF VOLUME 01" b={pad(r)} />
        </>
      ),
    };
  };
}
