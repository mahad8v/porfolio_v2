import type { ReactNode } from 'react';
import { line, mono, body, pad } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import PageLink from '@/components/ui/PageLink';
import ProjectImage from '@/components/ui/ProjectImage';
import { projects } from '@/data/projects';
import type { Go, Project } from '@/types';

export function ProjectCard({
  project: p,
  index: i,
  go,
  to,
}: {
  project: Project;
  index: number;
  go: Go;
  to: number;
}) {
  return (
    <div
      data-project-card
      className={`grid items-center gap-5 border-b py-8 last:border-b-0 sm:grid-cols-[190px_1fr] sm:gap-7 ${line}`}
    >
      <ProjectImage project={p} />
      <div className="flex flex-col">
        <p className={mono}>{`0${i + 1} / ${p.discipline.toUpperCase()}`}</p>
        <h2 className="my-1.5 font-serif text-[34px] leading-[1.08]">{p.name}</h2>
        <p className={`text-[13.5px] ${body}`}>{p.summary}</p>
        <PageLink go={go} to={to}>View case study</PageLink>
      </div>
    </div>
  );
}

export function WorkIntro({ go, caseStart }: { go: Go; caseStart: number }): ReactNode {
  return (
    <>
      <Row top a="PERSONAL DOSSIER" b="03 / PROJECTS" />
      <p className={`mt-12 ${mono}`}>A SOFTWARE PORTFOLIO / VOL. 01</p>
      <h1 className="mt-5 font-serif text-[80px] leading-[.9] lg:text-[96px]">Projects<em>.</em></h1>
      <p className={`mt-10 max-w-[380px] text-[17px] ${body}`}>
        A closer look at some of the products I have built and the decisions behind them.
      </p>
      {projects.length > 0 && (
        <>
          <p className={`mt-8 border-t pt-4 ${line} ${mono}`}>IN THIS CHAPTER</p>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => go(caseStart + i)}
                className="font-serif text-[18px] leading-snug underline-offset-4 hover:underline"
              >
                {p.name}
              </button>
            ))}
          </div>
        </>
      )}
      <PageLink go={go} to={0}>Back to résumé</PageLink>
      <Row a="03" b="MUHAMMED BOJANG / PORTFOLIO" />
    </>
  );
}

export function WorkArchiveSide({
  indices,
  go,
  caseStart,
  page,
}: {
  indices: number[];
  go: Go;
  caseStart: number;
  page: number;
}): ReactNode {
  return (
    <>
      <Row top a="PROJECT ARCHIVE" b={`${pad(page)} / PROJECT INDEX`} />
      <div className="min-h-0 flex-1 overflow-hidden">
        {indices.map((i) => {
          const p = projects[i];
          return <ProjectCard key={p.id} project={p} index={i} go={go} to={caseStart + i} />;
        })}
      </div>
      <Row a="PROJECTS" b={pad(page)} />
    </>
  );
}
