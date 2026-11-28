import { useSite } from '../lib/site.jsx';

export default function DemoNote({ what }) {
  const { restaurant } = useSite();
  if (!restaurant.isDemo) return null;
  return (
    <p className="notice">
      This is a demo site. Your {what} is saved on this website only and is not sent to Star Kabab.
      To reach the restaurant, call <a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>.
    </p>
  );
}
