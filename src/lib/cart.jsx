import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useSite } from './site.jsx';

const KEY = 'star-kabab-cart';
const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const { menu } = useSite();
  const [quantities, setQuantities] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(quantities));
    } catch {
      // Private mode e storage off thakte pare, cart tokhon shudhu memory te thake.
    }
  }, [quantities]);

  const setQty = useCallback((id, qty) => {
    setQuantities((current) => {
      const next = { ...current };
      if (qty > 0) next[id] = Math.min(qty, 50);
      else delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => setQuantities({}), []);

  const value = useMemo(() => {
    // Menu theke muche fela ba unavailable dish cart e dhora hoy na.
    const lines = menu
      .flatMap((c) => c.items)
      .filter((i) => i.available && quantities[i.id] > 0)
      .map((i) => ({ ...i, qty: quantities[i.id] }));
    return {
      quantities,
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.price, 0),
      setQty,
      clear,
    };
  }, [menu, quantities, setQty, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
