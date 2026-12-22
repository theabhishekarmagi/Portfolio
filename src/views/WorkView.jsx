import React from 'react';
import { Lock } from 'lucide-react';
import { Go } from '../nav';
import { projects } from '../data/content';
import Gif from '../components/Gif';
import { Win } from '../components/Desk';
import { Scene } from '../components/Scenes';
import { FinalMeme, NopeYepMeme } from '../components/Memes';

const MEMES = {
  gitlayer: ['before-gitlayer', <FinalMeme />],
  gitdesk: ['mfw-prod-is-down.gif', <Gif name="smash" />],
  drawio: ['why-i-built-it.png', <NopeYepMeme />],
};

export default function WorkView() {
  return (
    <>
      <header className="wrap head">
        <h1>projects i've built</h1>
        <p>Figma plugins, a private cloud drive, and a few systems that run behind closed doors.</p>
      </header>
      <div className="wrap projects">
        {projects.map((p) => {
          const meme = MEMES[p.id];
          return (
            <article key={p.id} id={p.id} className="project">
              <div className="shot">
                <Win title={p.file}><Scene id={p.id} /></Win>
                {meme && <Win title={meme[0]} className="pinned">{meme[1]}</Win>}
              </div>
              <div className="about-p">
                <img src={p.icon} alt="" className="appicon" />
                <h2>{p.name}</h2>
                <p className="lead">{p.tagline}</p>
                {p.body.map((b) => <p key={b}>{b}</p>)}
                {p.private ? (
                  <p className="locked"><Lock size={15} aria-hidden="true" /> Strictly for internal use, so it can't be shared outside the organization.</p>
                ) : (
                  <a className="btn blue" href={p.href} target="_blank" rel="noopener noreferrer">{p.cta}</a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="wrap next">Curious about my tech stack? <Go to="tech" className="link">Take a look</Go></p>
    </>
  );
}
