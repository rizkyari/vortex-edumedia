<script setup>
import { computed, watch, watchEffect } from 'vue';
const firstName = ref('Rizky');
const lastName = ref('Ari');

const fullName = computed(() => `${firstName.value} ${lastName.value}`);

watch(count, (newVal, oldVal) => {
  console.log(`Count changed from ${oldVal} to ${newVal}`);
});

watchEffect(() => {
  console.log(`Count is now: ${count.value}`);
});
</script>