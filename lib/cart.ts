import { Product } from "@/lib/products"

const KEY = "nilwala_cart"

export function getCart(): Array<Product & { quantity?: number }> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch (e) {
    console.error("getCart error", e)
    return []
  }
}

export function saveCart(items: Array<Product & { quantity?: number }>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch (e) {
    console.error("saveCart error", e)
  }
}

export function addToCart(product: Product, qty = 1) {
  const items = getCart()
  const existing = items.find((p) => p.id === product.id)
  if (existing) {
    existing.quantity = (existing.quantity || 1) + qty
  } else {
    items.push({ ...product, quantity: qty })
  }
  saveCart(items)
}

export function clearCart() {
  try {
    localStorage.removeItem(KEY)
  } catch (e) {
    console.error("clearCart error", e)
  }
}

export function updateQuantity(productId: number, quantity: number) {
  try {
    const items = getCart()
    const idx = items.findIndex((p) => p.id === productId)
    if (idx === -1) return
    if (quantity <= 0) {
      items.splice(idx, 1)
    } else {
      items[idx].quantity = quantity
    }
    saveCart(items)
  } catch (e) {
    console.error("updateQuantity error", e)
  }
}

export function removeFromCart(productId: number) {
  try {
    const items = getCart()
    const filtered = items.filter((p) => p.id !== productId)
    saveCart(filtered)
  } catch (e) {
    console.error("removeFromCart error", e)
  }
}
