import { Fragment } from 'react'
import HeroSection from '../theme/sections/client/HeroSection'
import WhyChooseUs from '../theme/sections/client/WhyChooseUs'
import DownloadApp from '../theme/sections/client/DownloadApp'
import Footer from '../theme/layout/client/Footer'

const LandingPage = () => {
    return (
        <Fragment>
            <HeroSection />
            <WhyChooseUs />
            <DownloadApp />
            <Footer />
        </Fragment>
    )
}

export default LandingPage