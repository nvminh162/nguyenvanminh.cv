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
  <header v-if="route.path !== '/'" class="site-header">
    <RouterLink to="/">{{ author }}</RouterLink>
    <nav aria-label="Main">
      <RouterLink to="/projects">Projects</RouterLink>
      <RouterLink to="/cv">CV</RouterLink>
      <RouterLink to="/now">Now</RouterLink>
      <RouterLink to="/uses">Uses</RouterLink>
    </nav>
  </header>
  <main>
    <h1 :class="{ 'visually-hidden': route.name === 'CV' }">
      {{ route.matched.length ? route.name || author : 'Page not found' }}
    </h1>
    <RouterView />
  </main>
  <footer>© {{ new Date().getFullYear() }} {{ author }}</footer>
</template>
