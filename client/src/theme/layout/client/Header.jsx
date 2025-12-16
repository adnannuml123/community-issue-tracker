import { Link } from 'react-router-dom'
import SecondaryButton from '../../components/client/SecondaryButton'
import { MdDownload } from 'react-icons/md'

const Header = () => {
    return (
        <header className="fixed top-0 left-0 z-10 flex items-center justify-between w-full py-5 px-5 md:px-25 lg:px-40 bg-primary-700 shadow-md">
            <Link to={ "/" } className='text-white text-3xl font-semibold'>CIT</Link>
            <SecondaryButton text={ "Download App" } icon={ <MdDownload /> } />
        </header>
    )
}

export default Header