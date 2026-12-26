<script setup lang="ts">
import { projects } from '../projects'
import SiteNav from '../SiteNav.vue'
</script>

<template>
  <p>Delusional developer-founder.</p>

  <p>
    I build fullstack apps using Java Spring Boot, Node.js, NestJS, React, and Next.js.
    I enjoy crafting fast, scalable systems with clean code and a bit of chaos.
    Lover of cloud tech, backend logic, and the occasional frontend polish.
    Exploring new stacks, optimizing old ones.
    Shipping projects faster than my coffee gets cold.
  </p>

  <p>
    Currently chasing bugs, dreams, and dopamine hits from passing test cases.
    Sometimes I tweet, sometimes I deploy at 2am.
  </p>

  <section>
    <h2>Fun Fact</h2>
    <p>
      If I’m not coding, I’m probably daydreaming about new projects or figuring out why the last
      one didn't go as planned. The path to perfection is paved with failed deploys and successful
      recovery. Also, I believe every great project starts with a bit of chaos—and a lot of caffeine.
      Let’s embrace the madness and create something amazing!
    </p>
    <p>Always open to collaborating on exciting projects and contributing to open-source!</p>
  </section>

  <section>
    <header>
      <h2>Projects</h2>
      <RouterLink to="/projects">All projects</RouterLink>
    </header>
    <ul>
      <li v-for="project in projects" :key="project.repo">
        <a :href="project.repo">{{ project.name }}</a>
        <span>{{ project.summary }}</span>
        <small>{{ project.platform }}</small>
      </li>
    </ul>
  </section>

  <section>
    <h2>More</h2>
    <SiteNav />
  </section>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.5em 1rem;
  margin: 0;
  padding: 0;
}

li {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  align-items: baseline;
}

li span {
  color: light-dark(#525252, #ababab);
}

small {
  justify-self: end;
  font-size: 0.875rem;
  color: light-dark(#717171, #898989);
}

@media (45rem <= width < 49rem) {
  ul {
    column-gap: 0.625rem;
    font-size: 1rem;
  }
}

@media (width < 45rem) {
  ul {
    grid-template-columns: 1fr auto;
    gap: 0.75rem;
  }

  li span {
    grid-area: 2 / 1 / 3 / -1;
  }
}
</style>
