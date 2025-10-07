<template>
    <div>
        <!-- Digunakan untuk satu gambar dengan ukuran fleksibel 
         dan otomatis dioptimalkan. -->
         <!-- Dapat digunakan ketika kita hanya butuh 
          1 gambar responsif, otomatis resize & lazy load. -->
        <NuxtImg
        src="/images/product.jpg"
        width="600"
        height="400"
        alt="Produk bagus"
        class="rounded-md"
        />
        <!-- Digunakan jika kita mau kontrol format 
         dan media query seperti tag <picture> di HTML. -->
        <NuxtPicture
        src="/images/product.jpg"
        alt="Produk keren"
        format="webp"
        sizes="(max-width: 768px) 100vw, 50vw"
        width="600"
        height="400"
        />
    </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useSeoMeta } from '@unhead/vue'
import { useFetch } from '#app'

const route = useRoute()
const productId = route.params.id

interface Product {
  id: number
  title: string
  description: string
  image: string
}

// Fetch data produk
const { data: product } = await useFetch<Product>(`/api/products/${productId}`)

useSeoMeta({
  title: () => product.value?.title || 'Detail Produk',
  description: () => product.value?.description || 'Lihat detail produk kami.',
  ogTitle: () => product.value?.title,
  ogDescription: () => product.value?.description,
  ogImage: () => product.value?.image,
  ogType: () =>'website',
  twitterCard: 'summary_large_image'
})
</script>
