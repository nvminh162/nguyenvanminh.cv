export const projects = [
  {
    name: 'HomeSpace',
    summary: 'AI and Blockchain-Integrated Property Rental Platform',
    platform: 'Web & mobile',
    period: 'August – December 2026',
    repo: 'https://github.com/orgs/homespace-platform/repositories',
    website: 'https://www.homespace.id.vn/',
    paper: 'https://ssrc.fit.iuh.edu.vn/conf/article/view/556',
    paragraphs: [
      'I led the technical work on HomeSpace, a rental platform for tenants and landlords. I built the web, mobile and admin apps, along with Spring Boot APIs that handle deposits, lease signing, amendments and monthly bills.',
      'I built a FastAPI assistant that turns a renter’s request into search filters and uses pgvector to find sources for its answers. I also trained a random forest model to estimate rent per square metre from a property’s location, size, type and furnishings.',
      'For electronic leases, I integrated identity checks and SmartCA signatures. I wrote a Solidity contract on Ethereum’s Sepolia test network that links each lease to its deposit agreement and amendments. Anyone with a signed PDF can verify its hash without publishing the document on the blockchain.',
    ],
  },
  {
    name: 'Portfolio',
    summary: 'Interactive Developer Portfolio',
    platform: 'Web',
    repo: 'https://github.com/nvminh162/nguyenvanminh-portfolio-web',
    website: 'https://nvminh162.id.vn/',
    paragraphs: [
      'I built my portfolio with Next.js and TypeScript. Visitors can browse projects, open their repositories and read my CV in an embedded PDF viewer.',
      'I used GSAP ScrollTrigger to turn vertical scrolling into a horizontal gallery. The animation uses the width of the project cards to decide how far to move. On desktop, holding the right mouse button opens a reaction menu. Dragging to an emoji and releasing sends it across the screen.',
    ],
  },
  {
    name: 'Aurora',
    summary: 'Hotel Booking and Management System',
    platform: 'Web',
    repo: 'https://github.com/nvminh162/aurora-hotel-management-system',
    paragraphs: [
      'Aurora lets guests search for rooms by hotel branch, room type and travel dates. Staff can manage reservations, book extra services for a stay and track payments.',
      'The React app uses a Spring Boot API that builds an availability calendar for each room. When staff change the dates of a stay, the API can exclude the current reservation from its search for overlapping bookings.',
    ],
  },
  {
    name: 'Chatly',
    summary: 'Real-Time Messaging and Social Networking',
    platform: 'Web & mobile',
    period: 'March – June 2026',
    repo: 'https://github.com/nvminh162/chatly-social-platform',
    paragraphs: [
      'Chatly combines private and group conversations with a social feed, stories and short videos. I used STOMP over WebSocket to deliver messages, typing indicators, read receipts and feed updates to the web and mobile apps.',
      'I built device-specific sessions with Spring Security and used Redis to block revoked tokens. Users can sign out of a device remotely and get an email when another device logs in. I also automated backend deployments to AWS with GitHub Actions and Docker Compose.',
    ],
  },
  {
    name: 'NexaTech',
    summary: 'Microservices-Based E-Commerce Platform',
    platform: 'Web',
    repo: 'https://gitlab.com/software-architecture264301',
    paragraphs: [
      'NexaTech has a Next.js storefront for shoppers and a separate React app for administrators. Shoppers can browse the catalog, add products to a cart and check out.',
      'The backend splits order processing across services. The order service publishes events to Kafka for inventory, payment and shipping. Payment events then update the order status and trigger notifications. The infrastructure repository contains Terraform and Ansible configurations for deploying the services on AWS.',
    ],
  },
  {
    name: 'Zolara',
    summary: 'Cross-Platform Chat and Group Messaging',
    platform: 'Mobile',
    repo: 'https://github.com/nvminh162/zolara-chat-platform',
    paragraphs: [
      'Zolara is a chat app built with React Native and Expo. People can start a private conversation, create a group and share photos, documents and voice messages.',
      'The NestJS server uses Socket.IO to deliver messages and group updates. When a member joins or leaves, the server sends that change to connected clients. A separate admin dashboard lets staff manage accounts and view user statistics.',
    ],
  },
  {
    name: 'ShopeeFood',
    summary: 'Mobile Food Ordering App',
    platform: 'Mobile',
    repo: 'https://github.com/nvminh162/shopeefood-app',
    paragraphs: [
      'This React Native project recreates the ordering flow of ShopeeFood. Customers can search for a restaurant, browse its menu, choose options for a dish and review their order before placing it.',
      'The app keeps a separate cart for each restaurant. At checkout it adds the cost of selected options to each item’s base price and sends the order details to a NestJS API. The backend also handles restaurant menus, favorites and reviews.',
    ],
  },
  {
    name: 'Huong Bien 1',
    summary: 'Restaurant Reservations and Billing',
    platform: 'Desktop',
    repo: 'https://github.com/NguyenNguyen0/HuongBien',
    paragraphs: [
      'Huong Bien is a JavaFX desktop app for restaurant staff. They can check which tables are free, take a reservation, record a deposit and add dishes to the order. At checkout they can apply a promotion and print the bill.',
      'In this first version, the desktop app queries Microsoft SQL Server directly. Staff can look up bookings by customer, date or status and review revenue by day, week or month.',
    ],
  },
  {
    name: 'Huong Bien 2',
    summary: 'Client-Server Restaurant Management System',
    platform: 'Desktop',
    repo: 'https://github.com/NguyenNguyen0/HuongBien2',
    paragraphs: [
      'The second version separates the JavaFX desktop client from the server so they can run on different machines. Staff still use the client to manage tables, take orders and print invoices.',
      'When a staff member checks today’s reservations, the client calls a remote Java method through RMI. The server queries the database with JPA and Hibernate and returns the reservations to the client. The project supports both SQL Server and MariaDB.',
    ],
  },
]
