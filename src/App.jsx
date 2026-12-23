import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NavContext } from './nav';
import MenuBar from './components/MenuBar';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import WorkView from './views/WorkView';
import BlogView from './views/BlogView';
import TechView from './views/TechView';

const VIEWS = { home: HomeView, about: AboutView, work: WorkView, blog: BlogView, tech: TechView };

const readLocation = () => {
  const page = window.location.pathname.replace(/^\/|\/$/g, '').toLowerCase();
  return { page: VIEWS[page] ? page : 'home', hash: window.location.hash.slice(1) };
};

export default function App() {
  const [route, setRoute] = useState(readLocation);

  const go = useCallback((page, hash = '') => {
    const url = (page === 'home' ? '/' : `/${page}`) + (hash ? `#${hash}` : '');
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState(null, '', url);
    }
    setRoute({ page, hash, moved: true });
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(readLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const target = route.hash && document.getElementById(route.hash);
    if (target) target.scrollIntoView();
    else if (route.moved) window.scrollTo(0, 0);
  }, [route]);

  const View = VIEWS[route.page];

  return (
    <MotionConfig reducedMotion="user">
      <NavContext.Provider value={go}>
        <MenuBar page={route.page} />
        <main key={route.page} className="page">
          <View />
        </main>
        <Footer />
      </NavContext.Provider>
    </MotionConfig>
  );
}
