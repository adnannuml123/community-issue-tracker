import { useContext } from 'react'
import UserContext from '../../../../context/user/UserContext'

const ProfileCard = () => {

    const { user } = useContext(UserContext)

    return (
        <div className='flex flex-col items-center justify-between bg-white rounded-[30px]'>
            <div className='flex items-center justify-center bg-primary-500 w-[85%] h-12 md:h-15 lg:h-17 rounded-b-full'>
                <h2 className='text-xl md:text-2xl lg:text-3xl text-white font-semibold'>Profile Card</h2>
            </div>
            <div className='flex flex-col md:flex-row items-stretch justify-between gap-8 px-7 md:px-10 py-9'>
                <div className='h-[150px] min-w-[150px] max-w-[150px] mx-auto rounded-full overflow-hidden'>
                    <img src={ "https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg" } alt="user-profile-picture" className='h-full w-full object-cover'  />
                </div>
                <div className='flex flex-col justify-between'>
                    <h4 className='text-lg text-primary-500 font-medium'>Full Name: <span className='text-secondary-400' >{ user.name }</span></h4>
                    <h4 className='text-lg text-primary-500 font-medium'>Email: <span className='text-secondary-400' >{ user.email }</span></h4>
                    <h4 className='text-lg text-primary-500 font-medium'>Phone: <span className='text-secondary-400' >{ user.phone }</span></h4>
                    <h4 className='text-lg text-primary-500 font-medium'>Address: <span className='text-secondary-400' >{ user.address }</span></h4>
                </div>
            </div>
            <div className='flex items-center justify-center bg-primary-500 w-[85%] h-12 md:h-15 lg:h-17 rounded-t-full'>
                <h2 className='text-xl md:text-2xl lg:text-3xl text-white font-semibold'>Community Issue Tracker</h2>
            </div>
        </div>
    )
}

export default ProfileCard