
const NavItem = ({ index, text, handler, currentItem }) => {

    return (
        <li
            className={ `text-lg md:text-xl whitespace-nowrap border-b-3 ${ index === currentItem ? 'text-primary-500 border-primary-500' : 'text-secondary-400 border-transparent' } hover:text-primary-500/70 pb-2 px-2 font-medium cursor-pointer duration-300` } 
            onClick={ handler }
        >
            { text }
        </li>
    )
}

export default NavItem