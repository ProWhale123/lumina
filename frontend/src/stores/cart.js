import { atom, map } from 'nanostores';

// UI Állapot: Nyitva van-e a kosár panel?
export const isCartOpen = atom(false);

// Adat Állapot: Mi van a kosárban?
export const cartItems = map({});

// Műveletek
export function addCartItem(item) {
  const existing = cartItems.get()[item._id];
  if (existing) {
    cartItems.setKey(item._id, {
      ...existing,
      quantity: existing.quantity + 1,
    });
  } else {
    cartItems.setKey(item._id, {
      ...item,
      quantity: 1,
    });
  }
  // Ha berak valamit, nyissuk meg a kosarat automatikusan (UX trükk!)
  isCartOpen.set(true);
}

export function removeCartItem(itemId) {
  const currentItems = cartItems.get();
  const { [itemId]: deleted, ...rest } = currentItems; // Törlés desctructuring-gal
  cartItems.set(rest);
}

export function decreaseQuantity(item) {
  if (item.quantity > 1) {
    cartItems.setKey(item._id, { ...item, quantity: item.quantity - 1 });
  } else {
    removeCartItem(item._id);
  }
}