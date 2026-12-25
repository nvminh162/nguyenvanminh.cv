import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import CV from './pages/CV.vue'
import Now from './pages/Now.vue'
import Uses from './pages/Uses.vue'
import Projects from './pages/Projects.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/cv', name: 'CV', component: CV },
    { path: '/now', name: 'Now', component: Now },
    { path: '/uses', name: 'Uses', component: Uses },
    { path: '/projects', name: 'Projects', component: Projects },
  ],
  scrollBehavior: (_, __, savedPosition) => savedPosition ?? { top: 0 },
})
