import React from 'react';
import { Go } from '../nav';
import { projects } from '../data/content';
import { Project } from '../components/Project';

export default function WorkView() {
  return (
    <>
      <header className="wrap head">
        <h1>projects i've built</h1>
        <p>Figma plugins, a private cloud drive, and a few systems that run behind closed doors.</p>
      </header>
      <div className="wrap projects">
        {projects.map((p) => <Project key={p.id} id={p.id} project={p} />)}
      </div>
      <p className="wrap next">Curious about my tech stack? <Go to="tech" className="link">Take a look</Go></p>
    </>
  );
}
