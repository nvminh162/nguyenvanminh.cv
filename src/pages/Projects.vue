<script setup lang="ts">
import { projects } from '../projects'
</script>

<template>
  <section v-for="project in projects" :key="project.repo">
    <h2>{{ project.name }}<template v-if="project.period"> · {{ project.period }}</template></h2>
    <p v-for="paragraph in project.paragraphs" :key="paragraph">{{ paragraph }}</p>
    <nav :aria-label="project.name">
      <a v-if="project.website" :href="project.website">Website</a>
      <a :href="project.repo">Source code</a>
      <a v-if="project.paper" :href="project.paper">Research paper</a>
    </nav>
  </section>
</template>
