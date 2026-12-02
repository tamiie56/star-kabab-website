import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import BackgroundVideo, { videoAllowed } from './BackgroundVideo.jsx';
import Embers from './Embers.jsx';

export default function Footer() {
  const { restaurant } = useSite();
  const fire = videoAllowed();
  return (
    <footer className={fire ? 'footer has-fire' : 'footer'}>
      {fire && (
        <div className="footer-fire" aria-hidden="true">
          <BackgroundVideo name="biryani" slot="footer" />
        </div>
      )}
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src="/logo-mark-white.png" alt="" width="72" height="72" loading="lazy" />
          <p className="footer-brand">{restaurant.name}</p>
          <p lang="bn">{restaurant.nameBn}</p>
        </div>
        <div>
          <h2>Banani</h2>
          <p>{restaurant.address}</p>
          <p><a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a></p>
        </div>
        <div>
          <h2>Hours</h2>
          <p>Every day<br />{restaurant.hoursLabel}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <Link to="/menu">Menu</Link>
          <Link to="/reserve">Reserve a table</Link>
          <Link to="/branches">Branches</Link>
          <a href={restaurant.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>
        </nav>
      </div>
      <svg className="footer-svg" aria-hidden="true" focusable="false">
        <filter id="flame" x="-4%" y="-30%" width="108%" height="160%" colorInterpolationFilters="sRGB">
          {/* 1) lekhar dhar kapa kapa */}
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="2" seed="4" result="warp">
            <animate attributeName="baseFrequency" dur="7s" values="0.012 0.04;0.017 0.055;0.012 0.04" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="16" xChannelSelector="R" yChannelSelector="G" result="shape" />
          {/* 2) bhitore chalu agun er texture (holud-komola) */}
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.07" numOctaves="4" seed="9" result="tex">
            <animate attributeName="baseFrequency" dur="5s" values="0.018 0.07;0.024 0.09;0.018 0.07" repeatCount="indefinite" />
          </feTurbulence>
          <feColorMatrix in="tex" type="matrix" values="0 0 0 0 1  1.6 0 0 0 0.12  0 0 0 0 0  0 0 0 0 1" result="fire" />
          <feComposite in="fire" in2="shape" operator="in" result="fill" />
          {/* 3) dhar e ujjol holud rekha */}
          <feMorphology in="shape" operator="erode" radius="3" result="inner" />
          <feComposite in="shape" in2="inner" operator="out" result="rimAlpha" />
          <feFlood floodColor="#fff07a" />
          <feComposite in2="rimAlpha" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="fill" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
      </svg>
      <div className="footer-wordbox" aria-hidden="true">
        <span className="wisps">
          {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
        <p className="footer-word" lang="bn">স্টার কাবাব</p>
      </div>
      <Embers />
      <div className="wrap footer-base">
        <p className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <span aria-hidden="true">/</span>
          <Link to="/terms">Terms &amp; Condition</Link>
        </p>
        <p>© {new Date().getFullYear()} Reserved by {restaurant.name}.</p>
        <p>System Design &amp; Developed By : <b>Reganto IT Solution</b></p>
      </div>
    </footer>
  );
}
