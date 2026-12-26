<script setup lang="ts">
import { projects } from '../projects'
</script>

<template>
  <section v-for="project in projects" :key="project.repo">
    <h2>{{ project.name }}<template v-if="project.details"> – {{ project.summary }}</template></h2>
    <component v-if="project.details" :is="project.details" />
    <template v-else>
      <p v-for="paragraph in project.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </template>
    <nav :aria-label="project.name">
      <a v-if="project.website" :href="project.website">Website</a>
      <a :href="project.repo">Source code</a>
      <a v-if="project.paper" :href="project.paper">Research paper</a>
    </nav>
  </section>
</template>
