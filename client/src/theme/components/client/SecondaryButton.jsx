
const SecondaryButton = ({ text, icon, id, handler }) => {
    return (
        <button 
            className='flex items-center justify-between gap-3 text-lg text-white border-2 border-white hover:bg-white hover:text-primary-500 px-6 py-2 rounded-full font-medium duration-300 cursor-pointer'
            onClick={ handler }
            id={ id }
        >
            { text }
            <span className='text-2xl'>{ icon }</span>
        </button>
    )
}

export default SecondaryButton