<template>
  <p>
    Built a <strong>Solidity smart contract on Ethereum (Sepolia)</strong> to register and
    track rental documents. Linked deposit agreements, leases, and amendments by rental case
    and recorded <strong>SHA-256 hashes on-chain</strong> to verify signed contracts.
    Integrated <strong>eKYC</strong> for identity checks and <strong>SmartCA</strong> for
    digital signatures.
  </p>
  <p>
    Led the technical implementation and built the <strong>web, mobile, and admin apps</strong>.
    Developed rental post search and filters, nearby amenities, viewing bookings, rental
    tracking, and admin moderation. Added <strong>Socket.IO chat</strong> and
    <strong>Agora voice and video calls</strong>.
  </p>
  <p>
    Developed <strong>Spring Boot APIs</strong> for the
    <strong>rental contract lifecycle</strong>, covering request approval, deposits, signing,
    amendments, monthly billing, and deposit settlement. Used
    <strong>Spring Cloud Gateway</strong> and <strong>Eureka</strong> for routing and service
    discovery. Deployed backend services on <strong>AWS EC2</strong> and set up
    <strong>GitHub Actions CI/CD</strong> to build and publish Docker images to
    <strong>Docker Hub</strong>.
  </p>
  <p>
    Integrated <strong>Keycloak sign-in and RBAC</strong> for tenants, landlords, and
    administrators. Used PostgreSQL for rental records and MongoDB for chat and notifications.
    Stored private files in <strong>Amazon S3</strong> and issued
    <strong>presigned URLs</strong> after checking access permissions.
  </p>
  <p>
    Built a <strong>FastAPI-powered AI assistant</strong> using LLM function calling for
    natural language rental searches. Implemented <strong>RAG</strong> with PostgreSQL and
    pgvector to provide answers with citations. Trained and integrated a
    <strong>Random Forest regression model</strong> using scikit-learn to estimate monthly
    rental prices based on property characteristics and location.
  </p>
  <p>
    Used <strong>Kafka</strong> to process rental and account events for in-app, email, and
    push notifications, with <strong>Firebase Cloud Messaging (FCM)</strong> for web and
    mobile push. Used an outbox and deduplication to handle retries and routed invalid
    events to a <strong>dead-letter topic (DLT)</strong>.
  </p>
</template>
