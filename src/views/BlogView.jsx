import React from 'react';
import { BLOG_URL } from '../data/content';
import { Win } from '../components/Desk';
import { ButtonsMeme } from '../components/Memes';

export default function BlogView() {
  return (
    <section className="wrap blog">
      <div>
        <h1>notes to self, in public</h1>
        <p>Short, personal notes on what I'm learning while building, plus observations on the app and AI space, which I take inspiration from.</p>
        <a className="btn blue" href={BLOG_URL} target="_blank" rel="noopener noreferrer">read the blog</a>
        <p className="hint">opens in Notion</p>
      </div>
      <Win title="every-sunday.png" className="tilt">
        <ButtonsMeme a={['write the', 'blog post']} b={['redesign the', 'blog again']} />
      </Win>
    </section>
  );
}
