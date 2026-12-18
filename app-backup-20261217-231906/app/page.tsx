import FitScreen from './FitScreen';

const work = [
  ['Fieldnotes', 'Design system', '2025', '#'],
  ['Daylight', 'Onboarding', '2024', '#'],
];

const jobs = [
  ['2023–PRESENT', 'Senior Product Designer', 'STUDIO NORTH', 'Led design for a planning workspace and built a shared component library for three product teams.'],
  ['2020–2023', 'Product Designer', 'COMMON GROUND', 'Redesigned onboarding for a small-business platform, from early research through launch.'],
  ['2018–2020', 'Visual Designer', 'ASSEMBLY CO.', 'Designed brand identities and websites for arts and culture organizations.'],
];

const line = 'border-[#c9c5ac]';
const mono = 'font-mono text-[10px] tracking-widest text-[#56604a]';

const Running = ({ left, right }: { left: string; right: string }) => (
  <div className={`flex justify-between border-b pb-3.5 ${line} ${mono}`}><span>{left}</span><span>{right}</span></div>
);

const Folio = ({ n, className = '' }: { n: string; className?: string }) => (
  <div className={`mt-auto border-t pt-4 ${line} ${mono} ${className}`}>{n}</div>
);

function Seal() {
  return (
    <svg className="mr-2 w-20 shrink-0 text-[#6b7a55] sm:w-28" viewBox="0 0 110 110" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="55" cy="55" r="54" /><circle cx="55" cy="55" r="48" opacity=".6" />
      <path d="M48 84C54 66 62 52 72 40M72 40C63 40 64 28 76 25C80 34 78 39 72 40M65 50C56 48 51 40 54 34C63 38 66 43 65 50M65 50C68 43 76 46 81 49C77 55 70 55 65 50M57 63C47 63 40 55 41 49C50 50 56 55 57 63M57 63C62 56 70 61 76 65C70 71 62 68 57 63M51 75C44 78 35 72 33 66C42 65 49 69 51 75" />
    </svg>
  );
}

export default function Home() {
  return (
    <FitScreen>
    <div className="mx-auto max-w-[1440px] px-4 md:px-[6.67%]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efead8]/20 py-5 lg:h-[100px]">
        <a href="#" className="flex items-center gap-3">
          <i className="grid size-8 place-items-center rounded-full border border-[#efead8]/40 font-serif text-lg">MP</i>
          <span className="font-mono text-[11px] tracking-widest">MAYA PARK</span>
        </a>
        <nav className="order-last flex w-full gap-8 text-[#c3c8b4] lg:order-none lg:w-auto">
          <a href="#resume" className="border-b border-[#aebc8a] pb-0.5 font-bold text-white">Résumé</a>
          <a href="#work">Selected work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="/cv.pdf" download className="rounded-sm border border-[#efead8]/40 px-4 py-2.5 text-[13px] font-semibold">Download CV ↓</a>
      </header>

      <main className="mt-6 grid overflow-hidden rounded-md text-[#252c23] shadow-2xl lg:min-h-[817px] lg:grid-cols-[551fr_697fr]">
        <section className="flex flex-col bg-linear-to-r from-[#f0ebd9] from-95% to-[#dcd6c2] px-6 py-8 lg:px-12">
          <Running left="PERSONAL DOSSIER" right="01 / PROFILE" />
          <div className="mt-5 flex items-center justify-between">
            <h1 className="font-serif text-[72px] lg:text-[121px] leading-[.88]">Maya<br /><em>Park.</em></h1>
            <Seal />
          </div>
          <p className="mt-8 font-serif text-4xl text-[#4d5a40]">Product designer</p>
          <p className="mt-5 max-w-[370px] text-[15.5px] leading-relaxed text-[#454d3d]">I design digital products that make complex work feel straightforward, from the first sketch to the systems that keep them consistent.</p>
          <p className={`mt-6 ${mono}`}>● BROOKLYN, NY &nbsp;/&nbsp; OPEN TO REMOTE</p>

          <div id="work" className={`mt-10 border-t pt-4 ${line}`}>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-serif text-[34px]">Selected work</h2><span className={mono}>02 PROJECTS</span>
            </div>
            {work.map(([name, type, year, url], i) => (
              <a key={name} href={url} className={`group grid grid-cols-[27px_1fr_auto] items-center py-3 not-last:border-b ${line}`}>
                <span className={mono}>0{i + 1}</span>
                <span><b className="block text-[15px]">{name}</b><small className="text-[13px] text-[#56604a]">{type} &nbsp;/&nbsp; {year}</small></span>
                <span className="text-xl transition group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
              </a>
            ))}
          </div>
          <Folio n="01" />
        </section>

        <section id="resume" className="flex flex-col bg-linear-to-r from-[#e3decb] to-[#f7f3e6] to-5% px-6 py-8 lg:px-14">
          <Running left="CURRICULUM VITAE" right="02 / RÉSUMÉ" />
          <p className={`mt-8 ${mono}`}>01 / CAREER</p>
          <h2 className="mb-3 font-serif text-[57px] leading-tight">Experience</h2>
          {jobs.map(([dates, title, company, text]) => (
            <article key={title} className={`grid border-t pt-4 pb-3 sm:grid-cols-[153px_1fr] ${line}`}>
              <span className={`pt-1 ${mono}`}>{dates}</span>
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className={mono}>{company}</p>
                <p className="leading-5 text-[#454d3d]">{text}</p>
              </div>
            </article>
          ))}
          <div className={`mb-8 grid gap-8 border-t pt-5 sm:grid-cols-2 ${line}`}>
            <div>
              <p className={mono}>02 / EDUCATION</p>
              <h2 className="font-serif text-[33px]">Education</h2>
              <p className="font-bold">BFA, Communication Design</p>
              <p>Parsons School of Design · 2018</p>
            </div>
            <div>
              <p className={mono}>03 / PRACTICE</p>
              <h2 className="font-serif text-[33px]">Core skills</h2>
              <p>Product strategy, interaction design, design systems, and prototyping</p>
            </div>
          </div>
          <Folio n="02" className="text-right" />
        </section>
      </main>

      <footer id="contact" className="flex flex-wrap items-center justify-between gap-4 py-9 text-[#d3d6c4]">
        <div className="flex flex-wrap items-center gap-4">
          <em className="font-serif text-[28px] text-[#efead8]">Let’s talk.</em>
          <a href="mailto:maya@example.com">maya@example.com</a>
        </div>
        <div className="flex gap-6"><a href="#">LinkedIn ↗</a><a href="#">Are.na ↗</a></div>
      </footer>
    </div>
    </FitScreen>
  );
}