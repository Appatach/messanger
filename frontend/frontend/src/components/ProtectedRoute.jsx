import { useAuth } from "../context/AuthContext";
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }){
    const { isAuthenticated, loading } = useAuth()

    if(loading){
        return (
            <div className="loading-container">
                <p>Загрузка...</p>
            </div>
        )
    }

    if(!isAuthenticated){
        return <Navigate to="/login" replace />
    }

    return children
}