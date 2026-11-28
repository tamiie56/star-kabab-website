import { restaurant } from '../data/restaurant.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {restaurant.name}</p>
        {restaurant.isDemo && (
          <p>Demo design, not the official website. Information is collected from public listings.</p>
        )}
      </div>
    </footer>
  );
}
