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
  <header class="site-header">
    <RouterLink to="/">{{ author }}</RouterLink>
    <nav aria-label="Main">
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/projects">Project</RouterLink>
      <RouterLink to="/now">Now</RouterLink>
      <RouterLink to="/uses">Uses</RouterLink>
    </nav>
  </header>
  <main>
    <h1 :class="{ 'visually-hidden': route.name === 'CV' }">
      {{ route.name ?? (route.path === '/' ? 'Loading…' : 'Page not found') }}
    </h1>
    <RouterView />
  </main>
  <footer>© {{ new Date().getFullYear() }} {{ author }}</footer>
</template>
