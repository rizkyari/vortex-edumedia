import { describe, it, expect, beforeEach } from 'vitest'
import { useProductCart } from './useProductCart'

describe('useProductCart composable', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('should initialize with empty cart', () => {
        const cart = useProductCart()
        expect(cart.items.value).toEqual([])
        expect(cart.totalItems.value).toBe(0)
        expect(cart.totalPrice.value).toBe(0)
    })

    it('should add an item to the cart', () => {
        const cart = useProductCart()
        cart.addItem({ id: 1, name: 'Product A', price: 10000 })
        expect(cart.items.value.length).toBe(1)
        expect(cart.totalPrice.value).toBe(10000)
    })

    it('should update item quantity', () => {
        const cart = useProductCart()
        cart.addItem({ id: 1, name: 'Product A', price: 10000 })
        cart.updateQuantity(1, 2)
        expect(cart.items.value[0].quantity).toBe(2)
        expect(cart.totalPrice.value).toBe(20000)
    })

    it('should remove item', () => {
        const cart = useProductCart()
        cart.addItem({ id: 1, name: 'Product A', price: 10000 })
        cart.removeItem(1)
        expect(cart.items.value).toEqual([])
    })

    it('should clear cart', () => {
        const cart = useProductCart()
        cart.addItem({ id: 1, name: 'Product A', price: 10000 })
        cart.clearCart()
        expect(cart.items.value).toEqual([])
    })

    it('should check if item is in cart', () => {
        const cart = useProductCart()
        cart.addItem({ id: 1, name: 'Product A', price: 10000 })
        expect(cart.isInCart(1).value).toBe(true)
        expect(cart.isInCart(2).value).toBe(false)
    })
})