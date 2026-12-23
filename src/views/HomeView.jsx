import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Go } from '../nav';
import { projects, socials, LINKEDIN } from '../data/content';
import { Drag, FolderIcon, TrashIcon, useMouse, Win } from '../components/Desk';
import { FineMeme, NameTag, WorksSticker } from '../components/Memes';
import { Scene } from '../components/Scenes';
import Gif from '../components/Gif';
import Cup from '../components/Cup';
import DoomSong from '../components/DoomSong';
import { ProjectPopup } from '../components/Project';
import Contact from '../components/Contact';

const GITLAYER = projects.find((p) => p.id === 'gitlayer');
const DOOM = "yes i'm MCU fan";

const WINDOWS = [
  { id: 'me.png', x: '4%', y: '54px', w: '196px', body: <div className="me"><img src="/assets/profile.png" alt="Magi Abhishekar" draggable={false} /></div> },
  { id: GITLAYER.file, x: 'calc(97.5% - 290px)', y: '54px', w: '290px', cls: 'wide-only' },
  { id: DOOM, x: 'calc(50% - 105px)', y: '56px', w: '210px' },
  { id: 'this-is-prod.png', x: '36.5%', y: '486px', w: '330px', cls: 'big', body: <FineMeme /> },
];

const FOLDERS = [
  { to: 'about', x: '25%', y: '330px' },
  { to: 'work', x: '69%', y: '330px' },
  { to: 'blog', x: '27%', y: '560px' },
  { to: 'tech', x: '69.5%', y: '590px' },
];

export default function HomeView() {
  const desk = useRef(null);
  const mouse = useMouse();
  const [closed, setClosed] = useState([]);
  const [song, setSong] = useState(false);
  const [popup, setPopup] = useState(false);
  const gitlayer = (
    <button type="button" className="opens" onClick={() => setPopup(true)} aria-haspopup="dialog" aria-label="Open GitLayer details">
      <Scene id="gitlayer" />
    </button>
  );
  const close = (id) => {
    if (id === DOOM) setSong(false);
    setClosed((c) => [...c, id]);
  };

  return (
    <>
      <section className="hero" ref={desk}>
        <div className="intro">
          <h1>magi abhishekar</h1>
          <p>a solo developer who builds products, design systems and productivity apps</p>
          <div className="btns">
            <Go to="work" className="btn blue">see my work</Go>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">say hi</a>
          </div>
        </div>

        <div className="desk">
          <AnimatePresence>
            {WINDOWS.filter((w) => !closed.includes(w.id)).map((w, i) => (
              <Drag key={w.id} bounds={desk} x={w.x} y={w.y} w={w.w} className={w.id === DOOM ? `doom ${song ? 'playing' : ''}` : w.cls} delay={i * 0.05}>
                <Win title={w.id} tint={w.tint} onClose={mouse ? () => close(w.id) : undefined}>
                  {w.id === DOOM && <DoomSong playing={song} onToggle={() => setSong((v) => !v)} onStop={() => setSong(false)} />}
                  {w.id === GITLAYER.file && gitlayer}
                  {w.body}
                </Win>
              </Drag>
            ))}
          </AnimatePresence>
          {FOLDERS.map((f, i) => (
            <Drag key={f.to} bounds={desk} x={f.x} y={f.y} w="76px" className="folder" delay={0.2 + i * 0.05}>
              <Go to={f.to}><FolderIcon />{f.to}</Go>
            </Drag>
          ))}
          <Drag bounds={desk} x="21.5%" y="72px" w="128px" r={-7} className="wide-only" delay={0.3}><NameTag /></Drag>
          <Drag bounds={desk} x="62%" y="84px" w="124px" r={10} className="wide-only" delay={0.35}><WorksSticker /></Drag>
          <Drag bounds={desk} x="18.5%" y="216px" w="auto" r={-5} className="kao wide-only" delay={0.4}>(╯°□°)╯︵ ┻━┻</Drag>
          <Drag bounds={desk} x="7%" y="500px" w="210px" className="gif" delay={0.4}><Gif name="technology" /></Drag>
          <Drag bounds={desk} x="80%" y="470px" w="190px" className="gif" delay={0.45}><Gif name="typing" /></Drag>
          <Drag bounds={desk} x="62.6%" y="548px" w="66px" className="cup" delay={0.5}><Cup /></Drag>
          <Drag bounds={desk} x="7%" y="360px" w="62px" className="folder wide-only" delay={0.45}>
            <button onClick={() => setClosed([])} aria-label={closed.length ? `Restore ${closed.length} closed windows` : 'Trash is empty'}>
              <TrashIcon full={closed.length > 0} />
              {closed.length ? 'put back' : 'trash'}
            </button>
          </Drag>
        </div>

        <nav className="dock" aria-label="Projects and profiles">
          {projects.map((p) => (
            <Go key={p.id} to="work" hash={p.id} aria-label={p.name} data-tip={p.name}><img src={p.icon} alt="" draggable={false} /></Go>
          ))}
          <hr />
          {socials.map((s) => (
            <a key={s.name} href={s.href} aria-label={s.name} data-tip={s.name} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              <img src={s.icon} alt="" className="plate" style={{ '--pad': s.pad }} draggable={false} />
            </a>
          ))}
        </nav>
      </section>

      <section className="wrap rows">
        {projects.filter((p) => !p.private).map((p) => (
          <article key={p.id} className="row">
            <Win title={p.file}>{p === GITLAYER ? gitlayer : <Scene id={p.id} />}</Win>
            <div>
              <img src={p.icon} alt="" className="appicon" />
              <h2>{p.name}</h2>
              <p>{p.tagline}</p>
              <Go to="work" hash={p.id} className="link">read more</Go>
            </div>
          </article>
        ))}
      </section>

      <section className="wrap note-sec">
        <img src="/assets/meme_cat.png" alt="" className="m-cat" draggable={false} />
        <img src="/assets/meme_moai.png" alt="" className="m-moai" draggable={false} />
        <Win title="notes" tint="yellow" className="note">
          <p>i'm a solo developer. i build products and design systems.</p>
          <p>i love open source projects, and i like to build productivity apps.</p>
          <div className="sign"><img src="/assets/profile.png" alt="" /><span>Magi Abhishekar<br /><small>Hyderabad</small></span><em>magi</em></div>
        </Win>
        <Go to="about" className="btn">check my work history</Go>
      </section>

      <Contact />
      {popup && <ProjectPopup project={GITLAYER} onClose={() => setPopup(false)} />}
    </>
  );
}
