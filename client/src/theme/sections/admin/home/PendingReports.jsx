import { Fragment } from 'react'
import { useEffect, useState } from 'react'
import ForwardReport from '../../../models/report/ForwardReport'
import Modal from '../../../components/admin/modal/Modal'
import axiosInstance from '../../../../utils/axiosInstance'
import DashLoader from '../../../components/admin/DashLoader'
import Alert from '../../../components/Alert'
import NavItem from '../../../components/admin/NavItem'
import ReportItem from '../../../components/admin/ReportItem'
import AssignReport from '../../../models/report/AssignReport'

const PendingReports = () => {

    const [ item, setItem ] = useState(0)
    const [ isLoading, setIsLoading ] = useState(true)
    const [ response, setResponse ] = useState({})
    const [ reports, setReports ] = useState([])

    const getPendingReports = async () => {
        try {
            const resp = await axiosInstance.get("/api/report/getPending")
            setReports(resp.data)
            setDisplayReports(resp.data)
        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: "Bad Request" })
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
        } finally {
            setIsLoading(false)
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    useEffect(() => {
        getPendingReports()
    }, [ response.message ])

    const [ displayReports, setDisplayReports ] = useState(reports)

    useEffect(() => {
        if (item === 0) setDisplayReports(reports)
        setDisplayReports(
            reports.filter((r) => {
                if (item === 1) return r.category === "WASA"
                if (item === 2) return r.category === "IESCO"
                if (item === 3) return r.category === "Municipality"
                if (item === 4) return r.category === "Other"                
                return true
            })
        )
    }, [item])

    
    const [ children, setChildren ] = useState(null)
    
    const getAssignModalHandler = (e) => {
        const { id } = e.target
        setChildren(<AssignReport id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getForwardModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ForwardReport id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        if (e) e.preventDefault()
        setChildren(null)
    }

    return (    
        isLoading ? <DashLoader /> :
        <Fragment>
            <Modal children={ children } />
            <Alert response={ response }/>
            <section className='w-full'>
                <nav>
                    <ul className='flex items-center justify-start gap-2 overflow-scroll'>
                        <NavItem index={0} text={ "Pending Reports" } handler={ () => setItem(0) } currentItem={ item } />
                        <NavItem index={1} text={ "WASA" } handler={ () => setItem(1) } currentItem={ item } />
                        <NavItem index={2} text={ "IESCO" } handler={ () => setItem(2) } currentItem={ item } />
                        <NavItem index={3} text={ "Municipality" } handler={ () => setItem(3) } currentItem={ item } />
                        <NavItem index={4} text={ "Other" } handler={ () => setItem(4) } currentItem={ item } />
                    </ul>
                </nav>
                <div className='w-full flex flex-col items-start justify-start gap-5 mt-5'>
                    {
                        displayReports.length > 0 ?
                        displayReports.map(( report, index ) => (
                            <ReportItem report={ report } handler={{ getAssignModalHandler, getForwardModalHandler }} isPending={ true } key={ index } />
                        )) :
                        <p className='text-center text-secondary-400 mx-auto'>No Pending Reports Found</p>
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default PendingReports