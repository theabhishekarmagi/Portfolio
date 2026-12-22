import React from 'react';

/* Real GIFs, loaded straight from GIPHY as animated WebP. GIPHY's iframe player is much heavier
   and sometimes stays blank, so it isn't used. */
const GIFS = {
  technology: { id: 'CTX0ivSQbI78A', w: 480, h: 356, title: 'Patrick shows SpongeBob a computer: "We have technology"' },
  typing: { id: '7NoNw4pMNTvgc', w: 480, h: 480, title: 'A cat typing on a laptop' },
  smash: { id: '4no7ul3pa571e', w: 400, h: 296, title: 'Patrick loses patience with the computer' },
  coffee: { id: 'XiARsn3dblxsbkNNIK', w: 480, h: 384, title: 'Patrick having a hot drink in the morning' },
};

export default function Gif({ name }) {
  const g = GIFS[name];
  return <img className="gif-frame" src={`https://media.giphy.com/media/${g.id}/giphy.webp`} alt={g.title} width={g.w} height={g.h} draggable={false} />;
}
