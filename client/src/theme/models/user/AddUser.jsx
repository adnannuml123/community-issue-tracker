import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'
import axiosInstance from '../../../utils/axiosInstance'
import Loader from '../../components/Loader'

const AddUser = ({ setResponse, cancelHandler }) => {

    const initValues = { name: "", email: "", phone: "", password: "", confirmPassword: "", address: "" }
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

        const phoneRegex = /^\+92\d{10}$/
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!values.name) errors.name = "Name is required"
        if (!values.phone) errors.phone = "Phone no is required"
        else if (!phoneRegex.test(values.phone)) errors.phone = "Phone no should be in a correct format (+92XXXXXXXXXX)" 
        if (!values.email) errors.email = "Email is required"
        else if (!emailRegex.test(values.email)) errors.email = "Email should be in a correct format" 
        if (!values.password) errors.password = "Password is required"
        if (!values.confirmPassword) errors.confirmPassword = "Confirm password is required"
        else if (values.password != values.confirmPassword) errors.confirmPassword = "Confirm password doesn't matched"

        return errors
    }

    const addUser = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.post("/api/auth/registerAdmin", JSON.stringify(formValues))
            setResponse({ message: resp.data })
            cancelHandler()
        } catch (err) {
            if (err.response?.status == 400) {
                if (Array.isArray(err.response?.data)) setResponse({ error: err.response?.data[0].msg })
                else if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText  })
            }
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 404) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
        } finally {
            setIsSubmit(false)
            setIsLoading(false)
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    useEffect(() => {
        if (Object.keys(formErrors).length === 0 && isSubmit) addUser()
    }, [ formErrors ])

    return (
        <Fragment>
            { isLoading && <Loader message={ "Adding a new admin..." } /> }
            <ModalHeader title={ "Add Admin" } />
            <div className='flex flex-col items-start justify-start h-full w-full px-7 py-5'>
                <div className='w-full flex flex-col sm:flex-row items-stretch justify-between gap-5 my-5'>
                    <FormField label={ "Full Name" } name={ "name" } id={ "name" } type={ "text" } fieldType={ "input" } value={ formValues.name } error={ formErrors.name } handler={ inputHandler } isRequired={ true } />
                    <FormField label={ "Phone No" } name={ "phone" } id={ "phone" } type={ "tel" } fieldType={ "input" } value={ formValues.phone } error={ formErrors.phone } handler={ inputHandler } isRequired={ true } />
                </div>
                <FormField label={ "Email Address" } name={ "email" } id={ "email" } type={ "email" } fieldType={ "input" } value={ formValues.email } error={ formErrors.email } handler={ inputHandler } isRequired={ true } />
                <div className='w-full flex flex-col sm:flex-row items-stretch justify-between gap-5 my-5'>
                    <FormField label={ "Password" } name={ "password" } id={ "password" } type={ "password" } fieldType={ "input" } value={ formValues.password } error={ formErrors.password } handler={ inputHandler } isRequired={ true } />
                    <FormField label={ "Confirm Password" } name={ "confirmPassword" } id={ "confirmPassword" } type={ "password" } fieldType={ "input" } value={ formValues.confirmPassword } error={ formErrors.confirmPassword } handler={ inputHandler } isRequired={ true } />
                </div>        
                <FormField label={ "Address" } name={ "address" } id={ "address" } fieldType={ "textarea" } value={ formValues.address } error={ formErrors.address } handler={ inputHandler } />
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ submissionHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default AddUser