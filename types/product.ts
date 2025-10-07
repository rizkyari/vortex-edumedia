export interface ProductInterface {
    id: number
    name: string 
    price: number
    image?: string
    description?: string
    category?: string
    discount?: number
    variants?: Array<{
        id: number
        name: string
        stock: number
    }>
}
