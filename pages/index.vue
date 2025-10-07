<template>
  <div class="p-4 max-w-6xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">Product List</h1>

    <div class="mb-4">
      <label for="layout" class="mr-2 font-medium">Layout: </label>
      <select id="layout" v-model="layouts" class="border rounded px-3 py-1">
        <option value="grid">Grid</option>
        <option value="list">List</option>
      </select>
    </div>

    <Suspense>
      <template #default>
        <div :class="layouts === 'list' ? '' : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'">
          <ProductCard
          v-for="product in productStore.products"
          :key="product.id"
          :product="product"
          :show-discount="true"
          :layout="layouts"
          :lazy="true"
          @view-detail="() => console.log(product.name)"
          @add-to-cart="() => console.log('Added to cart!')"
          />
        </div>
      </template>
      <template #fallback>
        <div class="text-center py-10">Loading Products.....</div>
      </template>
    </Suspense>
    
  </div>
</template>

<script lang="ts" setup>
import { useProductStore } from '~/stores/product';
import { ref, onMounted } from 'vue';

const productStore = useProductStore()
const layouts = ref<'grid' | 'list'>('grid')
onMounted(() => {
  productStore.fetchProducts()
})

</script>