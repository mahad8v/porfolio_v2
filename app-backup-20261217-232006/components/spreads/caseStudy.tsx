import { line, mono, body } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import PageLink from '@/components/ui/PageLink';
import type { Go, Spread, Study } from '@/types';

const study = (s: Study) => (go: Go): Spread => ({
  left: <>
    <Row top a="PERSONAL DOSSIER" b={`${s.no} / CASE STUDY`} />
    <p className={`mt-10 ${mono}`}>{s.meta}</p>
    <h1 className="mt-3 font-serif text-[80px] italic leading-none lg:text-[112px]">{s.name}</h1>
    <p className="mt-3 font-serif text-4xl leading-tight text-[#4d5a40]">{s.summary}</p>
    <div className={`mt-6 grid grid-cols-3 border-y py-4 ${line}`}>
      {[['DISCIPLINE', s.discipline], ['ROLE', 'Product designer'], ['YEAR', s.year]].map(([k, v]) => <div key={k}><p className={mono}>{k}</p><b>{v}</b></div>)}
    </div>
    <h2 className="mt-6 font-serif text-[32px]">The challenge</h2><p className={body}>{s.challenge}</p>
    <h2 className="mt-4 font-serif text-[32px]">The approach</h2><p className={body}>{s.approach}</p>
    <Row a={s.no} b="MAYA PARK / PORTFOLIO" />
  </>,
  right: <>
    <Row top a="PROJECT ARCHIVE" b={`${s.next} / DESIGN NOTES`} />
    <div className="mx-auto mt-8 w-full max-w-[410px]"><s.Art /></div>
    <p className={`mt-4 border-b pb-4 ${line} ${mono}`}>{s.figure}</p>
    <h2 className="mt-5 font-serif text-[40px]">{s.heading}</h2>
    <div className="mt-4 grid grid-cols-2 gap-8">
      {s.decisions.map(([t, d], i) => <div key={t}><p className={mono}>0{i + 1} / DECISION</p><b>{t}</b><p className={body}>{d}</p></div>)}
    </div>
    <PageLink go={go} to={1}>Back to selected work</PageLink>
    <Row a="SELECTED WORK" b={s.next} />
  </>,
});

export default study;
