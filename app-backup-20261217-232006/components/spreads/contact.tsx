import { line, mono, body } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import Title from '@/components/ui/Title';
import type { Go, Spread } from '@/types';

const contact = (go: Go): Spread => ({
  left: <>
    <Row top a="PERSONAL DOSSIER" b="09 / CONTACT" />
    <p className={`mt-12 ${mono}`}>A NOTE FROM MAYA</p>
    <Title a="Let’s" b="talk." />
    <p className={`mt-10 max-w-[390px] text-[17px] ${body}`}>I’d love to hear what you’re working on. If you’re reaching out about a role or a project, a short note about the work and your timing is plenty to start.</p>
    <p className={`mt-3 ${mono}`}>● BROOKLYN, NY / OPEN TO REMOTE</p>
    <div className={`mt-12 flex items-center gap-4 bg-[#e9e4d1] p-6 ${mono}`}>
      <span className="grid size-24 place-items-center rounded-full border-4 border-double border-[#97a085] text-4xl">✉</span>
      <p>≈≈≈≈≈≈<br />BROOKLYN, NEW YORK<br />MAYA PARK / DESIGN</p>
    </div>
    <Row a="09" b="MAYA PARK / PORTFOLIO" />
  </>,
  right: <>
    <Row top a="CORRESPONDENCE" b="10 / DETAILS" />
    <p className={`mt-10 ${mono}`}>01 / PREFERRED CHANNEL</p>
    <h2 className="font-serif text-[64px]">Send a note</h2>
    <p className={body}>Email is the best way to reach me.</p>
    <a href="mailto:maya@example.com" className="mt-4 flex items-center justify-between rounded border border-[#bcc5a8] bg-[#eaeddb] p-6">
      <span><span className={mono}>EMAIL</span><span className="block font-serif text-[38px] break-all">maya@example.com</span></span>↗
    </a>
    <p className={`mt-8 border-t pt-6 ${line} ${mono}`}>02 / ELSEWHERE</p>
    <h2 className="mb-3 font-serif text-[40px]">Find me online</h2>
    {[['LinkedIn', 'Work history and professional updates'], ['Are.na', 'References, research, and things I’m collecting']].map(([n, d]) => (
      <a key={n} href="#" className={`flex items-center justify-between border-b py-4 ${line}`}><span><b className="block">{n}</b>{d}</span>↗</a>
    ))}
    <button onClick={() => go(0)} className="mt-10 self-start font-bold text-[#4d5a40]">← Back to résumé</button>
    <Row a="END OF VOLUME 01" b="10" />
  </>,
});

export default contact;
