import React, { createContext, useContext } from 'react';

export const NavContext = createContext(() => {});

/** In-app link: a real href, so open-in-new-tab and copy-link still work. */
export function Go({ to, hash = '', onClick, children, ...rest }) {
  const go = useContext(NavContext);
  const href = (to === 'home' ? '/' : `/${to}`) + (hash ? `#${hash}` : '');
  return (
    <a
      href={href}
      draggable={false}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(to, hash);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
