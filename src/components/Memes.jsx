import React from 'react';

/* Original doodles in familiar meme formats. "Bit" is the little guy in all of them. */

const line = { fill: 'none', stroke: '#111', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function Bit({ x = 0, y = 0, s = 1, flip, mood = 'ok', children }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {children}
      <path d="M-34 52C-42 10-36-38 0-38S42 10 34 52Z" fill="#fff" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      {mood === 'ok' && (
        <>
          <circle cx="-10" cy="-8" r="4" /><circle cx="14" cy="-8" r="4" />
          <path d="M-8 8q10 8 20 0" {...line} />
        </>
      )}
      {mood === 'no' && (
        <>
          <path d="M-16-8h12M8-8h12M-8 10q8-7 18 0" {...line} />
        </>
      )}
      {mood === 'yes' && (
        <>
          <path d="M-16-6q6-8 12 0M8-6q6-8 12 0" {...line} />
          <path d="M-8 4h22q-2 13-11 13T-8 4z" fill="#111" />
        </>
      )}
      {mood === 'sweat' && (
        <>
          <circle cx="-10" cy="-8" r="7" fill="#fff" stroke="#111" strokeWidth="3" />
          <circle cx="14" cy="-8" r="7" fill="#fff" stroke="#111" strokeWidth="3" />
          <circle cx="-8" cy="-6" r="2.5" /><circle cx="12" cy="-6" r="2.5" />
          <path d="M-8 14q4-6 9 0t9 0" {...line} />
          <path d="M-27-24q-7 10 0 12t0-12zM30-30q-7 10 0 12t0-12z" fill="#58b7ff" stroke="#111" strokeWidth="2" />
        </>
      )}
    </g>
  );
}

const Cap = ({ x, y, size = 22, children, anchor = 'middle' }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} className="cap">{children}</text>
);

const Flame = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="flame">
    <path d="M0 0c-26 0-30-26-16-44 2 10 8 12 9 4C-9-54 0-66 8-78c0 20 22 30 22 54C30-8 18 0 0 0z" fill="#ff7a1a" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
    <path d="M2-3c-12 0-14-12-6-22 5 6 8 0 8-10 8 8 12 14 12 20S10-3 2-3z" fill="#ffd34e" />
  </g>
);

/* T-Works: liveness probes that restart hung processors */
export const FineMeme = () => (
  <svg viewBox="0 0 420 250" role="img" aria-label="Meme: a calm little character sips coffee in a burning server room and says: it's fine, the liveness probe will restart it">
    <rect width="420" height="250" fill="#ffe0a8" />
    <rect y="196" width="420" height="54" fill="#d99a5b" />
    {[24, 330].map((x) => (
      <g key={x}>
        <rect x={x} y="66" width="68" height="134" rx="5" fill="#3b4252" stroke="#111" strokeWidth="4" />
        {[80, 108, 136, 164].map((y) => (
          <g key={y}>
            <rect x={x + 9} y={y} width="50" height="18" rx="3" fill="#596377" />
            <circle cx={x + 50} cy={y + 9} r="3.5" fill="#ff4b4b" />
          </g>
        ))}
      </g>
    ))}
    <Flame x={56} y={70} s={0.9} /><Flame x={362} y={70} s={1.05} /><Flame x={112} y={204} s={0.75} /><Flame x={312} y={206} s={0.85} /><Flame x={20} y={214} s={0.7} /><Flame x={404} y={218} s={0.9} />
    <Bit x={196} y={162} s={0.95} />
    <path d="M228 176q16 2 22-8" {...line} />
    <path d="M244 148h24v18a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8zM268 152q10 0 8 8t-9 6" fill="#fff" stroke="#111" strokeWidth="3.5" />
    <path d="M251 140q-4-6 0-11M261 140q-4-6 0-11" {...line} strokeWidth="2.5" />
    <path d="M108 16h206a10 10 0 0 1 10 10v46a10 10 0 0 1-10 10h-88l-16 18-4-18h-98a10 10 0 0 1-10-10V26a10 10 0 0 1 10-10z" fill="#fff" stroke="#111" strokeWidth="3.5" />
    <Cap x={211} y={42} size={20}>it's fine. the liveness</Cap>
    <Cap x={211} y={66} size={20}>probe will restart it</Cap>
  </svg>
);

/* Draw.io → Figma */
export const NopeYepMeme = () => (
  <svg viewBox="0 0 420 360" role="img" aria-label="Meme: no to redrawing every box by hand, yes to importing the svg and going home">
    <rect width="170" height="180" fill="#ffb84d" /><rect y="180" width="170" height="180" fill="#ffd34e" />
    <rect x="170" width="250" height="360" fill="#fff" />
    <Bit x={74} y={108} mood="no" flip><path d="M-28 20q-24-6-26-34M-54-14l-8-10M-54-14l2-13M-54-14l9-9" {...line} /></Bit>
    <Bit x={72} y={290} mood="yes"><path d="M28 18q22-4 32-20M60-2l12-7" {...line} strokeWidth="5" /></Bit>
    <path d="M0 180h420M170 0v360" stroke="#111" strokeWidth="4" />
    <Cap x={295} y={72} size={25}>redrawing every</Cap><Cap x={295} y={102} size={25}>box in figma</Cap><Cap x={295} y={132} size={25}>by hand</Cap>
    <Cap x={295} y={252} size={25}>importing the</Cap><Cap x={295} y={282} size={25}>.svg and</Cap><Cap x={295} y={312} size={25}>going home</Cap>
  </svg>
);

/* Blog and tech: the hard choice */
export const ButtonsMeme = ({ a, b }) => (
  <svg viewBox="0 0 420 300" role="img" aria-label={`Meme: sweating over two buttons, "${a.join(' ')}" and "${b.join(' ')}"`}>
    <rect width="420" height="300" fill="#a9d3ff" />
    <path d="M0 176h420v124H0z" fill="#c9cdd6" stroke="#111" strokeWidth="4" />
    {[[118, a], [302, b]].map(([x, t]) => (
      <g key={x}>
        <rect x={x - 88} y="16" width="176" height="66" rx="6" fill="#fff" stroke="#111" strokeWidth="3.5" />
        {t.map((l, i) => <Cap key={l} x={x} y={(t.length === 1 ? 57 : 43) + i * 25} size={22}>{l}</Cap>)}
        <path d={`M${x} 82v20`} stroke="#111" strokeWidth="3" />
        <path d={`M${x - 40} 130v-10a40 18 0 0 1 80 0v10a40 18 0 0 1-80 0z`} fill="#b81f1f" stroke="#111" strokeWidth="3.5" />
        <ellipse cx={x} cy="120" rx="40" ry="18" fill="#ff5252" stroke="#111" strokeWidth="3.5" />
      </g>
    ))}
    <Bit x={210} y={234} s={1.15} mood="sweat"><path d="M-32 24q-22-8-26-44M32 24q22-8 26-44" {...line} strokeWidth="5" /></Bit>
  </svg>
);

/* Tech: heaviest objects in the universe */
export const HeavyMeme = () => {
  const items = [['sun', 58, 18, 15, '#ffd34e'], ['neutron star', 162, 40, 12, '#9fd0ff'], ['black hole', 268, 74, 14, '#111'], ['node_modules', 392, 150, 0, '']];
  return (
    <svg viewBox="0 0 470 260" role="img" aria-label="Meme: the heaviest objects in the universe are the sun, a neutron star, a black hole, and node_modules">
      <rect width="470" height="260" fill="#fff" />
      <Cap x={235} y={30} size={21}>heaviest objects in the universe</Cap>
      {[0, 9, 18].map((o) => (
        <path key={o} fill="none" stroke="#0B56E3" strokeOpacity={1 - o / 26} strokeWidth="2"
          d={`M0 ${80 + o}${items.map(([, x, d]) => ` H${x - 40}C${x - 18} ${80 + o} ${x - 16} ${80 + o + d} ${x} ${80 + o + d}S${x + 18} ${80 + o} ${x + 40} ${80 + o}`).join('')}H470`} />
      ))}
      {items.map(([n, x, d, r, f]) => (
        <g key={n}>
          {r ? <circle cx={x} cy={80 + d - r} r={r} fill={f} stroke="#111" strokeWidth="3" /> : (
            <g transform={`translate(${x - 18} ${80 + d - 30})`}><path d="M0 4h13l4 5h19v21H0z" fill="#3573ee" stroke="#111" strokeWidth="3" strokeLinejoin="round" /></g>
          )}
          <Cap x={x} y={r ? 68 - (d < r * 2 ? r * 2 - d : 0) + 0 : 68} size={16}>{n}</Cap>
        </g>
      ))}
    </svg>
  );
};

/* GitLayer: life before branches */
export const FinalMeme = () => (
  <div className="finals" role="img" aria-label="Meme: a folder of files named landing, landing-final, landing-final-v2, landing-FINAL-final and pls-use-this-one">
    {['landing.fig', 'landing-final.fig', 'landing-final-v2.fig', 'landing-FINAL-final.fig', 'pls-use-this-one.fig'].map((f, i) => (
      <div key={f} data-on={i === 4 || undefined}><b />{f}</div>
    ))}
  </div>
);

export const WorksSticker = () => (
  <svg viewBox="0 0 160 160" role="img" aria-label="Sticker: works on my machine, certified">
    <defs><path id="wm1" d="M80 80m-52 0a52 52 0 0 1 104 0" /><path id="wm2" d="M80 80m-62 0a62 62 0 0 0 124 0" /></defs>
    <path fill="#ffd34e" stroke="#fff" strokeWidth="5" strokeLinejoin="round"
      d={Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * Math.PI * 2, r = i % 2 ? 68 : 76;
        return `${i ? 'L' : 'M'}${(80 + r * Math.cos(a)).toFixed(1)} ${(80 + r * Math.sin(a)).toFixed(1)}`;
      }).join('') + 'Z'} />
    <circle cx="80" cy="80" r="42" fill="#fff" stroke="#111" strokeWidth="2.5" />
    <text className="cap" fontSize="18"><textPath href="#wm1" startOffset="50%" textAnchor="middle">works on my</textPath></text>
    <text className="cap" fontSize="18"><textPath href="#wm2" startOffset="50%" textAnchor="middle">machine</textPath></text>
    <path d="M60 80l14 15 28-32" fill="none" stroke="#0B56E3" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const NameTag = () => (
  <div className="nametag"><b>HELLO</b><span>my name is</span><em>Magi</em></div>
);
