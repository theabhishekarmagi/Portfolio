import React from 'react';
import { Lock } from 'lucide-react';

/* One small working picture per project, used on the home and work pages. */

const Txt = (p) => <text fontFamily="Inter, sans-serif" fontSize="12" fill="#333" {...p} />;

function GitLayer() {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label="A Figma canvas with a branch that splits from main, takes two commits and merges back">
      <rect width="480" height="300" fill="#1f1f24" />
      <rect width="480" height="300" fill="url(#dots)" />
      <defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".1" /></pattern></defs>
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M40 210H440" stroke="#6b8cff" />
        <path className="draw" pathLength="1" d="M110 210C150 210 140 110 190 110H300C350 110 340 210 380 210" stroke="#b57bff" />
      </g>
      {[[60, 210, '#6b8cff'], [110, 210, '#6b8cff'], [240, 210, '#6b8cff'], [200, 110, '#b57bff'], [290, 110, '#b57bff']].map(([x, y, c]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="10" fill="#1f1f24" stroke={c} strokeWidth="5" />
      ))}
      <circle className="pulse" cx="380" cy="210" r="13" fill="#ff8a4c" />
      <g>
        <rect x="170" y="42" width="60" height="42" rx="5" fill="#fff" /><rect x="177" y="49" width="46" height="8" rx="2" fill="#6b8cff" /><rect x="177" y="62" width="30" height="5" rx="2" fill="#ccd" /><rect x="177" y="71" width="20" height="7" rx="3" fill="#b9c4de" />
        <rect x="260" y="42" width="60" height="42" rx="5" fill="#fff" /><rect x="267" y="49" width="46" height="8" rx="2" fill="#b57bff" /><rect x="267" y="62" width="30" height="5" rx="2" fill="#ccd" /><rect x="267" y="71" width="26" height="7" rx="3" fill="#ff8a4c" />
      </g>
      <Txt x="40" y="246" fill="#9db1ff" fontSize="14">main</Txt>
      <Txt x="338" y="106" fill="#d2b0ff" fontSize="14">new-button</Txt>
      <Txt x="380" y="246" fill="#ffb48e" fontSize="14" textAnchor="middle">merged</Txt>
    </svg>
  );
}

function DrawIo() {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label="A flowchart on the left becomes editable Figma layers on the right">
      <rect width="230" height="300" fill="#fff" /><rect x="230" width="250" height="300" fill="#e9e9ec" />
      <path d="M230 0v300" stroke="#cfcfd4" />
      <Txt x="16" y="26" fill="#777">diagram.svg</Txt><Txt x="246" y="26" fill="#777">figma</Txt>
      <g stroke="#333" strokeWidth="1.5" fill="none">
        <path d="M112 90v34M112 178v38M160 151h20v-80h-26" />
        <rect x="70" y="54" width="84" height="36" rx="4" fill="#dae8fc" stroke="#6c8ebf" />
        <path d="M112 124l48 27-48 27-48-27z" fill="#fff2cc" stroke="#d6b656" />
        <rect x="70" y="216" width="84" height="36" rx="18" fill="#d5e8d4" stroke="#82b366" />
      </g>
      <Txt x="112" y="77" textAnchor="middle">start</Txt><Txt x="112" y="155" textAnchor="middle">ready?</Txt><Txt x="112" y="239" textAnchor="middle">ship it</Txt>
      <g stroke="#333" strokeWidth="1.5" fill="none">
        <path d="M350 90v34M350 178v38" />
        <rect x="308" y="54" width="84" height="36" rx="4" fill="#6b8cff" stroke="none" />
        <path d="M350 124l48 27-48 27-48-27z" fill="#ffd34e" stroke="none" />
      </g>
      <Txt x="350" y="77" textAnchor="middle" fill="#fff">start</Txt><Txt x="350" y="155" textAnchor="middle">ready?</Txt>
      <g className="nudge">
        <rect x="308" y="216" width="84" height="36" rx="18" fill="#111" /><Txt x="350" y="239" textAnchor="middle" fill="#fff">ship it</Txt>
        <rect x="304" y="212" width="92" height="44" fill="none" stroke="#0d99ff" strokeWidth="1.5" />
        {[[304, 212], [396, 212], [304, 256], [396, 256]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" fill="#fff" stroke="#0d99ff" strokeWidth="1.5" />)}
        <path d="M388 244l6 24 6-9 11-2z" fill="#111" stroke="#fff" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

function GitDesk() {
  return (
    <div className="gd" role="img" aria-label="A file browser storing folders and photos in the user's own GitHub account">
      <aside><b>GitDesk</b><span data-on>all files</span><span>photos</span><span>documents</span><small>stored in your own github</small></aside>
      <div>
        {[['photos', '#3573ee'], ['resume.pdf', '#ff6b5e'], ['notes.md', '#8a8f99'], ['designs', '#3573ee'], ['trip.jpg', '#35b37e'], ['invoice.pdf', '#ff6b5e']].map(([n, c]) => (
          <figure key={n}><i style={{ background: c }} data-f={!n.includes('.') || undefined} /><figcaption>{n}</figcaption></figure>
        ))}
        <p><span>trip.jpg</span><u><i /></u></p>
      </div>
    </div>
  );
}

function TWorks() {
  return (
    <div className="tw" role="img" aria-label="An abstract board of workflow columns, with a lock because the project is internal">
      {['#3573ee', '#ffb84d', '#35b37e'].map((c, i) => (
        <div key={c}>
          <b style={{ background: c }} />
          {Array.from({ length: 4 - i }, (_, k) => <p key={k}><i style={{ width: `${80 - k * 14}%` }} /><i style={{ width: `${45 + k * 9}%` }} /></p>)}
        </div>
      ))}
      <span><Lock size={15} aria-hidden="true" /> internal use only</span>
    </div>
  );
}

function Dsr() {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label="An idea card with a light bulb receiving review comments">
      <rect width="480" height="300" fill="#fbe3d3" />
      <rect x="60" y="40" width="200" height="220" rx="10" fill="#fff" stroke="#111" strokeWidth="2" />
      <rect x="60" y="40" width="200" height="100" rx="10" fill="#f0692e" stroke="#111" strokeWidth="2" />
      <path d="M160 56c-20 0-30 16-26 32 3 10 12 13 12 24h28c0-11 9-14 12-24 4-16-6-32-26-32z" fill="#fff" stroke="#111" strokeWidth="3" /><path d="M148 120h24M152 128h16" stroke="#111" strokeWidth="4" strokeLinecap="round" />
      <g fill="#ddd"><rect x="80" y="160" width="140" height="12" rx="6" fill="#333" /><rect x="80" y="184" width="160" height="8" rx="4" /><rect x="80" y="200" width="150" height="8" rx="4" /><rect x="80" y="216" width="110" height="8" rx="4" /></g>
      {[[230, 74, 'have you tried…'], [270, 134, 'love this idea'], [240, 194, 'add a journal entry']].map(([x, y, t], i) => (
        <g key={t}><rect x={x} y={y} width={t.length * 7.6 + 48} height="40" rx="20" fill={i === 1 ? '#111' : '#fff'} stroke="#111" strokeWidth="2" /><circle cx={x + 20} cy={y + 20} r="10" fill={['#6b8cff', '#ffd34e', '#35b37e'][i]} /><Txt x={x + 38} y={y + 25} fontSize="14" fill={i === 1 ? '#fff' : '#111'}>{t}</Txt></g>
      ))}
    </svg>
  );
}

const SCENES = { gitlayer: GitLayer, drawio: DrawIo, gitdesk: GitDesk, tworks: TWorks, dsr: Dsr };
export const Scene = ({ id }) => { const S = SCENES[id]; return <S />; };
