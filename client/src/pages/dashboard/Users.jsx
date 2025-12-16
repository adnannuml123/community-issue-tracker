import { Fragment, useEffect, useState } from 'react'
import Button from '../../theme/components/admin/Button'
import Modal from '../../theme/components/admin/modal/Modal'
import AddUser from '../../theme/models/user/AddUser'
import BanUser from '../../theme/models/user/BanUser'
import ActiveUser from '../../theme/models/user/ActiveUser'
import InactiveUser from '../../theme/models/user/InactiveUser'
import axiosInstance from '../../utils/axiosInstance'
import Alert from '../../theme/components/Alert'
import DashLoader from '../../theme/components/admin/DashLoader'
import NavItem from '../../theme/components/admin/NavItem'
import UserItem from '../../theme/components/admin/UserItem'

const Users = () => {

    const [ role, setRole ] = useState(0)
    const [ isLoading, setIsLoading ] = useState(true)

    const [ users, setUsers ] = useState([])

    const [ displayUsers, setDisplayUsers ] = useState(users)

    useEffect(() => {
        setDisplayUsers(
            users.filter((u) => {
                if (role === 2) return u.role === 2
                if (role === 3) return u.role === 3
                return true
            })
        )
    }, [role])

    const [ children, setChildren ] = useState(null)
    const [ response, setResponse ] = useState({})
        
    const getAddModalHandler = () => {
        setChildren(<AddUser setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getActiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ActiveUser id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }
    
    const getInactiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<InactiveUser id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getBanModalHandler = (e) => {
        const { id } = e.target
        setChildren(<BanUser id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        if (e) e.preventDefault()
        setChildren(null)
    }

    
    const getAllUsers = async () => {
        try {
            const resp = await axiosInstance.get("/api/auth/getAll")
            setUsers(resp.data)
            setDisplayUsers(resp.data)

        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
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
        getAllUsers()
    }, [ response.message ])

    return (    
        isLoading ? <DashLoader /> :
        <Fragment>
            <Alert response={ response } />
            <Modal children={ children } />
            <section className='w-full'>
                <nav className='w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-4'>
                    <ul className='flex items-center justify-start gap-2 overflow-scroll self-start sm:self-center'>
                        <NavItem index={0} text={ "All Users" } handler={ () => setRole(0) } currentRole={ role } />
                        <NavItem index={2} text={ "Admins" } handler={ () => setRole(2) } currentRole={ role } />
                        <NavItem index={3} text={ "Reporters" } handler={ () => setRole(3) } currentRole={ role } />
                    </ul>
                    <div className='self-end sm:self-center'>
                        <Button text={ "Add Admin" } handler={ getAddModalHandler } />
                    </div>
                </nav>
                <div className='w-full flex flex-col items-start justify-start gap-5 mt-5'>
                    {
                        displayUsers.map(( user, index ) => (
                            <UserItem user={ user } handler={{ getActiveModalHandler, getInactiveModalHandler, getBanModalHandler }} key={ index } />
                        ))
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default Users