import { line, mono, body, pad } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import PageLink from '@/components/ui/PageLink';
import ProjectImage from '@/components/ui/ProjectImage';
import type { Go, Spread, Project } from '@/types';

// index = position of this spread in the book (first project = 2)
export default function study(p: Project, index: number, caseNo: number) {
  return (go: Go): Spread => {
    const l = index * 2 + 1;
    const r = l + 1;
    return {
      left: <>
        <Row top a="PERSONAL DOSSIER" b={`${pad(l)} / CASE STUDY`} />
        <p className={`mt-10 ${mono}`}>{`CASE STUDY ${pad(caseNo)} / ${p.year}`}</p>
        <h1 className={`mt-3 font-serif italic leading-none ${p.name.length > 12 ? 'text-[48px] lg:text-[60px]' : 'text-[72px] lg:text-[96px]'}`}>{p.name}</h1>
        <p className="mt-3 font-serif text-[28px] leading-tight text-[#4d5a40]">{p.summary}</p>
        <div className={`mt-6 grid grid-cols-3 border-y py-4 ${line}`}>
          {[['DISCIPLINE', p.discipline], ['ROLE', p.role], ['YEAR', p.year]].map(([k, v]) => <div key={k}><p className={mono}>{k}</p><b>{v}</b></div>)}
        </div>
        <div className="page-scroll min-h-0 flex-1 overflow-y-auto pr-2">
          <h2 className="mt-5 font-serif text-[30px]">The challenge</h2><p className={body}>{p.challenge}</p>
          <h2 className="mt-4 font-serif text-[30px]">The approach</h2><p className={body}>{p.approach}</p>
        </div>
        <Row a={pad(l)} b="MUHAMMED BOJANG / PORTFOLIO" />
      </>,
      right: <>
        <Row top a="PROJECT ARCHIVE" b={`${pad(r)} / DESIGN NOTES`} />
        <div className="mx-auto mt-8 w-full max-w-[410px]"><ProjectImage project={p} /></div>
        <p className={`mt-4 border-b pb-4 ${line} ${mono}`}>{p.imageNote ?? `FIG. 01 / ${p.name.toUpperCase()}`}</p>
        <h2 className="mt-5 font-serif text-[40px]">{p.heading}</h2>
        <div className="mt-4 grid grid-cols-2 gap-8">
          {p.decisions.map(([t, d], i) => <div key={t}><p className={mono}>{`0${i + 1} / DECISION`}</p><b>{t}</b><p className={body}>{d}</p></div>)}
        </div>
        <PageLink go={go} to={1}>Back to projects</PageLink>
        <Row a="PROJECTS" b={pad(r)} />
      </>,
    };
  };
}
