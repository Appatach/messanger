import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"
import LoginPage from "./page/LoginPage"
import RegisterPage from "./page/RegisterPage"
import ChannelsPage from "./page/ChannelsPage"

export default function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />}/>
            <Route path="/register" element={<RegisterPage />}/>
  
            <Route path="/*"
                element = {
                  <ProtectedRoute>
                        <Routes>
                          <Route path="/" element={<ChannelsPage />} />
                        </Routes>
                  </ProtectedRoute>
              } />
            </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}