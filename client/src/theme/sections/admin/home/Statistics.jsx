import { useEffect, useState } from 'react'
import axiosInstance from '../../../../utils/axiosInstance'
import DashLoader from '../../../components/admin/DashLoader'
import { formatNumber } from '../../../../utils/helper'
import Alert from '../../../components/Alert'

const Stat = ({ heading, count }) => {
    return (
        <div className='flex flex-col items-center justify-center gap-3 text-white px-2 md:px-4'>
            <h5 className='text-lg'>{ heading }</h5>
            <h4 className='text-2xl font-medium'>{ count }</h4>
        </div>
    )
}

const Divider = () => {
    return (
        <div className='border-l-2 border-dotted border-white my-2' />
    )
}

const Statistics = () => {

    const [ count, setCounts ] = useState(null)
    const [ pendingCount, setPendingCount ] = useState(null)
    const [ isLoading, setIsLoading ] = useState(true)
    const [ response, setResponse ] = useState({})
    
    const getStatistics = async () => {
        try {
            const resp = await axiosInstance.get("/api/report/getStatistics")
            setCounts(resp.data)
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

    const getPendingReportsCount = async () => {
        try {
            const resp = await axiosInstance.get("/api/report/getPendingCount")
            setPendingCount(resp.data)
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
        getStatistics()
        getPendingReportsCount()
    }, [])

    return (
        isLoading ? <DashLoader /> :
        <section className='w-full flex flex-col md:flex-row items-stretch justify-between gap-5 md:gap-8'>
            <Alert response={ response } />
            <div className='w-full bg-linear-to-r from-secondary-600 to-secondary-700 p-10 rounded-[50px]'>
                <h3 className='text-xl text-white'>Total Reports</h3>
                <h2 className='text-4xl text-white font-semibold mt-3'>{ count?.totalReports && formatNumber(count.totalReports) }</h2>
                <div className='flex items-stretch justify-between gap-5 mt-5 overflow-scroll'>
                    <Stat heading={ "WASA" } count={ count?.WASA && formatNumber(count.WASA) } />
                    <Divider />
                    <Stat heading={ "IESCO" } count={ count?.IESCO && formatNumber(count.IESCO) } />
                    <Divider />
                    <Stat heading={ "Muncipality" } count={ count?.Municipality && formatNumber(count.Municipality) } />
                    <Divider />
                    <Stat heading={ "Other" } count={ count?.Other && formatNumber(count.Other) } />
                </div>
            </div>
            <div className='w-full max-w-[400px] sm:max-w-screen bg-primary-500 p-10 rounded-[50px] '>
                <h3 className='text-xl text-white'>Pending Reports</h3>
                <h2 className='text-4xl text-white font-semibold mt-3'>{ pendingCount ? formatNumber(pendingCount) : 0 }</h2>
            </div>
        </section>
    )
}

export default Statistics