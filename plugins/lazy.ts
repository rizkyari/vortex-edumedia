import { defineNuxtPlugin } from '#app'
import LazyDirective from '~/directives/lazy'

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.directive('lazy', LazyDirective)
})
