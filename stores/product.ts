import { defineStore } from 'pinia'
import type { ProductInterface } from '~/types/product'

export const useProductStore = defineStore(`product`, {
    state: () => ({
        products: [] as ProductInterface[],
        selectedProduct: null as ProductInterface | null,
        loading: false,
        error: null as string | null
    }),

    actions: {
        /**
         * Fetch all products from the API.
         * Sets products state with the result.
         * updates loading and error state accordingly.
         */
        async fetchProducts(){
            this.loading = true
            this.error = null

            try {
                const res = await fetch(`https://fakestoreapi.com/products`)
                const data = await res.json()
                this.products = data.map((item: any) => ({
                    id: item.id,
                    name: item.title,
                    price: item.price,
                    image: item.image,
                    discount: Math.floor(Math.random() * 30),
                    variants: []
                }))
            } catch (err: any) {
                this.error = err.message || `Failed to fetch products`
            } finally {
                this.loading = false
            }
        },

        /**
         * Fetch a single product by ID from the API.
         * Sets selectedProduct state with the result
         * 
         * @param id - the ID of the the product to fetch
         */
        async fetchProductById(id: number){
            this.loading = true
            this.error = null

            try {
                const res = await fetch(`https://fakestoreapi.com/products/${id}`)
                const data = await res.json()
                this.selectedProduct = data
            } catch (err: any) {
                this.error = err.message || 'Failed to fetch product detail'                
            } finally {
                this.loading = false
            }
        }
    }
})