import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'
import axiosInstance from '../../../utils/axiosInstance'
import Loader from '../../components/Loader'

const InProgressReport = ({ setResponse, id, cancelHandler }) => {

    const initValues = { description: "" }
    const [ formValues, setFormValues ] = useState({ ...initValues })
    const [ formErrors, setFormErrors ] = useState({})
    const [ isSubmit, setIsSubmit ] = useState(false)
    const [ isLoading, setIsLoading ] = useState(false)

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

        if (!values.description) errors.description = "Description is required"
        else if (values.description.length <= 10) errors.description = "Description cannot be shorter than 10 characters"

        return errors
    }

    const inProgress = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.put(`/api/report/inProgress/${ id }`, JSON.stringify(formValues))
            setResponse({ message: resp.data })
            cancelHandler()
        } catch (err) {
            if (err.response?.status == 400) {
                if (Array.isArray(err.response?.data)) setResponse({ error: err.response?.data[0].msg })
                else setResponse({ error: "Bad Request" })
            }
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 404) {
                if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText })                    
            }
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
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
        if (Object.keys(formErrors).length == 0 && isSubmit) inProgress()
    }, [ formErrors ])

    return (
        <Fragment>
            { isLoading && <Loader message={ "Assigning team to your issue..." } /> }
            <ModalHeader title={ "In-Progress Report" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <FormField label={ "Status Description" } name={ "description" } id={ "description" } fieldType={ "textarea" } value={ formValues.description } error={ formErrors.description } handler={ inputHandler } />
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ submissionHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default InProgressReport