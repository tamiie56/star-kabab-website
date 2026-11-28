import { useEffect, useState } from 'react';
import { useSite } from '../lib/site.jsx';

function dhakaMinutes() {
  const [h, m] = new Date()
    .toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hourCycle: 'h23' })
    .split(':')
    .map(Number);
  return h * 60 + m;
}

export default function OpenStatus() {
  const { restaurant } = useSite();
  const [now, setNow] = useState(dhakaMinutes);

  useEffect(() => {
    const timer = setInterval(() => setNow(dhakaMinutes()), 30000);
    return () => clearInterval(timer);
  }, []);

  const isOpen = now >= restaurant.opens && now < restaurant.closes;

  return <span className={isOpen ? 'status is-open' : 'status'}>{isOpen ? 'Open now' : 'Closed now'}</span>;
}
