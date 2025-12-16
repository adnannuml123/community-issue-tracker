import Sidebar from '../../theme/layout/admin/Sidebar'
import Header from '../../theme/layout/admin/Header'
import Home from './Home'
import { Route, Routes } from 'react-router-dom'
import Users from './Users'
import Reports from './Reports'
import Settings from './Settings'
import AdminProtectedRoute from '../../utils/routes-protection/AdminProtectedRoute'
import Notices from './Notices'

const Dashboard = () => {
    return (
        <section className='h-[100dvh] flex flex-col-reverse md:flex-row items-start justify-between bg-secondary-300'>
            <Sidebar />
            <div className='flex flex-col items-start justify-start w-full p-5 md:p-8 h-full gap-5 md:gap-8 overflow-scroll'>
                <Header />
                <Routes>
                    <Route index element={ <Home /> } />
                    <Route path={ "/users" } element={ <AdminProtectedRoute> <Users /> </AdminProtectedRoute> } />
                    <Route path={ "/reports" } element={ <Reports /> } />
                    <Route path={ "/notices" } element={ <AdminProtectedRoute> <Notices /> </AdminProtectedRoute> } />
                    <Route path={ "/settings" } element={ <Settings /> } />
                </Routes>
            </div>
        </section>
    )
}

export default Dashboard