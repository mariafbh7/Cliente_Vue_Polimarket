import axios from 'axios'


const baseURL = '/api'


const USE_LOGIN_MOCK = true

export const http = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 20000
})

export const Api = {
    async loginSalesperson (payload) {
        if (USE_LOGIN_MOCK) {
            console.log('🟣 MOCK loginSalesperson payload:', payload)

            // Credenciales válidas "de mentira"
            const validUser  = 'aparra@hotmail.com'
            const validPass  = 'pruebas123'
            const validToken = '1a5521f5-c463-4303-a43a-c524d3167592'

            const ok =
                payload.username === validUser &&
                payload.password === validPass &&
                payload.token === validToken

            console.log('🟣 MOCK loginSalesperson ok?', ok)

            if (ok) {
                // Simulamos respuesta exitosa
                return Promise.resolve({
                    data: {
                        token: validToken,
                        user: {
                            username: validUser,
                            nombre: 'Vendedor Demo',
                            rol: 'VENDEDOR'
                        }
                    }
                })
            } else {
                // Simulamos error de credenciales incorrectas
                return Promise.reject({
                    response: {
                        data: { message: 'Credenciales inválidas (mock)' }
                    }
                })
            }
        }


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
