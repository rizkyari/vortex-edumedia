import { ref } from 'vue'

export interface Product {
    id: number
    name: string
    price: number
    stock: number
    image: string
}

export async function useFetchProducts() {
    const products = ref<Product[]>([])
    const loading = ref(true)
    const error = ref<Error | null>(null)

    try {
        const { data, pending, error: fetchError } = await useFetch<Product[]>('/api/products')
        products.value = data.value || []
        loading.value = pending.value
        error.value = fetchError.value
    } catch (err: any) {
        error.value = err
    } finally {
        loading.value = false
    }

    return { products, loading, error }
}
