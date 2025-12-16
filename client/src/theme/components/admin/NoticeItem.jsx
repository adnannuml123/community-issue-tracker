import Button from './Button'

const NoticeItem = ({ notice, handler }) => {
    
    return (
        <div className='w-full flex flex-col md:flex-row gap-3 items-center justify-between bg-linear-to-r from-transparent to-transparent hover:from-secondary-200 hover:to-secondary-300 p-5 rounded-2xl duration-300'>
            <div className=''>
                <h4 className='text-lg text-primary-500 font-medium'>{ notice.title }</h4>
                <p className='text-md text-secondary-400'>{ notice.description }</p>
            </div>
            <div className='flex items-center justify-end gap-5'>
                <span 
                    className={ `text-sm px-3 ${ notice.isActive ? 'bg-green-500/15 text-green-500' : 'bg-yellow-400/20 text-yellow-400' } rounded-full` }
                >
                    { notice.isActive ? 'Active' : 'Inactive' }
                </span>
                <div className='flex items-center justify-end self-end md:self-auto gap-3'>
                    {
                        notice.isActive ? 
                        <Button text={ "Inactive" } id={ notice._id } handler={ handler.getInactiveModalHandler } /> :
                        <Button text={ "Active" } id={ notice._id } handler={ handler.getActiveModalHandler } />
                    }
                    <Button text={ "Update" } id={ notice._id } handler={ handler.getUpdateModalHandler } />
                </div>
            </div>
        </div>
    )
}

export default NoticeItem