import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Loader = ({ message }) => {

    const divRef = useRef(null)

    gsap.registerPlugin(useGSAP)

    useGSAP(() => {
        gsap.to(divRef.current, { rotation: 360, duration: 1, repeat: -1, ease: "ease", transformOrigin: "50% 50%" })
    })

    return (
        <div className='fixed h-[100dvh] z-100 top-0 left-0 w-full flex flex-col gap-7 items-center justify-center bg-white/90 backdrop-blur-[3px]'>
            <div className='relative'>
                <div ref={ divRef } className='h-35 w-35 flex items-center justify-center rounded-full bg-linear-120 to-secondary-200 to-70% via-primary-500 from-30% from-secondary-200'>
                    <div className='h-[128px] w-[128px] rounded-full bg-white' />
                </div>
                <h2 className='absolute top-1/2 left-1/2 -translate-1/2 text-4xl font-semibold'>CIS</h2>
            </div>
            <p className='text-lg text-secondary-400 font-medium'>{ message }</p>
        </div>
    )
}

export default Loader