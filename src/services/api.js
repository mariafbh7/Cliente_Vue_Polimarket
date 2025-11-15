import axios from 'axios'


const baseURL = '/api'


export const http = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 20000
})

export const Api = {
    async loginSalesperson (payload) {

        return http.post('/salesperson/login', payload)
    },
    createSalesperson (payload) {

        return http.post('/salesperson/create', payload)
    },

    listCustomers () {
        return http.get('/customer/list')
    },

    listProducts () {
        return http.get('/product/list')
    }
}
