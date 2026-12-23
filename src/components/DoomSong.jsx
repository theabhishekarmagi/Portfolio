import React, { useEffect, useRef } from 'react';
import { Pause, Play } from 'lucide-react';

/* "The End Of The World (From Avengers: Doomsday)" by SIENNA SPIRO. This is Apple Music's official
   30-second preview, streamed from Apple and shown with a link to the full song. */
const PREVIEW = 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cb/bf/58/cbbf5840-b758-398d-c29d-b1b3b7e62004/mzaf_10577828637010207610.plus.aac.p.m4a';
const FULL_SONG = 'https://music.apple.com/us/album/the-end-of-the-world-from-avengers-doomsday/6838484083?i=6838484084';

export default function DoomSong({ playing, onToggle, onStop }) {
  const box = useRef(null);
  const audio = useRef(null);
  const stop = useRef(onStop);
  stop.current = onStop;

  useEffect(() => {
    if (!playing) return;
    const a = audio.current;
    const win = box.current.closest('.item');
    a.currentTime = 0;
    a.play().catch((e) => {
      if (e.name !== 'AbortError') stop.current();
    });
    const outside = (e) => !win.contains(e.target) && stop.current();
    const escape = (e) => e.key === 'Escape' && stop.current();
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', escape);
    return () => {
      a.pause();
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('keydown', escape);
    };
  }, [playing]);

  return (
    <div ref={box}>
      <button type="button" className="photo" onClick={onToggle} aria-pressed={playing}
        aria-label={playing ? 'Stop the song and shrink the photo' : 'Enlarge the photo and play The End Of The World by SIENNA SPIRO'}>
        <img src="/assets/doom.png" alt="" draggable={false} />
        <span>{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</span>
      </button>
      {playing && (
        <a className="credit" href={FULL_SONG} target="_blank" rel="noopener noreferrer" draggable={false}>
          The End Of The World, SIENNA SPIRO <b>Apple Music ↗</b>
        </a>
      )}
      <audio ref={audio} src={PREVIEW} preload="none" onEnded={() => stop.current()} />
    </div>
  );
}
