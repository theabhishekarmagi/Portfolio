import React from 'react';
import { Go } from '../nav';
import { socials } from '../data/content';

// "magi" written on a contribution graph, eight squares tall.
const ROWS = [
  '.....................#',
  '......................',
  '####....###....####..#',
  '#.#.#......#..#...#..#',
  '#.#.#...####..#...#..#',
  '#.#.#..#...#...####..#',
  '#.#.#...####......#..#',
  '...............###....',
];
const COLS = 38;
const shade = (r, c) => (r * 7 + c * 13 + r * c * 3) % 11;

export default function Footer() {
  const pad = Math.floor((COLS - ROWS[0].length) / 2);
  return (
    <footer className="footer wrap">
      <div className="graph" style={{ '--cols': COLS }} aria-hidden="true">
        {ROWS.flatMap((row, r) =>
          Array.from({ length: COLS }, (_, c) => {
            const on = row[c - pad] === '#';
            const s = shade(r, c);
            return <i key={`${r}-${c}`} data-l={on ? (s % 3 ? 4 : 3) : s === 0 ? 1 : 0} />;
          }),
        )}
      </div>
      <div className="foot">
        <p>Magi Abhishekar, Hyderabad</p>
        <nav aria-label="Footer">
          {['about', 'work', 'blog', 'tech'].map((l) => (
            <Go key={l} to={l}>{l}</Go>
          ))}
          {socials.map((s) => (
            <a key={s.name} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              {s.name.toLowerCase()}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
