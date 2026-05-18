import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/ui/Navbar.jsx'
import Footer from '../components/ui/Footer.jsx'

export default function AppLayout() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const isLearningPage = location.pathname === '/learning'

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Navbar />
      <main className={`flex-grow ${isHomePage || isLearningPage ? '' : 'pt-16'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
