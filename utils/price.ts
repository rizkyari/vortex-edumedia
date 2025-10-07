/**
 * Calculate discounted price.
 * @param price - Original price
 * @param discount - Discount in percent
 * @returns number
 */
export function getDiscountedPrice(price: number, discount?: number): number {
    if(!discount) return price
    return Math.floor(price * (1 - discount / 100))
}

/**
 * Format currency in IDR
 * @param price - The numeric price
 * @returns A formatted string in IDR
 */
export function formatCurrency(price:number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(price)
}