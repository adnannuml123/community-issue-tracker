import Header from '../../layout/client/Header'
import MobileMockup from '/images/mobile-mockup.png'
import PrimaryButton from '../../components/client/PrimaryButton'
import { MdArrowRightAlt } from 'react-icons/md'

const HeroSection = () => {
    return (
        <section 
            className="overflow-hidden bg-white"
            // style={{ background: `url('${ Background }')` }}
        >
            <Header />
            <div className='h-[100dvh] flex flex-col md:flex-row items-center md:justify-between gap-10 px-5 md:px-25 lg:px-40 pb-20'>
                <div className="w-full md:w-1/2 text-center md:text-left mt-30 md:m-0">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl text-primary-500 font-semibold leading-tight tracking-tight mb-4">Report, Track, and Resolve Issues</h2>
                    <p className="text-primary-500 text-lg mb-8 opacity-90">Empower your community by reporting issues related to WASA, IESCO, Municipality, and more. Our platform connects you with the right departments for swift action.</p>
                    <PrimaryButton text={ "Get Started" } icon={ <MdArrowRightAlt /> } />
                </div>
                <div className="w-full md:w-1/2 md:self-end">
                    <img src={ MobileMockup } className='w-[70%] md:w-1/2 h-full object-contain mx-auto md:-mb-70' />
                </div>
            </div>
        </section>
    )
}

export default HeroSection