<script setup lang="ts">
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
      <a href="https://nvminh162.id.vn/#projects">All projects</a>
    </header>
    <ul>
      <li>
        <a href="https://www.homespace.id.vn/">HomeSpace</a>
        <span>Rental search and digital leases</span>
        <small>Web &amp; mobile</small>
      </li>
      <li>
        <a href="https://github.com/nvminh162/chatly-social-platform">Chatly</a>
        <span>Real-time messaging and social feeds</span>
        <small>Web &amp; mobile</small>
      </li>
      <li>
        <a href="https://github.com/nvminh162/aurora-hotel-management-system">Aurora</a>
        <span>Hotel management system</span>
        <small>Web</small>
      </li>
      <li>
        <a href="https://gitlab.com/software-architecture264301">Nexatech</a>
        <span>E-commerce platform</span>
        <small>Web</small>
      </li>
      <li>
        <a href="https://github.com/nvminh162/zolara-chat-platform">Zolara</a>
        <span>Cross-platform chat app</span>
        <small>Mobile</small>
      </li>
      <li>
        <a href="https://github.com/NguyenNguyen0/HuongBien2">Huong Bien</a>
        <span>Restaurant management with JavaFX</span>
        <small>Desktop</small>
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
  gap: 0.5em;
  margin: 0;
  padding: 0;
}

li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: baseline;
  column-gap: 1rem;
}

li span {
  color: light-dark(#525252, #ababab);
}

small {
  font-size: 0.875rem;
  color: light-dark(#717171, #898989);
}

@media (width < 40rem) {
  ul {
    gap: 0.75rem;
  }

  li {
    grid-template-columns: 1fr auto;
  }

  li span {
    grid-area: 2 / 1 / 3 / -1;
  }
}
</style>
