import { createRouter, createWebHistory } from 'vue-router'
import About from './pages/About.vue'
import Contact from './pages/Contact.vue'
import Now from './pages/Now.vue'
import Uses from './pages/Uses.vue'
import Projects from './pages/Projects.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: About },
    { path: '/about', redirect: '/' },
    { path: '/cv', name: 'CV', component: () => import('./pages/CV.vue') },
    { path: '/projects', name: 'Projects', component: Projects },
    { path: '/now', name: 'Now', component: Now },
    { path: '/uses', name: 'Uses', component: Uses },
    { path: '/contact', name: 'Contact', component: Contact },
  ],
  scrollBehavior: (_, __, savedPosition) => savedPosition ?? { top: 0 },
})
