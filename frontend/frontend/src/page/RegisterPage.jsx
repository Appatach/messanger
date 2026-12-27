import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage(){
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [checkPassword, setCheckPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const { register } = useAuth()
     const normalPhone = phone.replace(/[\s\-()]/g, '');

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if(!name || !phone || !email || !checkPassword || !password){
            setError('Должны быть заполнены все поля')
            return
        }

        if (!/^(\+7|7|8)\d{10}$/.test(normalPhone)) {
            setError('Введите корректный номер телефона');
            return;
        }

        if(checkPassword !== password){
            setError('Пароли не совпадают')
            return
        }

        if(password.length < 6){
            setError('Пароль не может быть короче 8 символов')
            return
        }

        setLoading(true)
        try {
            await register(name, phone, email, password)
            navigate('/')
        } catch(err) {
            setError(err.response?.data.error || 'Ошибка регистрации')
        } finally {
            setLoading(false)
        }

    }

    return (
        <div className="page">
            <div className="page-center">
                <div className="authorizing-box1">
                    <form onSubmit={handleSubmit}>
                        <h1>Создаем учетную запись</h1>
                        {error && <div className="error">{error}
                                    <button onClick={e=>setError('')}>
                                            x
                                    </button>
                                  </div>}

                        <div className="form-group">
                            <label htmlFor="name">Имя</label>
                            <input type="text" 
                                   id="name"
                                   value={name}
                                   onChange={e=>setName(e.target.value)}
                                   disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Телефон(если есть)</label>
                            <input type="tel" 
                                   id="phone"
                                   pattern="^\+7[(0-9)\s\-()]{10,20}$"
                                   value={phone}
                                   onChange={e=>setPhone(e.target.value)}
                                   disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Почта</label>
                            <input type="email" 
                                   id="email"
                                   value={email}
                                   onChange={e=>setEmail(e.target.value)}
                                   disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Пароль</label>
                            <input type="password" 
                                   id="password"
                                   value={password}
                                   onChange={e=>setPassword(e.target.value)}
                                   disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="checkPassword">Повторный пароль</label>
                            <input type="password" 
                                   id="checkPassword"
                                   value={checkPassword}
                                   onChange={e=>setCheckPassword(e.target.value)}
                                   disabled={loading}
                            />
                        </div>

                        <button className="btn1 btn1-primary">
                            {loading ? 'Регистрируемся...' : 'Зарегистрироваться'}
                        </button>

                        <p className="separator">________________</p>

                        <p className="auth-footer">Уже зарегистрированы?
                            <Link to='/login'>Войти</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}