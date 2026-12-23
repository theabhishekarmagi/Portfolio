import React from 'react';
import { appTools, lifeTools } from '../data/content';
import { Win } from '../components/Desk';
import { HeavyMeme } from '../components/Memes';

const Tools = ({ list }) => (
  <ul className="tools">
    {list.map((t) => (
      <li key={t.name}>
        <a href={t.link} target="_blank" rel="noopener noreferrer">
          <img src={t.icon} alt="" />
          <span><b>{t.name}</b>{t.desc}</span>
        </a>
      </li>
    ))}
  </ul>
);

export default function TechView() {
  return (
    <>
      <header className="wrap head">
        <h1>what's in my dock</h1>
        <p>The tools and services I use to build my projects and power them.</p>
      </header>
      <section className="wrap tech">
        <div>
          <h2 className="h">things that power my life</h2>
          <Win title="life" tint="blue"><Tools list={lifeTools} /></Win>
        </div>
        <Win title="science.png" className="tilt"><HeavyMeme /></Win>
      </section>
      <section className="wrap">
        <h2 className="h">things that power my apps</h2>
        <Win title="apps"><Tools list={appTools} /></Win>
      </section>
    </>
  );
}
