<script setup lang="ts">
import { ref, onMounted, onUnmounted, watchEffect } from 'vue';

const count = ref(0);
let intervalId: ReturnType<typeof setInterval>;

// onMounted: mulai interval saat komponen tampil
onMounted(() => {
    intervalId = setInterval(() => {
        count.value++;
        console.log('count:', count.value);
    }, 1000);
});

// onUnmounted: bersihkan interval saat komponen dihapus
onUnmounted(() => {
    clearInterval(intervalId);
    console.log('Interval cleared');
});

// watchEffect: reaktif terhadap perubahan count
watchEffect(() => {
  if (count.value % 5 === 0 && count.value !== 0) {
    console.log('Kelipatan 5!');
  }
});
</script>