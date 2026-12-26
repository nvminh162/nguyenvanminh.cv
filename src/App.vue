<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import SiteNav from './SiteNav.vue'

const route = useRoute()
const author = document.title
const isHome = computed(() => route.path === '/')

watchEffect(() => {
  document.title = !isHome.value && route.name ? `${String(route.name)} · ${author}` : author
})
</script>

<template>
  <header v-if="!isHome" class="site-header">
    <RouterLink to="/">{{ author }}</RouterLink>
    <SiteNav />
  </header>
  <main :class="{ home: isHome }">
    <h1 :class="{ 'visually-hidden': route.name === 'CV' }">
      {{ isHome ? author : route.name ?? 'Page not found' }}
    </h1>
    <RouterView />
    <SiteNav v-if="isHome" />
  </main>
  <footer>© {{ new Date().getFullYear() }} {{ author }}</footer>
</template>
