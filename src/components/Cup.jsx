import React, { useRef } from 'react';

const WIGGLE = [0, -13, 11, -9, 7, -4, 2, 0].map((deg) => ({ transform: `rotate(${deg}deg)`, easing: 'ease-in-out' }));

/** The Chaiomi cup. It wiggles each time someone clicks it. */
export default function Cup() {
  const img = useRef(null);
  const wiggle = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    img.current.getAnimations().forEach((a) => a.cancel());
    img.current.animate(WIGGLE, { duration: 800 });
  };
  return (
    <button type="button" onClick={wiggle} aria-label="Wiggle the Chaiomi cup">
      <img ref={img} src="/assets/chaiomi_cup.png" alt="" draggable={false} />
    </button>
  );
}
