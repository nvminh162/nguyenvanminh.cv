<script setup lang="ts">
import ProjectList from '../components/ProjectList.vue'
</script>

<template>
  <p>
    I’m an entry-level full-stack developer in Ho Chi Minh City, Vietnam. I build REST APIs with
    Java and Spring Boot, develop interfaces with React and Next.js, and deploy applications to
    AWS with Docker.
  </p>
  <nav aria-label="CV and contact">
    <a href="/NguyenVanMinh_FullStack_CV.pdf" download>Download CV (PDF)</a>
    <a href="mailto:nvminh162@gmail.com">nvminh162@gmail.com</a>
    <a href="https://github.com/nvminh162">GitHub</a>
  </nav>

  <section>
    <h2>Education</h2>
    <p>
      Software Engineering at the Industrial University of Ho Chi Minh City (IUH)<br>
      September 2022 – March 2027 (expected) · GPA 3.2/4.0
    </p>
  </section>

  <ProjectList />

  <section>
    <h2>Research</h2>
    <p>
      <a href="https://ssrc.fit.iuh.edu.vn/conf/article/view/556">HomeSpace: A Rental Platform
        with an AI Assistant and Electronic Contract Signing</a><br>
      SSRC II 2026, Faculty of Information Technology, IUH · December 2026
    </p>
  </section>
</template>
