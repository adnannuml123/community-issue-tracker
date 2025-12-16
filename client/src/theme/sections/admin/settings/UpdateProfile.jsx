import { Fragment, useContext, useEffect, useState } from 'react'
import FormField from '../../../components/admin/FormField'
import Button from '../../../components/admin/Button'
import UserContext from '../../../../context/user/UserContext'
import axiosInstance from '../../../../utils/axiosInstance'
import Alert from '../../../components/Alert'
import Loader from '../../../components/Loader'

const UpdateProfile = () => {

    const { user, setUser } = useContext(UserContext)

    const [ formValues, setFormValues ] = useState({ ...user })
    const [ formErrors, setFormErrors ] = useState({})
    const [ isSubmit, setIsSubmit ] = useState(false)
    const [ isLoading, setIsLoading ] = useState(false)
    const [ response, setResponse ] = useState({})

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

        return errors
    }
    

    const updateUserInfoHandler = async () => {        
        setIsLoading(true)
        try {
            const resp = await axiosInstance.put("/api/auth/updateProfile", JSON.stringify(formValues))
            setResponse({ message: resp.data })
            setUser({ ...formValues })
        } catch (err) {
            if (err.response?.status == 400) {
                if (Array.isArray(err.response?.data)) setResponse({ error: err.response?.data[0].msg })
                else if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText  })
            }
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 404) {
                if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: err.response?.statusText })
            }
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
            setFormValues({ ...user })
        } finally {
            setIsSubmit(false)
            setIsLoading(false)
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    useEffect(() => {
        if (Object.keys(formErrors).length === 0 && isSubmit) updateUserInfoHandler()
    }, [ formErrors ])


    return (
        <Fragment>
            <Alert response={ response } />
            { isLoading && <Loader message={ "Updating your profile..." } /> }
            <div className='flex flex-col w-full items-start justify-between bg-white rounded-[30px] p-9'>
                <h4 className='text-xl text-primary-500 mb-2 font-medium'>Update Profile</h4>
                <form action="" className='w-full mt-2'>
                    <div className='flex flex-col sm:flex-row items-center justify-between gap-5 my-5'>
                        <FormField label={ "Full Name" } name={ "name" } id={ "name" } type={ "text" } fieldType={ "input" } value={ formValues.name } error={ formErrors.name } handler={ inputHandler } />
                        <FormField label={ "Phone No" } name={ "phone" } id={ "phone" } type={ "tel" } fieldType={ "input" } value={ formValues.phone } error={ formErrors.phone } handler={ inputHandler } />
                    </div>
                    <div className='flex flex-col sm:flex-row items-center justify-between gap-5 my-5'>
                        <FormField label={ "Email Address" } name={ "email" } id={ "email" } type={ "email" } fieldType={ "input" } value={ formValues.email } error={ formErrors.email } handler={ inputHandler } />
                        <FormField label={ "Password" } name={ "password" } id={ "password" } type={ "password" } fieldType={ "input" } value={ formValues.password } error={ formErrors.password } handler={ inputHandler } />
                    </div>        
                    <FormField label={ "Address" } name={ "address" } id={ "address" } fieldType={ "textarea" } value={ formValues.address } error={ formErrors.address } handler={ inputHandler } />
                    <div className='flex items-end justify-end mt-4'>
                        <Button text={ "Update Profile" } handler={ submissionHandler } />
                    </div>
                </form>
            </div>
        </Fragment>
    )
}

export default UpdateProfile