import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Estudiante1View from '../views/Estudiante1View.vue'
import Estudiante2View from '../views/Estudiante2View.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
    {
    path: '/crear-estudiante',
    name: 'crear-estudiante',
    component: Estudiante1View
  },
  {
    path: '/consultar-estudiantes',
    name: 'consultar-estudiantes',
    component: Estudiante2View
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
