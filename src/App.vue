<script setup lang="ts">
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const author = document.title

watchEffect(() => {
  document.title = route.name ? `${String(route.name)} · ${author}` : author
})
</script>

<template>
  <main>
    <RouterLink v-if="route.path !== '/'" class="back" to="/">← {{ author }}</RouterLink>
    <h1>{{ route.matched.length ? route.name || author : 'Page not found' }}</h1>
    <RouterView />
  </main>
  <footer>© {{ new Date().getFullYear() }} {{ author }}</footer>
</template>
