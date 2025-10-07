<template>
    <div>
        <h2>Parent Component</h2>
        <Child
        :text="message"
        @custom-click="handleClick"
        ref="childRef"
        />
    </div>
</template>

<script setup lang="ts">
import {ref, onMounted} from 'vue'
import Child from './Child.vue';

const message = ref('Hello from parent!')
const handleClick = (value: string) => {
    console.log('Event received: ', value);
}

const childRef = ref()

onMounted(() => {
    childRef.value?.triggerChildMethod()
})
</script>