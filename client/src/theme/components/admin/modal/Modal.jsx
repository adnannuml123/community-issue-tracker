
const Modal = ({ children }) => {
    return (
        <section className={ `fixed top-0 left-0 ${ !children && '-translate-y-full'} flex items-center justify-center h-[100dvh] w-full z-15 bg-black/35 backdrop-blur-[4px] duration-300` }>
            <div className='bg-white max-h-[90vh] min-w-1/3 max-w-[90vw] rounded-2xl overflow-hidden'>
                { children }
            </div>
        </section>
    )
}

export default Modal