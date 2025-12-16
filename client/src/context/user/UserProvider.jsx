import React, { useEffect, useState } from 'react'
import UserContext from './UserContext'
import axiosInstance from '../../utils/axiosInstance'

const UserProvider = (props) => {

    const [ user, setUser ] = useState(null)
    const [ isLoading, setIsLoading ] = useState(false) 
    const [ response, setResponse ] = useState({})

    useEffect(() => {
        setIsLoading(true)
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

        getUser()
    }, [])

    return (
        <UserContext.Provider value={{ user, setUser }}>
            { props.children }
        </UserContext.Provider>
    )
}

export default UserProvider