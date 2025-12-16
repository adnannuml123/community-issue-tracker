
const ProgressSection = ({ title, count, progress }) => {
    return (
        <section className='w-full flex items-center justify-start gap-5 p-5 bg-linear-to-r from-secondary-200 to-secondary-200 rounded-[40px]'>
            <div className='flex items-center justify-center bg-primary-500 h-20 min-w-20 max-w-20 rounded-[20px]'>
                <h3 className='text-3xl text-white font-medium'>{ count }</h3>
            </div>
            <div className='w-full'>
                <h4 className='text-xl text-primary-500 mb-2 font-medium'>{ title }</h4>
                <div className='relative h-4 w-full bg-white rounded-full overflow-hidden'>
                    <div className={ `h-full bg-primary-500 rounded-full duration-300` } style={{ width: `${ progress }%` }} />
                </div>
            </div>
        </section>
    )
}

export default ProgressSection