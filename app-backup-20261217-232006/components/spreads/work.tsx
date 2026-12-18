import { line, mono, body } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import PageLink from '@/components/ui/PageLink';
import Title from '@/components/ui/Title';
import { projects } from '@/data/projects';
import type { Go, Spread } from '@/types';

const work = (go: Go): Spread => ({
  left: <>
    <Row top a="PERSONAL DOSSIER" b="03 / SELECTED WORK" />
    <p className={`mt-12 ${mono}`}>A DESIGN PORTFOLIO / VOL. 01</p>
    <Title a="Selected" b="work." />
    <p className={`mt-10 max-w-[380px] text-[17px] ${body}`}>Two projects, two scales: a design system for a growing product and a gentler first run for a planning app.</p>
    <p className={`mt-10 border-t pt-6 ${line} ${mono}`}>IN THIS CHAPTER</p>
    {projects.map((p) => <button key={p.name} onClick={() => go(p.to)} className="mt-3 self-start font-serif text-[26px]">{p.name}</button>)}
    <PageLink go={go} to={0}>Back to résumé</PageLink>
    <Row a="03" b="MAYA PARK / PORTFOLIO" />
  </>,
  right: <>
    <Row top a="PROJECT ARCHIVE" b="04 / PROJECT INDEX" />
    {projects.map(({ to, tag, name, text, Art }) => (
      <div key={name} className={`grid items-center gap-8 py-10 not-last-of-type:border-b sm:grid-cols-[282px_1fr] ${line}`}>
        <Art />
        <div className="flex flex-col">
          <p className={mono}>{tag}</p><h2 className="my-2 font-serif text-[57px] leading-tight">{name}</h2>
          <p className={body}>{text}</p><PageLink go={go} to={to}>View case study</PageLink>
        </div>
      </div>
    ))}
    <Row a="SELECTED WORK" b="04" />
  </>,
});

export default work;
