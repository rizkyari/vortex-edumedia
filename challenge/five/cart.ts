// stores/cart.ts
import { defineStore } from 'pinia'

interface CartItem {
  productId: number
  variant: {
    color: string
    size: string
  }
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),

  actions: {
    addToCart(item: CartItem) {
      const existing = this.items.find(i =>
        i.productId === item.productId &&
        i.variant.color === item.variant.color &&
        i.variant.size === item.variant.size
      )
      if (existing) {
        existing.quantity += item.quantity
      } else {
        this.items.push(item)
      }
      this.persistCart()
    },

    removeFromCart(productId: number, color: string, size: string) {
      this.items = this.items.filter(
        i => !(i.productId === productId && i.variant.color === color && i.variant.size === size)
      )
      this.persistCart()
    },

    persistCart() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    },

    loadCart() {
      const saved = localStorage.getItem('cart')
      if (saved) {
        this.items = JSON.parse(saved)
      }
    },
  },
})
