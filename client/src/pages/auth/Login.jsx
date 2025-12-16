import FormField from '../../theme/components/admin/FormField'
import Button from '../../theme/components/admin/Button'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { MdLock, MdPerson } from 'react-icons/md'
import axiosInstance from '../../utils/axiosInstance'
import Alert from '../../theme/components/Alert'
import { useContext } from 'react'
import UserContext from '../../context/user/UserContext'
import Loader from '../../theme/components/Loader'

const Login = () => {

    const navigate = useNavigate()
    const initValues = { email: "", password: "" }
    const { setUser } = useContext(UserContext)
    const [ formValues, setFormValues ] = useState({ ...initValues })
    const [ formErrors, setFormErrors ] = useState({})
    const [ isSubmit, setIsSubmit ] = useState(false)
    const [ isLoading, setIsLoading ] = useState(false)
    const [ response, setResponse ] = useState({})

    const inputHandler = (e) => {
        const { name, value } = e.target
        setFormValues({ ...formValues, [name]: value })
    }

    const validate = (values) => {
        const errors = {}

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!values.email) errors.email = "Email is required"
        else if (!emailRegex.test(values.email)) errors.email = "Email should be in a correct format" 
        if (!values.password) errors.password = "Password is required"
        
        return errors
    }

    const submissionHandler = (e) => {
        e.preventDefault()
        setIsSubmit(true)
        setFormErrors(validate(formValues))
    }

    const loginHandler = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.post("/api/auth/login", JSON.stringify(formValues))
            navigate("/auth/dashboard")
        } catch (err) {
            if (err.response?.status == 400) {
                if (Array.isArray(err.response?.data)) setResponse({ error: err.response?.data[0].msg })
                else if (err.response?.data) setResponse({ error: err.response?.data })
                else setResponse({ error: "Bad Request" })
            }
            else if (err.response?.status == 404) setResponse({ error: err.response?.data })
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
        if (Object.keys(formErrors).length === 0 && isSubmit) loginHandler()
    }, [ formErrors ])

    return (
        <main className='h-[100dvh] w-full flex items-center justify-center '>
            { isLoading && <Loader message={ "Loading your experience..." } /> }
            <Alert response={ response } />
            <div className='flex flex-col items-center justify-center bg-white border-5 border-white p-9 rounded-xl min-w-1/2 lg:min-w-1/3 xl:min-w-1/4 max-w-[90vw] max-h-[90vh] drop-shadow-2xl overflow-hidden'>
                <div className='relative pt-10'>
                    <div className='absolute z-0 bg-blue-500 h-50 w-50 rounded-full -translate-y-[125%] blur-[100px]' />
                    <h3 className='relative z-1 text-3xl text-primary-500 font-semibold text-center flex items-center w-full justify-center gap-3'><span className='block h-4 w-7 bg-primary-500 rounded-t-full'></span> CIT</h3>
                    <h2 className='relative z-1 text-4xl text-primary-500 font-medium text-center my-2'>Welcome back</h2>
                    <p className='relative z-1 text-md text-secondary-400 text-center'>Please enter your details to sign in</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-5 w-full mt-10'>
                    <FormField label={ "Email Address" } name={ "email" } id={ "email" } icon={ <MdPerson /> } type={ "email" } fieldType={ "input" } value={ formValues.email } error={ formErrors.email } handler={ inputHandler }  />
                    <FormField label={ "Password" } name={ "password" } id={ "password" } icon={ <MdLock /> } type={ "password" } fieldType={ "input" } value={ formValues.password } error={ formErrors.password } handler={ inputHandler }  />
                    <div className='flex flex-col sm:flex-row items-center justify-between text-zinc-500 w-full'>
                        <p className='text-sm flex items-center justify-between gap-1 self-start sm:self-auto'><input type="checkbox" />Remember me</p>
                        <Link to={ "/auth/forgot-password" } className='text-sm self-end sm:self-auto underline'>Forgot password?</Link>
                    </div>
                    <div className='self-end'>
                        <Button text={ "Sign in" } handler={ submissionHandler } />
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Login