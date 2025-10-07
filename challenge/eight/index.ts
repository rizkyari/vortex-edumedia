export default defineNuxtConfig({
  nitro: {
    prerender: {
      routes: [
        '/', 
        '/about', 
        '/products/jaket', 
        '/products/t-shirt'
      ]
    }
  }
})

let intervalId: ReturnType<typeof setInterval>

onMounted(() => {
  intervalId = setInterval(() => {
  }, 1000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})