export function isFirstOrder(): boolean {
  if (typeof window === "undefined") return false;

  return !localStorage.getItem("slg-first-order-completed");
}

export function markOrderCompleted() {
  if (typeof window === "undefined") return;

  localStorage.setItem("slg-first-order-completed", "true");
}

export function getDiscountedPrice(price: number) {
  if (!isFirstOrder()) return price;

  return price - price * 0.4; // 40% discount
}

export function getDiscountPercentage() {
  return isFirstOrder() ? 40 : 0;
}