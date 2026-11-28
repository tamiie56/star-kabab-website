import { useEffect, useState } from 'react';
import { restaurant } from '../data/restaurant.js';

function dhakaMinutes() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return get('hour') * 60 + get('minute');
}

export default function OpenStatus() {
  const [now, setNow] = useState(dhakaMinutes);

  useEffect(() => {
    const timer = setInterval(() => setNow(dhakaMinutes()), 30000);
    return () => clearInterval(timer);
  }, []);

  const isOpen = now >= restaurant.opens && now < restaurant.closes;

  return (
    <p className={isOpen ? 'status is-open' : 'status'}>
      <strong>{isOpen ? 'Open now' : 'Closed now'}</strong> Banani branch, daily {restaurant.hoursLabel}
    </p>
  );
}
