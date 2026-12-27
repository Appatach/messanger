import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage(){
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if(!email || !password){
            setError('Заполните все поля')
            return
        }

        setLoading(true)
        try {
            await login(email, password)
            navigate('/')
        } catch(err) {
            setError(err.response?.data.error || 'Не удалось войти:(')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="page">
            <div className="page page-center">
                <div className="authorizing-box">
                    <form onSubmit={handleSubmit}>
                         <h1>Войдите, что бы присодиниться к нам🙌</h1>
                        {error && <div className="error">{error}<button onClick={(e)=>setError('')}>х</button></div>}


                    <div className="form-group1">
                        <label htmlFor="email">Почта</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            placeholder="alex@gmail.com"
                            disabled={loading}
                        />
                    </div>

                        <div className="form-group">
                            <label htmlFor="password">Пароль</label>
                                <input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                    placeholder="******"
                                    disabled={loading}
                                />
                        </div>

                        <button
                            className="btn btn-primary"
                            type="submit"
                            disabled={loading}
                        >
                            { loading ? 'Вход...' : 'Войти'}
                        </button>

                        <p className="auth-footer">
                            Нет аккаунта для входа? <Link to="/register">Зарегистрироваться</Link>
                        </p>
                    </form>
                </div>

                
            </div>
        </div>
    )
}