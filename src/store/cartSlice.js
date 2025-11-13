import { createSlice } from '@reduxjs/toolkit';

const initialState = { items: [], totalQuantity: 0, totalAmount: 0 };

const calc = (items) =>
  items.reduce((t, i) => {
    t.totalQuantity += i.quantity;
    t.totalAmount += i.price * i.quantity;
    return t;
  }, { totalQuantity: 0, totalAmount: 0 });

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (s, a) => {
      const newItem = a.payload;
      const existing = s.items.find(i => i.id === newItem.id);
      if (existing) existing.quantity++;
      else s.items.push({ ...newItem, quantity: 1 });
      Object.assign(s, calc(s.items));
    },
    removeFromCart: (s, a) => {
      s.items = s.items.filter(i => i.id !== a.payload);
      Object.assign(s, calc(s.items));
    },
    increaseQuantity: (s, a) => {
      const i = s.items.find(i => i.id === a.payload);
      if (i) { i.quantity++; Object.assign(s, calc(s.items)); }
    },
    decreaseQuantity: (s, a) => {
      const i = s.items.find(i => i.id === a.payload);
      if (i) {
        if (i.quantity === 1) s.items = s.items.filter(x => x.id !== i.id);
        else i.quantity--;
        Object.assign(s, calc(s.items));
      }
    },
    clearCart: (s) => Object.assign(s, initialState),
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export const selectCartItems = (s) => s.cart.items;
export const selectCartTotalQuantity = (s) => s.cart.totalQuantity;
export const selectCartTotalAmount = (s) => s.cart.totalAmount;
export const selectIsCartEmpty = (s) => s.cart.items.length === 0;
export const selectItemQuantity = (s, id) => s.cart.items.find(i => i.id === id)?.quantity || 0;
export const selectIsInCart = (s, id) => s.cart.items.some(i => i.id === id);
export default cartSlice.reducer;
