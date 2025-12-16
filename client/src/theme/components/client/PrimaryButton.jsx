
const PrimaryButton = ({ text, icon, id, handler }) => {
    return (
        <button 
            className='flex items-center justify-between gap-3 text-lg text-primary-500 border-2 border-primary-500 hover:bg-primary-500 hover:text-white px-6 py-2 rounded-full font-medium duration-300 cursor-pointer'
            onClick={ handler }
            id={ id }
        >
            { text }
            <span className='text-2xl'>{ icon }</span>
        </button>
    )
}

export default PrimaryButton