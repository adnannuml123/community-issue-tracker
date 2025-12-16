import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/dashboard/Dashboard'
import Login from './pages/auth/Login'
import UserProvider from './context/user/UserProvider'
import ProtectedRoute from './utils/routes-protection/ProtectedRoute'

function App() {

  return (
    <BrowserRouter>
    <UserProvider>
      <Routes>
        <Route path={ "/" } index element={ <LandingPage /> } />
        <Route path={ "/auth" } element={ <Login /> } />
        {/* Protected Routes */}
        <Route path={ "/auth/dashboard/*" } element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute> } />
      </Routes>
    </UserProvider>
    </BrowserRouter>
  )
}

export default App
