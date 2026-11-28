import { useCart } from '../lib/cart.jsx';

export default function AddButton({ dish }) {
  const { quantities, setQty } = useCart();
  const qty = quantities[dish.id] || 0;

  if (!dish.available) return <span className="sold-out">Not available</span>;
  if (!qty) {
    return (
      <button type="button" className="add" onClick={() => setQty(dish.id, 1)} aria-label={`Add ${dish.name}`}>
        Add
      </button>
    );
  }
  return (
    <div className="stepper" role="group" aria-label={`${dish.name} quantity`}>
      <button type="button" onClick={() => setQty(dish.id, qty - 1)} aria-label="Remove one">−</button>
      <output>{qty}</output>
      <button type="button" onClick={() => setQty(dish.id, qty + 1)} aria-label="Add one">+</button>
    </div>
  );
}
