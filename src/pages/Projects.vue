<script setup lang="ts">
import { projects } from '../projects'
</script>

<template>
  <section v-for="project in projects" :key="project.repo">
    <h2>{{ project.name }}</h2>
    <component v-if="project.details" :is="project.details" />
    <template v-else>
      <p v-for="paragraph in project.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </template>
    <a :href="project.repo" :aria-label="`Source code for ${project.name}`">Source code</a>
  </section>
</template>
