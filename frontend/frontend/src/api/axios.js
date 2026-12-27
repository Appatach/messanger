import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken')
        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originRequest = error.config

        if(error.response?.status === 401 
           && !originRequest._retry){
            originRequest._retry = true

            try{
                const refreshToken = localStorage.getItem('refreshToken')
                if(!refreshToken){
                    return new Error('Нет refresh-токена')
                }

                const response = await axios('/api/auth/refresh', {
                    refresh_token: refreshToken
                })

                const { token, refresh_token: newRefreshToken } = response.data

                localStorage.setItem('accessToken', token)
                localStorage.setItem('refreshToken', newRefreshToken)
                originRequest.headers.Authorization = `Bearer ${token}`
                return api(originRequest)

            } catch(refreshError){
                localStorage.removeItem('accessToken')
                localStorage.removeItem('refreshToken')
                window.location.href = '/login'
                return Promise.reject(refreshError)
            }
        }

        return Promise.reject(error)
    }
)

export default api