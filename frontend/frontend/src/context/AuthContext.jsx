import { useState, useEffect, useCallback, 
        useContext, createContext } from "react";
import api from "../api/axios";

const AuthContext = createContext(null)

export function AuthProvider({children}){
    const [user, setUser] = useState(null)
    const [loading, setLoating] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('accessToken')
        if(token){
            loadUser()
        } else {
            setLoating(false)
        }
    }, [])

    const loadUser = async () => {
        try {
            const response = await api.get('/profile')
            setUser(response.data)
        } catch {
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
        } finally {
            setLoating(false)
        }
    }

    const login = useCallback(async (email, password) => {
        const response = await api.post('/auth/login', {
            email, password
        })

        const {token, refresh_token: refreshToken} = response.data

        localStorage.setItem('accessToken', token)
        if(refreshToken){
            localStorage.setItem('refreshToken', refreshToken)
        }

        const profileResponse = await api.get('/profile')
        setUser(profileResponse.data)

        return { success: true}

    }, [])

    const register = useCallback(async (name, phone, email, password) => {
        const response = await api.post('/auth/register', {
            name, phone, email, password
        })
        const { token, refresh_token: refreshToken } = response.data

        localStorage.setItem('accessToken', token)
        if(refreshToken){
            localStorage.setItem('refreshToken', refreshToken)
        }

        const responseProfile = await api.get('/profile')
        setUser(responseProfile.data)

        return { seccess: true }
    }, [])

    const logout = useCallback(()=>{
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        setUser(null)
    }, [])

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(){
    const context = useContext(AuthContext)
    if(!context){
        throw new Error('useAuth должен использоваться внутри AuthProvider')
    }
    return context
}

export default AuthContext