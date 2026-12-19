import { line, mono, body } from '@/components/ui/styles';
import Row from '@/components/ui/Row';
import Title from '@/components/ui/Title';
import { jobs } from '@/data/jobs';
import { profile, skills } from '@/data/profile';
import type { Spread } from '@/types';

export default function resume(): Spread {
  return {
    left: (
      <>
        <Row top a="PERSONAL DOSSIER" b="01 / PROFILE" />
        <Title a={profile.first} b={profile.last} />
        <p className="mt-5 text-2xl text-[#4d5a40]">{profile.role}</p>
        <p className={`mt-4 max-w-[430px] text-[14.5px] ${body}`}>
          {profile.about}
        </p>
        <p className={`mt-4 ${mono}`}>● {profile.location.toUpperCase()}</p>
        <div className={`mt-6 border-t pt-4 ${line}`}>
          <h2 className="text-[34px] leading-tight">Skills</h2>
          <div className="mt-2 grid gap-x-8 gap-y-3 text-[13.5px] leading-5 sm:grid-cols-2">
            {skills.map(([k, v]) => (
              <p key={k}>
                <b className={`block ${mono}`}>{k.toUpperCase()}</b>
                {v}
              </p>
            ))}
          </div>
        </div>
        <p className={`mt-6 ${mono}`}>
          LANGUAGES: {profile.languages.toUpperCase()}
        </p>
        <Row a="01" b="" />
      </>
    ),
    right: (
      <>
        <Row top a="CURRICULUM VITAE" b="02 / RESUME" />
        <h2 className="mt-4 mb-2 text-[34px] leading-tight">Experience</h2>
        {jobs.map(([date, title, company, text]) => (
          <article
            key={company}
            className={`grid border-t py-2.5 sm:grid-cols-[153px_1fr] ${line}`}
          >
            <span className={mono}>{date}</span>
            <div>
              <h3 className="text-[17px] font-bold">{title}</h3>
              <p className={mono}>{company}</p>
              <p className="text-[13.5px] leading-5">{text}</p>
            </div>
          </article>
        ))}
        <Row a="" b="02" />
      </>
    ),
  };
}
