import { useContext, useEffect, useState } from 'react'
import UserContext from '../../context/user/UserContext'
import { Navigate } from 'react-router-dom'
import axiosInstance from '../axiosInstance'

const AdminProtectedRoute = ({ children }) => {
    const [ isLoading, setIsLoading ] = useState(true)
    const { user, setUser } = useContext(UserContext)
    const [ response, setResponse ] = useState({})

    const getUser = async () => {
        try {
            const resp = await axiosInstance.get("/api/auth/getInfo")
            setUser(resp.data)
        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: "Bad Request" })
            else if (err.response?.status == 404) {
                if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText })
            }
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
        } finally {
            setIsLoading(false)
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    useEffect(() => {
        getUser()
    }, [])

    if ( isLoading ) return null
    
    if ( !user ) return <Navigate to={ "/auth" } />
    
    if ( user && user.role == 2 ) return <Navigate to={ "/auth/dashboard" } />
    if ( user && user.role == 3 ) return <Navigate to={ "/auth" } />

    return children
}

export default AdminProtectedRoute