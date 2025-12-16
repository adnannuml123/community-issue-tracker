import { useState } from 'react'
import { Logout } from '../../../assets/CustomIcons'
import axiosInstance from '../../../utils/axiosInstance'
import { useNavigate } from 'react-router-dom'
import Alert from '../../components/Alert'

const Header = () => {
    
    const [ response, setResponse ] = useState({})
    const navigate = useNavigate()

    const logoutHandler = async (e) => {
        e.preventDefault()
        try {
            const resp = await axiosInstance.post("/api/auth/logout")
            navigate('/')
        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: err.response?.statusText  })
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 404) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
        } finally {
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    return (
        <header className='w-full flex items-center justify-between gap-5'>
            <Alert response={ response } />
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold'>Dashboard</h2>
            <span className='flex h-[33px] w-[33px] p-1.5 rounded-md bg-primary-500 fill-white cursor-pointer' onClick={ logoutHandler } ><Logout /></span>
        </header>
    )
}

export default Header