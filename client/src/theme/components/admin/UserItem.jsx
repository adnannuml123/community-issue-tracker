import Button from './Button'

const UserItem = ({ user, handler }) => {
    
    return (
        <div className='w-full flex flex-col md:flex-row gap-3 items-center justify-between bg-linear-to-r from-transparent to-transparent hover:from-secondary-200 hover:to-secondary-300 p-5 rounded-2xl duration-300'>
            <div className='flex flex-col 2xl:flex-row items-center justify-between gap-8'>
                <span className='flex items-center justify-center h-[45px] w-[45px] rounded-full overflow-hidden'>
                    <img src={ "https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg" } alt="user-profile-picture" className='h-full w-full object-cover' />
                </span>
                <div>
                    <h4 className='text-lg text-primary-500 font-medium text-center md:text-left'>{ user.name }</h4>
                    <p className='text-md text-secondary-400 text-center md:text-left'>{ user.email }</p>
                </div>
            </div>
            <h4 className='text-md text-primary-500 font-medium'>{ user.phone }</h4>
            <p className='text-sm text-secondary-400'>{ user.address }</p>
            <div className='flex flex-col md:flex-row items-center justify-end gap-5'>
                <span className={ `text-sm px-3 ${ user.status === 0 ? 'bg-yellow-400/20 text-yellow-400' : user.status === 1 ? 'bg-green-500/20 text-green-500' : user.status === 2 && 'bg-zinc-500/20 text-zinc-500' } rounded-full` }>
                    {
                        user.status == 0 ? "Inactive" :
                        user.status == 1 ? "Active" :
                        user.status == 2 && "Banned"
                    }
                </span>
                <div className='flex items-center justify-end gap-3 self-end md:self-auto'>
                    <Button text={ user.status === 0 || user.status === 2 ? "Active" : user.status === 1 && "Inactive" } handler={ user.status === 0 || user.status === 2 ? handler.getActiveModalHandler : user.status === 1 && handler.getInactiveModalHandler } id={ user._id }/>
                    { user.status !== 2 && <Button text={ "Ban" } id={ user._id } handler={ handler.getBanModalHandler } /> }
                </div>
            </div>
        </div>
    )
}

export default UserItem