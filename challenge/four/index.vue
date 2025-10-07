<template>
  <div>
    <!-- Loading Produk -->
    <div v-if="product.pending">Memuat detail produk...</div>

    <!-- Error Produk -->
    <div v-else-if="product.error" class="text-red-500">
      Gagal memuat produk: {{ product.error?.value?.message }}
    </div>

    <!-- Detail Produk -->
    <div v-else>
      <h1>{{ product.data?.value?.title }}</h1>
      <p>{{ product.data?.value?.description }}</p>

      <div class="mt-4">
        <button @click="showReviews = !showReviews">
          {{ showReviews ? 'Sembunyikan' : 'Tampilkan' }} Ulasan
        </button>

        <!-- Loading Ulasan -->
        <div v-if="showReviews && reviews.pending">Memuat ulasan...</div>

        <!-- Error Ulasan -->
        <div v-if="showReviews && reviews.error" class="text-red-500">
          Gagal memuat ulasan: {{ reviews.error?.value?.message }}
        </div>

        <!-- Ulasan -->
        <ul v-if="showReviews && reviews.data.value">
          <li v-for="review in reviews.data.value" :key="review.id">{{ review.comment }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

interface Product {
  id: number
  title: string
  description: string
}

interface Review {
  id: number
  comment: string
}

const route = useRoute()
const showReviews = ref(false)

// Fetch produk (langsung)
const product = await useFetch<Product>(`/api/products/${route.params.id}`)

// Fetch ulasan (manual)
const reviews = await useLazyFetch<Review[]>(() =>
  `/api/products/${route.params.id}/reviews`,
  { immediate: false }
)

// Trigger fetch ulasan saat showReviews aktif
watch(showReviews, (val) => {
  if (val && !reviews.data.value && !reviews.pending.value) {
    reviews.execute()
  }
})
</script>
