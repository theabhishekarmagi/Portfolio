import React, { useEffect, useState } from 'react';
import { BatteryMedium, Wifi } from 'lucide-react';
import { Go } from '../nav';
import { LINKEDIN } from '../data/content';

const LINKS = ['about', 'work', 'blog', 'tech'];
const clock = () =>
  new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' });

export default function MenuBar({ page }) {
  const [time, setTime] = useState(clock);
  useEffect(() => {
    const t = setInterval(() => setTime(clock()), 10000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="menubar">
      <nav aria-label="Main">
        <Go to="home" className="brand" aria-current={page === 'home' ? 'page' : undefined}>
          magi
        </Go>
        {LINKS.map((l) => (
          <Go key={l} to={l} aria-current={page === l ? 'page' : undefined}>
            {l}
          </Go>
        ))}
      </nav>
      <div className="status">
        <Wifi size={15} aria-hidden="true" />
        <BatteryMedium size={19} aria-hidden="true" />
        <span className="clock" title="My local time in Hyderabad">HYD {time}</span>
        <a className="hi" href={LINKEDIN} target="_blank" rel="noopener noreferrer">say hi</a>
      </div>
    </header>
  );
}
