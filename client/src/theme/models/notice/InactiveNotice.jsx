import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import Button from '../../components/admin/Button'
import axiosInstance from '../../../utils/axiosInstance'
import Loader from '../../components/Loader'

const InactiveNotice = ({ setResponse, id, cancelHandler }) => {

    const [ isLoading, setIsLoading ] = useState(false)

    const inactiveNotice = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.put(`/api/notice/inactive/${ id }`)
            setResponse({ message: resp.data })
            cancelHandler()
        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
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

    return (
        <Fragment>
            { isLoading && <Loader message={ "Inactivating a notice..." } /> }
            <ModalHeader title={ "Inactive Notice" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to mark notice as inactive?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ inactiveNotice } />
                </div>
            </div>
        </Fragment>
    )
}

export default InactiveNotice