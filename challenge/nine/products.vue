<template>
    <main class="products">
        <section v-if="loading">Loading products...</section>
        <section v-else-if="error" class="text-red-500">Gagal memuat produk.</section>
        <section v-else-if="products.length === 0">Tidak ada produk.</section>

        <section v-else>
            <article
            v-for="item in products"
            :key="item.id"
            class="border rounded p-4 cursor-pointer"
            role="button"
            tabindex="0"
            @click="selectProduct(item)"
            :aria-label="`Lihat detail ${item.name}`"
            >
                <img
                :src="item.image"
                :alt="`Gambar produk ${item.name}`"
                loading="lazy"
                />
                <header>
                    <h3>{{ item.name }}</h3>
                </header>
                <p>{{ formatCurrency(item.price) }}</p>
                <button
                @click.stop="addToCart(item)"
                :disabled="item.stock === 0"
                :aria-disabled="item.stock === 0"
                >
                    {{ item.stock === 0 ? 'Stok Habis' : 'Add to Cart' }}
                </button>
            </article>
        </section>
    </main>
</template>

<script setup lang="ts">
import { useFetchProducts, type Product } from './useFetchProducts'
import { formatCurrency } from './format'

const { products, loading, error } = await useFetchProducts()

const selectProduct = (product: Product) => {
  navigateTo(`/products/${product.id}`)
}

const addToCart = (product: Product) => {
  console.log(`${product.name} ditambahkan ke keranjang!`)
}
</script>
