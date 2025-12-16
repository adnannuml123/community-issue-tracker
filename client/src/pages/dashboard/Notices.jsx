import { Fragment, useEffect, useState } from 'react'
import Button from '../../theme/components/admin/Button'
import Modal from '../../theme/components/admin/modal/Modal'
import AddNotice from '../../theme/models/notice/AddNotice'
import ActiveNotice from '../../theme/models/notice/ActiveNotice'
import InactiveNotice from '../../theme/models/notice/InactiveNotice'
import UpdateNotice from '../../theme/models/notice/UpdateNotice'
import axiosInstance from '../../utils/axiosInstance'
import DashLoader from '../../theme/components/admin/DashLoader'
import Alert from '../../theme/components/Alert'
import NavItem from '../../theme/components/admin/NavItem'
import NoticeItem from '../../theme/components/admin/NoticeItem'

const Notices = () => {

    const [ item, setItem ] = useState(0)
    const [ isLoading, setIsLoading ] = useState(true)

    const [ notices, setNotices ] = useState([])

    const [ children, setChildren ] = useState(null)
    const [ response, setResponse ] = useState({})
    
    const getAddModalHandler = (e) => {
        const { id } = e.target
        setChildren(<AddNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }
    
    const getActiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ActiveNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getInactiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<InactiveNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }
    
    const getUpdateModalHandler = (e) => {
        const { id } = e.target
        setChildren(<UpdateNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        if (e) e.preventDefault()
        setChildren(null)
    }
    
    const getAllNotices = async () => {
        try {
            const resp = await axiosInstance.get("/api/notice/getAll")
            setNotices(resp.data)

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
        getAllNotices()
    }, [ response.message ])

    return (    
        isLoading ? <DashLoader /> :
        <Fragment>
            <Alert response={ response } />
            <Modal children={ children } />
            <section className='w-full'>
                <nav className='w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-4'>
                    <ul className='flex items-center justify-start gap-2 overflow-scroll'>
                        <NavItem index={0} text={ "All Notices" } handler={ () => setItem(0) } currentItem={ item } />
                    </ul>
                    <div className='self-end sm:self-center'>
                        <Button text={ "Add Notice" } handler={ getAddModalHandler } />
                    </div>
                </nav>
                <div className='w-full flex flex-col items-start justify-start gap-5 mt-5'>
                    {
                        notices.length > 0 ? notices.map(( notice, index ) => (
                            <NoticeItem notice={ notice } handler={{ getActiveModalHandler, getInactiveModalHandler, getUpdateModalHandler }} key={ index } />
                        )) :
                        <p className='text-center text-secondary-400 mx-auto'>No Notices Found</p>
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default Notices