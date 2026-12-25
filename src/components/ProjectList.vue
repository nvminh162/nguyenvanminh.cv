<script setup lang="ts">
const projects = [
  {
    name: 'HomeSpace',
    url: 'https://www.homespace.id.vn/',
    description: 'Rental search and online lease signing',
    dates: 'Aug – Dec 2026',
  },
  {
    name: 'Chatly',
    url: 'https://github.com/nvminh162/chatly-social-platform',
    description: 'Real-time chat, calls and social feeds',
    dates: 'Mar – Jun 2026',
  },
]
</script>

<template>
  <section>
    <header>
      <h2>Projects</h2>
      <RouterLink to="/projects">All projects</RouterLink>
    </header>
    <ul>
      <li v-for="project in projects" :key="project.name">
        <a :href="project.url">{{ project.name }}</a>
        <span>{{ project.description }}</span>
        <small>{{ project.dates }}</small>
      </li>
    </ul>
  </section>
</template>

<style scoped>
ul {
  display: grid;
  gap: 0.5em;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: baseline;
  column-gap: 1rem;
}

span {
  color: #525252;
}

small {
  color: #717171;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 40rem) {
  ul {
    gap: 1em;
  }

  li {
    grid-template-columns: 1fr auto;
    column-gap: 0.5em;
  }

  span {
    grid-area: 2 / 1 / auto / -1;
  }
}
</style>
