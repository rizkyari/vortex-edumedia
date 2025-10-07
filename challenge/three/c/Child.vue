<template>
    <div class="p-4 border rounded">
        <p>{{ text }}</p>
        <button @click="handleClick">Click Me</button>
    </div>
</template>

<script setup lang="ts">
// defineProps
const props = defineProps<{
    text: string
}>()

// define Emits
const emit = defineEmits<{
    (e: 'custom-click', value: string): void
}>()

const triggerChildMethod = () => {
    alert('child method triggered!')
}

/**
 * defineExpose
 * Diexpose supaya bisa dipanggil dari parent
 * Tanpa defineExpose, parent gak bisa akses sayHello itu meskipun udah pakai ref.
 */
defineExpose({
    triggerChildMethod
})

const handleClick = () => {
    emit('custom-click', 'Hello from child!')
}
</script>