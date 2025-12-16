
const Alert = ({ response }) => {
    
    return (
        ( response.message || response.error ) &&
        <div className={ `fixed top-[50px] right-[3%] z-100 text-white py-2.5 px-5 rounded-md ${ response.message ? 'bg-green-500' : response.error && 'bg-red-600'   }` }>
            { response?.message }
            { response?.error }
        </div>
    )
}

export default Alert