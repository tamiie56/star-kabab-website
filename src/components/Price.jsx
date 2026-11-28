import { taka } from '../lib/format.js';

export default function Price({ dish }) {
  return (
    <span className="price">
      {dish.from && <small>from </small>}
      {taka(dish.price)}
    </span>
  );
}
