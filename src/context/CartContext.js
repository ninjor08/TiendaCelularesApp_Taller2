import React, { createContext, useContext, useMemo, useReducer } from 'react';

const CartContext = createContext(null);
const initialState = { items: [] }; // {id, name, price, qty}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find(i => i.id === action.payload.id);
      const items = exists
        ? state.items.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i)
        : [...state.items, { ...action.payload, qty: 1 }];
      return { ...state, items };
    }
    case 'INC': {
      const items = state.items.map(i => i.id === action.payload ? { ...i, qty: i.qty + 1 } : i);
      return { ...state, items };
    }
    case 'DEC': {
      const items = state.items
        .map(i => i.id === action.payload ? { ...i, qty: Math.max(1, i.qty - 1) } : i)
        .filter(i => i.qty > 0);
      return { ...state, items };
    }
    case 'REMOVE': {
      const items = state.items.filter(i => i.id !== action.payload);
      return { ...state, items };
    }
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const total = useMemo(() => state.items.reduce((acc, i) => acc + i.price * i.qty, 0), [state.items]);

  const value = useMemo(() => ({
    items: state.items,
    total,
    add: (product) => dispatch({ type: 'ADD', payload: product }),
    inc: (id) => dispatch({ type: 'INC', payload: id }),
    dec: (id) => dispatch({ type: 'DEC', payload: id }),
    remove: (id) => dispatch({ type: 'REMOVE', payload: id }),
    clear: () => dispatch({ type: 'CLEAR' }),
  }), [state.items, total]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
