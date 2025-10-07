import { ref, computed, watch } from 'vue'

export interface CartItem {
    id: number
    name: string
    price: number
    quantity: number
    variant?: string
}

const CART_KEY = 'cart-items'

export const useProductCart = () => {
    const items = ref<CartItem[]>([])

    // Load from localStorage on init
    if (process.client) {
        const saved = localStorage.getItem(CART_KEY)
        if (saved) {
            items.value = JSON.parse(saved)
        }
    }

    // Save to localStorage on change
    watch(items, (newVal) => {
        if (process.client) {
            localStorage.setItem(CART_KEY, JSON.stringify(newVal))
        }
    }, { deep: true })

    const totalItems = computed(() =>
        items.value.reduce((sum, item) => sum + item.quantity, 0)
    )

    const totalPrice = computed(() =>
        items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
    )

    const addItem = (product: any, quantity = 1) => {
        const existing = items.value.find(i => i.id === product.id)
        if (existing) {
            existing.quantity += quantity
        } else {
            items.value.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity,
            })
        }
  }

    const removeItem = (id: number) => {
        items.value = items.value.filter(item => item.id !== id)
    }

    const updateQuantity = (id: number, quantity: number) => {
        const item = items.value.find(i => i.id === id)
        if (item) {
            item.quantity = quantity
        }
    }

    const clearCart = () => {
        items.value = []
    }

    const isInCart = (id: number) => {
        return computed(() => !!items.value.find(i => i.id === id))
    }

    return {
        items,
        totalItems,
        totalPrice,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isInCart
    }
}
