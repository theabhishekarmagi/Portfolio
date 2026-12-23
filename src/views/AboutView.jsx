import React from 'react';
import { Go } from '../nav';
import { education, experience } from '../data/content';
import Cup from '../components/Cup';
import Gif from '../components/Gif';
import { Win } from '../components/Desk';
import { Socials } from '../components/Contact';
import { FineMeme, NameTag } from '../components/Memes';

export default function AboutView() {
  return (
    <>
      <header className="wrap about-head">
        <div className="portrait">
          <Win title="me.png"><div className="me"><img src="/assets/profile.png" alt="Magi Abhishekar" /></div></Win>
          <NameTag />
        </div>
        <div>
          <h1>magi abhishekar</h1>
          <p>Lead Software Engineer at Chaiomi<br />Backend & Distributed Systems<br />Hyderabad</p>
          <Socials />
          <a className="badge" href="https://www.figma.com/@theabhishekar" target="_blank" rel="noopener noreferrer">
            <img src="/assets/figma.svg" alt="" /> 2k+ subs on the Figma Community
          </a>
        </div>
      </header>

      <section className="wrap">
        <h2 className="h">work experience</h2>
        <div className="jobs">
          {experience.map((job) => {
            const win = (
              <Win key={job.company} title={`${job.company.toLowerCase().replace(/\s/g, '-')}.txt`} tint={job.tint}>
                <div className="co">
                  <img src={job.icon} alt="" />
                  <div>
                    <h3>{job.href ? <a href={job.href} target="_blank" rel="noopener noreferrer">{job.company}</a> : job.company}</h3>
                    <p>{job.meta}</p>
                  </div>
                  {job.current && <span className="now">current</span>}
                </div>
                {job.about && <p className="co-about">{job.about}</p>}
                {job.roles.map((r) => (
                  <div key={r.title} className="role">
                    <h4>{r.title}</h4>
                    <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                ))}
                {job.current && <div className="job-clip"><Gif name="coffee" /></div>}
              </Win>
            );
            if (!job.current) return win;
            return (
              <div key={job.company} className="current">
                {win}
                <div className="cup job-cup"><Cup /></div>
              </div>
            );
          })}
          <Win title="this-is-prod.png" className="tilt"><FineMeme /></Win>
        </div>
      </section>

      <section className="wrap">
        <h2 className="h">education</h2>
        <Win title="education">
          <ul className="files">
            {education.map((e) => (
              <li key={e.school}><div><h3>{e.school}</h3><p>{e.degree}</p></div><time>{e.period}</time></li>
            ))}
          </ul>
        </Win>
      </section>

      <section className="wrap">
        <h2 className="h">accomplishments</h2>
        <Win title="sih-2k24" tint="yellow">
          <div className="award">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <path d="M40 66L26 112l20-8 12 14 8-40zM80 66l14 46-20-8-12 14-8-40z" fill="#0B56E3" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="60" cy="46" r="38" fill="#ffd34e" stroke="#111" strokeWidth="3" /><circle cx="60" cy="46" r="27" fill="#fff" stroke="#111" strokeWidth="2.5" />
              <path d="M60 28l5.5 12 13 1.500-9.500 9 2.500 13L60 57l-11.500 6.500 2.500-13-9.500-9 13-1.500z" fill="#0B56E3" />
            </svg>
            <div>
              <h3>Smart India Hackathon finalist</h3>
              <p className="muted">SIH 2K24 · 2023 – 2024</p>
              <p>Proposed a parking booking system for public use in metropolitan cities, using public and private places in rush hours.</p>
            </div>
          </div>
        </Win>
      </section>
      <p className="wrap next">Want to see the builds? <Go to="work" className="link">Open my projects</Go></p>
    </>
  );
}
