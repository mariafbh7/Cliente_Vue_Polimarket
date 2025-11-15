
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('authToken') || null,
        user: null
    }),
    getters: {
        isAuthenticated: (state) => !!state.token
    },
    actions: {
        login (token, user) {
            this.token = token
            this.user = user || null
            localStorage.setItem('authToken', token)
        },
        logout () {
            this.token = null
            this.user = null
            localStorage.removeItem('authToken')
        }
    }
})
