import { highlights } from '../data/menu.js';

export default function Highlights() {
  return (
    <section className="section">
      <div className="wrap">
        <h2>What to order first</h2>
        <ul className="dishes">
          {highlights.map((dish) => (
            <li key={dish.name}>
              <p className="dish-bn" lang="bn">{dish.bn}</p>
              <h3>{dish.name}</h3>
              <p>{dish.note}</p>
              <p className="dish-price">
                {dish.from && <small>from </small>}৳{dish.price}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
