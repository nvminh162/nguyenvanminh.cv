import { createRouter, createWebHistory } from 'vue-router'
import About from './pages/About.vue'
import Now from './pages/Now.vue'
import Uses from './pages/Uses.vue'
import Projects from './pages/Projects.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'CV', component: () => import('./pages/CV.vue') },
    { path: '/cv', redirect: '/' },
    { path: '/about', name: 'About', component: About },
    { path: '/projects', name: 'Projects', component: Projects },
    { path: '/now', name: 'Now', component: Now },
    { path: '/uses', name: 'Uses', component: Uses },
  ],
  scrollBehavior: (_, __, savedPosition) => savedPosition ?? { top: 0 },
})
