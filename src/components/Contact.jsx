import React from 'react';
import { EMAIL, LINKEDIN, socials } from '../data/content';
import { Win } from './Desk';

export default function Contact() {
  return (
    <section className="contact">
      <div className="wrap">
        <h2>let's make something</h2>
        <div className="pair">
          <Win title="work.eml">
            <h3>Need dev or design help for your company?</h3>
            <p>Tell me what you're building and where you're stuck.</p>
            <a className="btn blue" href={`mailto:${EMAIL}?subject=Dev/Design%20Help%20Inquiry`}>hire me</a>
          </Win>
          <Win title="hi.eml">
            <h3>Want to say hi?</h3>
            <p>Open source, Figma plugins, or just a good meme.</p>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">say hi</a>
          </Win>
        </div>
        <Socials />
      </div>
    </section>
  );
}

export const Socials = () => (
  <ul className="socials">
    {socials.map((s) => (
      <li key={s.name}>
        <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={s.name} data-tip={s.name}>
          <img src={s.icon} alt="" className="plate" style={{ '--pad': s.pad }} draggable={false} />
        </a>
      </li>
    ))}
  </ul>
);
