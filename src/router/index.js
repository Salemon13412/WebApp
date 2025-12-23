import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('../pages/HomePage.vue')
      },
      {
        path: '/items',
        name: 'ItemsList',
        component: () => import('../pages/ItemsListPage.vue')
      },
      {
        path: '/items/:id',
        name: 'ItemDetails',
        component: () => import('../pages/ItemDetailsPage.vue'),
        props: true
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router