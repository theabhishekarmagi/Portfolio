import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

let topZ = 10;

export const useMouse = () => {
  const [mouse, setMouse] = useState(() => window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches);
  useEffect(() => {
    const q = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const f = () => setMouse(q.matches);
    q.addEventListener('change', f);
    return () => q.removeEventListener('change', f);
  }, []);
  return mouse;
};

/** Anything you can pick up and move. Touch screens keep normal scrolling instead. */
export function Drag({ bounds, x, y, w, r = 0, className = '', delay = 0, children }) {
  const mouse = useMouse();
  const moved = useRef(false);
  const [z, setZ] = useState();
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);

  // Framer rescales dragged positions when the browser is resized, which scatters the
  // desktop. Once resizing settles, put everything back in its CSS position instead.
  useEffect(() => {
    let t, width = window.innerWidth;
    const reset = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      dx.jump(0);
      dy.jump(0);
    };
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(reset, 120);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
    };
  }, [dx, dy]);

  return (
    <motion.div
      className={`item ${className}`}
      style={{ '--x': x, '--y': y, '--w': w, zIndex: z, x: dx, y: dy }}
      initial={{ opacity: 0, scale: 0.85, rotate: r }}
      animate={{ opacity: 1, scale: 1, rotate: r }}
      exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
      drag={mouse}
      dragMomentum={false}
      dragElastic={0.08}
      dragConstraints={bounds}
      whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
      onPointerDown={() => {
        moved.current = false;
        setZ(++topZ);
      }}
      onDragStart={() => (moved.current = true)}
      onClickCapture={(e) => {
        // A drag that ends on a link should not follow it.
        if (moved.current) {
          e.preventDefault();
          e.stopPropagation();
          moved.current = false;
        }
      }}
    >
      {children}
    </motion.div>
  );
}

export function Win({ title, tint, onClose, className = '', children, ...rest }) {
  return (
    <div className={`win ${className}`} data-tint={tint} {...rest}>
      <div className="bar">
        <span className="lights">
          {onClose ? <button className="r" onClick={onClose} aria-label={`Close ${title}`} /> : <i className="r" />}
          <i className="y" />
          <i className="g" />
        </span>
        <span className="t">{title}</span>
      </div>
      <div className="body">{children}</div>
    </div>
  );
}

export const FolderIcon = () => (
  <svg viewBox="0 0 80 64" aria-hidden="true">
    <defs>
      <linearGradient id="fold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6fa3ff" />
        <stop offset="1" stopColor="#3573ee" />
      </linearGradient>
    </defs>
    <path d="M3 10a6 6 0 0 1 6-6h18c3 0 4 1 6 3l3 3h35a6 6 0 0 1 6 6v10H3z" fill="#2459c9" />
    <rect x="3" y="16" width="74" height="45" rx="6" fill="url(#fold)" />
    <path d="M8 17.5h64" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const TrashIcon = ({ full }) => (
  <svg viewBox="0 0 64 72" aria-hidden="true">
    {full && (
      <g stroke="#8b8b8b" strokeWidth="1.2">
        <path d="M16 18l6-12 11 5 2 9z" fill="#fff" />
        <path d="M32 18l4-14 12 6-1 10z" fill="#ffd34e" />
        <circle cx="29" cy="14" r="6" fill="#ff8f8f" />
      </g>
    )}
    <path d="M10 18h44l-5 46a5 5 0 0 1-5 4H20a5 5 0 0 1-5-4z" fill="#dcdfe4" stroke="#8d939c" strokeWidth="1.5" />
    <path d="M20 24l3 38M32 24v38M44 24l-3 38" stroke="#a5abb5" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="32" cy="18" rx="24" ry="4.5" fill={full ? 'none' : '#b8bec8'} stroke="#8d939c" strokeWidth="1.5" />
  </svg>
);
