import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import api from "../api/axios"
import ServerList from "../components/ServerList"
import HeadPage from "../components/HeadPage"

export default function ChannelsPage(){
    const [error, setError] = useState('')
    const { user, logout } = useAuth()

    return (
        <div>
            <HeadPage user={user}/>
        </div>
    )
}