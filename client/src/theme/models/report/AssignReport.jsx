import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'
import axiosInstance from '../../../utils/axiosInstance'
import Loader from '../../components/Loader'

const AssignReport = ({ setResponse, id, cancelHandler }) => {

    const initValues = { adminId: "0" }
    const [ formValues, setFormValues ] = useState({ ...initValues })
    const [ formErrors, setFormErrors ] = useState({})
    const [ isSubmit, setIsSubmit ] = useState(false)
    const [ isLoading, setIsLoading ] = useState(false)
    const [ admins, setAdmins ] = useState([])

    const inputHandler = (e) => {
        const { name, value } = e.target
        setFormValues({ ...formValues, [name]: value })
    }

    const submissionHandler = (e) => {
        e.preventDefault()
        setIsSubmit(true)
        setFormErrors(validate(formValues))
    }

    const validate = (values) => {
        const errors = {}

        if (!values.adminId) errors.adminId = "Admin ID is required"
        else if (Number(values.adminId) === 0) errors.adminId = "Admin ID is required"
        else if (values.adminId === 0) errors.adminId = "Admin ID is required"

        return errors
    }

    const assignAdmin = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.put(`/api/report/assign/${ id }`, JSON.stringify(formValues))
            setResponse({ message: resp.data })
            cancelHandler()
        } catch (err) {
            if (err.response?.status == 400) {
                if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: "Bad Request" })
            }
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 404) {
                if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText })                    
            }
            else if (err.response?.status == 500) {   
                if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText })
            }
            else setResponse({ error: err.response?.statusText })
        } finally {
            setIsLoading(false)
            setIsSubmit(false)
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    useEffect(() => {
        if (Object.keys(formErrors).length == 0 && isSubmit) assignAdmin()
    }, [ formErrors ])


    useEffect(() => {
        getAllAdmins()
    }, [])

    const getAllAdmins = async () => {
        try {
            const resp = await axiosInstance.get('/api/auth/getAllAdmins')
            setAdmins(resp.data)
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
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    return (
        <Fragment>
            { isLoading && <Loader message={ "Assigning report to the admin..." } /> }
            <ModalHeader title={ "Assign Report" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <FormField label={ "Admin" } name={ "adminId" } id={ "adminId" } fieldType={ "dropdown" } value={ formValues.adminId } options={ admins } error={ formErrors.adminId } handler={ inputHandler } />
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ submissionHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default AssignReport