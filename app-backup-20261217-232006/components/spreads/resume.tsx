import { line, mono, body } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import PageLink from '@/components/ui/PageLink';
import Title from '@/components/ui/Title';
import { jobs } from '@/data/jobs';
import type { Go, Spread } from '@/types';

export default function resume(go: Go): Spread {
  return {
  left: <>
    <Row top a="PERSONAL DOSSIER" b="01 / PROFILE" />
    <Title a="Maya" b="Park." />
    <p className="mt-6 font-serif text-4xl text-[#4d5a40]">Product designer</p>
    <p className={`mt-4 max-w-[370px] ${body}`}>I design digital products that make complex work feel straightforward, from the first sketch to the systems that keep them consistent.</p>
    <p className={`mt-5 ${mono}`}>● BROOKLYN, NY / OPEN TO REMOTE</p>
    <h2 className={`mt-8 border-t pt-4 font-serif text-[34px] ${line}`}>Selected work</h2>
    <PageLink go={go} to={2}>01 Fieldnotes</PageLink>
    <PageLink go={go} to={3}>02 Daylight</PageLink>
    <Row a="01" b="" />
  </>,
  right: <>
    <Row top a="CURRICULUM VITAE" b="02 / RÉSUMÉ" />
    <h2 className="mt-8 mb-3 font-serif text-[57px]">Experience</h2>
    {jobs.map(([date, title, company, text]) => (
      <article key={title} className={`grid border-t py-3 sm:grid-cols-[153px_1fr] ${line}`}>
        <span className={mono}>{date}</span>
        <div><h3 className="text-lg font-bold">{title}</h3><p className={mono}>{company}</p><p className="leading-5">{text}</p></div>
      </article>
    ))}
    <div className={`grid grid-cols-2 gap-8 border-t pt-5 ${line}`}>
      <div><h2 className="font-serif text-[33px]">Education</h2><b>BFA, Communication Design</b><p>Parsons School of Design · 2018</p></div>
      <div><h2 className="font-serif text-[33px]">Core skills</h2><p>Product strategy, interaction design, design systems, and prototyping</p></div>
    </div>
    <Row a="" b="02" />
  </>,
  };
}
