import ProfileCard from '../../theme/sections/admin/settings/ProfileCard'
import UpdateProfile from '../../theme/sections/admin/settings/UpdateProfile'

const Settings = () => {
    return (
        <section className='w-full flex flex-col xl:flex-row items-start justify-between gap-5 md:gap-8'>
            <div className='w-full xl:w-[40%]'>
                <ProfileCard />    
            </div>
            <div className='w-full xl:w-[60%]'>
                <UpdateProfile />
            </div>
        </section>
    )
}

export default Settings