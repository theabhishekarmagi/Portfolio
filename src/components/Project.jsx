import React, { useEffect, useRef } from 'react';
import { Lock } from 'lucide-react';
import Gif from './Gif';
import { Win } from './Desk';
import { Scene } from './Scenes';
import { FinalMeme, NopeYepMeme } from './Memes';

const MEMES = {
  gitlayer: ['before-gitlayer', <FinalMeme />],
  gitdesk: ['mfw-prod-is-down.gif', <Gif name="smash" />],
  drawio: ['why-i-built-it.png', <NopeYepMeme />],
};

/** A project's picture, meme, description and link. */
export function Project({ project: p, ...rest }) {
  const meme = MEMES[p.id];
  return (
    <article className="project" {...rest}>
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
}

/** The same project in a pop-up. The red button, Esc or a click outside closes it. */
export function ProjectPopup({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d.open) d.showModal();
  }, []);
  const close = () => dialog.current.close();
  return (
    <dialog ref={dialog} className="popup" aria-label={project.name} onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}>
      <Win title={project.name.toLowerCase()} onClose={close}>
        <Project project={project} />
      </Win>
    </dialog>
  );
}
