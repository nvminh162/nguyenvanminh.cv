<script setup lang="ts">
import ProjectList from '../components/ProjectList.vue'
</script>

<template>
  <p>I’m a full-stack developer based in Ho Chi Minh City, Vietnam.</p>

  <p>
    I study software engineering at the Industrial University of Ho Chi Minh City. I build web and
    mobile apps with Spring Boot, React and React Native. For
    <a href="https://www.homespace.id.vn/">HomeSpace</a>, I built tools that help renters find a
    home, book a viewing and sign a lease online. On
    <a href="https://github.com/nvminh162/chatly-social-platform">Chatly</a>, I worked on real-time
    messaging and account security across devices.
  </p>

  <p>
    I expect to graduate in March 2027. You can reach me at
    <a href="mailto:nvminh162@gmail.com">nvminh162@gmail.com</a>.
  </p>

  <ProjectList />

  <section>
    <h2>More</h2>
    <nav aria-label="More">
      <RouterLink to="/cv">CV</RouterLink>
      <RouterLink to="/now">Now</RouterLink>
      <RouterLink to="/uses">Uses</RouterLink>
    </nav>
  </section>

  <section>
    <h2>Elsewhere</h2>
    <nav aria-label="Elsewhere">
      <a href="https://github.com/nvminh162">GitHub</a>
      <a href="https://nvminh162.id.vn">nvminh162.id.vn</a>
      <a href="https://ssrc.fit.iuh.edu.vn/conf/article/view/556">SSRC 2026 paper</a>
    </nav>
  </section>
</template>
