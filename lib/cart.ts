export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  qty: number;
};

const CART_KEY = "skillluckgo_cart";

// GET CART
export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}

// SAVE CART
function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ADD TO CART
export function addToCart(item: CartItem) {
  const cart = getCart();

  const existing = cart.find((p) => p.id === item.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push(item);
  }

  saveCart(cart);
}

// REMOVE ITEM
export function removeFromCart(id: number) {
  const cart = getCart().filter((p) => p.id !== id);
  saveCart(cart);
}

// UPDATE QTY
export function updateQty(id: number, qty: number) {
  if (qty <= 0) return removeFromCart(id);

  const cart = getCart().map((p) =>
    p.id === id ? { ...p, qty } : p
  );

  saveCart(cart);
}

// CLEAR CART
export function clearCart() {
  localStorage.removeItem(CART_KEY);
}