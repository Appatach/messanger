import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext" 

export default function HeadPage({user}){
    const [open, setOpen] = useState(false)
    const [name, setName] = useState(user.name)
    const [email, setEmail] = useState(user.email)
    const [phone, setPhone] = useState(user.phone)
    const [bio, setBio] = useState(user.biography ?? "")
    const navigate = useNavigate()
    const { logout } = useAuth()

    const handleExit = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="topBar">
            <div className="topBar-left">
                <button className="btnTop">
                    <img className="avatar" src="/icons/Usada Pekora.jpeg"/>
                </button>
                <label htmlFor="">Название канала</label>
            </div>

            <div className={`header ${open ? "open" : ""}`}>
                <div className="header-row">
                    {open && (
                        <button
                            onClick={handleExit}
                            className="btnTop"
                        >
                            Выйти
                        </button>
                    )}
                    <button className="btnTop" onClick={e=>setOpen(!open)}>
                        <img className="avatar" src={user.avatar} />
                    </button>
                    {open && (
                        <button
                            className="btnTop"
                        >
                            Аватар
                        </button>
                    )}
                </div>
                
                {open && (
                    <div className="hidden-content">
                        <label htmlFor="name"> Логин* </label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={e=>setName(e.target.value)}
                        />

                        <label htmlFor="email"> Телефон* </label>
                        <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={e=>setPhone(e.target.value)}
                        />

                        <label htmlFor="email"> Почта* </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e=>setEmail(e.target.value)}
                        />

                        <label htmlFor="bio"> Биография </label>
                        <textarea
                            id="bio"
                            rows={2}
                            value={bio}
                            onChange={e=>setBio(e.target.value)}
                        />

                        <div className="settings-panel">
                            <button>
                                Друзья
                            </button>

                            <button>
                                Заметка
                            </button>
                        </div>

                        <div className="date-lable">
                            <label htmlFor="createdAt">Аккаунт создан <br /> {user.createdAt} г.</label>

                            <button className="btnTop">
                                <img className="micro-image" src="/icons/settings-image.svg"></img>
                            </button>

                            <button className="btnTop" onClick={e=>setOpen(false)}>
                                x
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="topBar-right">
                <button className="btnTop" title="Уведомления">
                    <img className="avatar" src="/icons/support-image.svg"/>
                </button>

                <button className="btnTop" title="Поддержка">
                    <img className="avatar" src="/icons/notification-image.svg"/>
                </button>
            </div>
        </div>
    )
}