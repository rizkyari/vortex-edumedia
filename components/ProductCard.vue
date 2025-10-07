<template>
  <div 
  class="cursor-pointer border rounded-md p-4 transition hover:shadow-md"
  :class="layout === 'list' ? 'flex mb-3' : ''"
  @click="emit('view-detail')"
  >
    <div :class="layout === 'list' ? 'w-28 flex-shrink-0 mr-4' : 'w-full'">
      <NuxtImg
        v-lazy
        :src="product.image"
        :alt="product.name"
        class="w-full object-contain rounded-md"
        :class="layout === 'list' ? 'h-24' : 'h-32'"
        :loading="lazy? 'lazy': 'eager'"
      />
    </div>

    <div :class="layout === 'list' ? 'flex-1' : ''">
      <h3 
        class="text-lg font-semibold"
        :class="layout === 'list' ? 'line-clamp-1' : 'truncate whitespace-nowrap overflow-hidden'"
      >{{ product.name }}</h3>

      <div class="text-sm text-gray-700 mt-1">
        <template v-if="product.discount">
          <span class="line-through text-gray-400 mr-2">
            {{ formatCurrency(product.price) }}
          </span>
          <span class="font-bold text-red-600">
            {{ formatCurrency(getDiscountedPrice(product.price, product.discount)) }}
          </span>
        </template>
        <template v-else>
          {{ formatCurrency(product.price) }}
        </template>
      </div>

      <span
      v-if="showDiscount && product.discount"
      class="inline-block mt-1 bg-red-100 text-red-600 text-xs px-2 py-1 rounded"
      >
        -{{ product.discount }}%
      </span>

      <div class="mt-2" :class="layout === 'grid' ? 'text-center' : ''">
        <button
        class="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded transition"
        @click.stop="emit('add-to-cart')"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductInterface } from '~/types/product';
import { formatCurrency, getDiscountedPrice } from '~/utils/price'

const { product, showDiscount, layout, lazy } = defineProps<{
  product: ProductInterface
  showDiscount: boolean
  layout: 'grid' | 'list'
  lazy: boolean
}>()

const emit = defineEmits<{
  (e: 'add-to-cart'): void
  (e: 'view-detail'): void
}>()
</script>