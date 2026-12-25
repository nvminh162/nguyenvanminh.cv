<template>
  <section>
    <h2>HomeSpace · August – December 2026</h2>
    <p>
      I led the technical work on HomeSpace, a rental platform for tenants and landlords. I built
      the web, mobile and admin apps, along with Spring Boot APIs that handle deposits, lease
      signing, amendments and monthly bills.
    </p>
    <p>
      I built a search assistant with FastAPI and PostgreSQL. It turns requests into search
      filters and uses pgvector to find sources for its answers. I also trained a random forest
      model to estimate monthly rent from a property’s location and features.
    </p>
    <p>
      For electronic leases, I integrated identity checks and SmartCA signatures. I wrote a
      Solidity contract on Ethereum’s Sepolia test network to link each lease to its deposit
      agreement and amendments. It stores document hashes so the signed files can be verified.
    </p>
    <nav aria-label="HomeSpace">
      <a href="https://www.homespace.id.vn/">Website</a>
      <a href="https://github.com/orgs/homespace-platform/repositories">Repositories</a>
      <a href="https://ssrc.fit.iuh.edu.vn/conf/article/view/556">Research paper</a>
    </nav>
  </section>

  <section>
    <h2>Chatly · March – June 2026</h2>
    <p>
      Chatly is a messaging and social app for web and mobile. I used STOMP over WebSocket to
      deliver messages, typing indicators, read receipts and feed updates in real time.
    </p>
    <p>
      I built device-specific sessions with Spring Security and Redis. Users can sign out of a
      device remotely and get an email when another device logs in. I also automated deployments
      to AWS with GitHub Actions and Docker Compose.
    </p>
    <a href="https://github.com/nvminh162/chatly-social-platform">GitHub repository</a>
  </section>
</template>
