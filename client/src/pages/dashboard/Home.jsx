import { useState, useEffect } from 'react'
import Statistics from '../../theme/sections/admin/home/Statistics'
import PendingReports from '../../theme/sections/admin/home/PendingReports'
import ReportStatistics from '../../theme/sections/admin/home/ReportStatistics'
import ProgressSection from '../../theme/sections/admin/home/ProgressSection'
import DashLoader from '../../theme/components/admin/DashLoader'
import axiosInstance from '../../utils/axiosInstance'
import { formatNumber, countProgress } from '../../utils/helper'
import Alert from '../../theme/components/Alert'

const Home = () => {

    const [ inProgressStats, setInProgressStats ] = useState({})
    const [ forwardedStats, setForwardedStats ] = useState({})
    const [ isLoading, setIsLoading ] = useState(true)
    const [ response, setResponse ] = useState({})


    const getInProgressStats = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.get("/api/report/getInProgressCount")
            setInProgressStats(resp.data)
        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: "Bad Request" })
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
        } finally {
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    const getForwardedStats = async () => {
        setIsLoading(true)
        try {
            const resp = await axiosInstance.get("/api/report/getForwardedCount")
            setForwardedStats(resp.data)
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
        getInProgressStats()
        getForwardedStats()
    }, [])

    return (
        <section className='flex flex-col xl:flex-row items-start justify-start w-full gap-8'>
            <Alert response={ response } />
            <div className='w-full 2xl:w-[55%] flex flex-col items-start justify-start gap-8'>  
                <Statistics />
                <PendingRe  ports />
            </div>
            {
                isLoading ? <DashLoader /> :
                <div className='w-full 2xl:w-[45%] flex flex-col items-start justify-start gap-8'>
                    <ProgressSection title={ "Reports in progress" } count={ inProgressStats?.totalReports ? formatNumber(inProgressStats.inProgressCount) : 0 } progress={ inProgressStats?.totalReports ? countProgress(inProgressStats.inProgressCount, inProgressStats.totalReports) : 0 } />
                    <ReportStatistics />
                    <ProgressSection title={ "Reports Forwarded" } count={ forwardedStats?.totalReports ? formatNumber(forwardedStats.forwardedCount) : 0 } progress={ forwardedStats?.totalReports ? countProgress(forwardedStats.forwardedCount, forwardedStats.totalReports) : 0 } />
                </div>
            }
        </section>
    )
}

export default Home