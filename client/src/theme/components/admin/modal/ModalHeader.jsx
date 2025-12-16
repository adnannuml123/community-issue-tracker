
const ModalHeader = ({ title }) => {
    return (
        <div className='flex items-center justify-center bg-primary-500 w-[85%] h-12 md:h-15 lg:h-17 rounded-b-full mx-auto'>
            <h2 className='text-xl md:text-2xl lg:text-3xl text-white font-semibold'>{ title }</h2>
        </div>
    )
}

export default ModalHeader