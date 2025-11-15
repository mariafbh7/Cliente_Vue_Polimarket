
import { createRouter, createWebHistory } from 'vue-router'

const Home      = () => import('../views/HomeView.vue')
const Customers = () => import('../views/CustomersView.vue')
const Products  = () => import('../views/ProductsView.vue')
const Login     = () => import('../views/LoginView.vue')
const Register  = () => import('../views/SalespersonCreateView.vue')

const router = createRouter({
    history: createWebHistory(),
    routes: [
        // Login es la primera vista
        { path: '/login', name: 'login', component: Login },

        // Rutas protegidas
        { path: '/',          name: 'home',      component: Home,      meta: { requiresAuth: true } },
        { path: '/customers', name: 'customers', component: Customers, meta: { requiresAuth: true } },
        { path: '/products',  name: 'products',  component: Products,  meta: { requiresAuth: true } },
        { path: '/Registrar', name: 'products',  component: Register,  meta: { requiresAuth: true } },
        // Cualquier otra → login
        { path: '/:pathMatch(.*)*', redirect: '/login' }
    ]
})


router.beforeEach((to, from, next) => {
    const isAuthenticated = !!localStorage.getItem('authToken')

    if (to.meta.requiresAuth && !isAuthenticated) {
        return next({ name: 'login' })
    }

    if (to.name === 'login' && isAuthenticated) {
        return next({ name: 'customers' }) // o 'home'
    }

    return next()
})

export default router
