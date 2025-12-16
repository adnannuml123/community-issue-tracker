import { useEffect, useState } from "react"
import { Reports } from "../../../../assets/CustomIcons"
import axiosInstance from "../../../../utils/axiosInstance"
import DashLoader from "../../../components/admin/DashLoader"
import { formatNumber } from "../../../../utils/helper"

const ChartStick = ({ count, height, highlight, day }) => {
    return (
        <div 
            className="flex flex-col items-center justify-end gap-2"
            style={{ height: `${ height }%` }}
        >
            <div 
                className={ `h-full flex items-center justify-center w-2.5 md:w-3.5 2xl:w-5 ${ highlight ? 'bg-linear-to-b from-secondary-600 to-secondary-700' : 'bg-secondary-400' } text-sm text-transparent hover:text-white hover:bg-primary-500 rounded-full duration-300` }
            >
                { count }
            </div>
            <h2 className="text-sm md:text-md lg:text-lg text-secondary-400">{ day }</h2>
        </div>
    )
}

const ReportStatistics = () => {

    const [ isLoading, setIsLoading ] = useState(true)
    const [ response, setResponse ] = useState({})

    const [ data, setData ] = useState({})

    const [maxCount, setMaxCount] = useState(0)

    const getPastFourteenDaysStatistics = async () => {
        try {
            const resp = await axiosInstance.get("/api/report/getPastFourteenDaysStatistics")
            setData(resp.data)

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
        getPastFourteenDaysStatistics()
    }, [])

    useEffect(() => {
        if (data?.statistics) setMaxCount(Math.max(...data.statistics.map(item => item.count)))
    }, [data])

    return (
        isLoading ? <DashLoader /> :
        <section className="w-full p-8 bg-linear-to-r from-secondary-200 to-secondary-200 rounded-[40px]">
            <h4 className='text-xl text-primary-500 mb-2 font-medium'>Report Statistics</h4>
            <div className={`flex items-end justify-between h-70`}>
                {
                    data.statistics.map(( item, index ) => (
                        <ChartStick count={ item.count } day={ item.day } height={ (item.count / maxCount) * 100 } highlight={ item.count === maxCount } key={index}/>
                    ))
                }
            </div>
            <div className="h-0.5 w-full bg-secondary-400 my-5" />
            <div className="flex items-start justify-between">
                <div className="flex items-center justify-between gap-3">
                    <div className="h-[50px] w-[50px] bg-primary-500 rounded-full fill-white p-3"><Reports /></div>
                    <div>
                        <h4 className='text-xl text-primary-500'>Total Reports</h4>
                        <p className="text-sm text-secondary-400">Past 14 Days</p>
                    </div>
                </div>
                <h3 className="text-xl text-primary-500 font-medium">{ formatNumber(data.totalCount) }</h3>

            </div>
        </section>
    )
}

export default ReportStatistics