import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/layout/Layout'

// Pages — lazy loaded for code splitting
const HomePage = React.lazy(() => import('./pages/Home/index'))
const AboutPage = React.lazy(() => import('./pages/About/index'))
const ServicesPage = React.lazy(() => import('./pages/Services/index'))
const ServiceDetail = React.lazy(() => import('./pages/Services/ServiceDetail'))
const TechnologiesPage = React.lazy(() => import('./pages/Technologies/index'))
const PortfolioPage = React.lazy(() => import('./pages/Portfolio/index'))
const CareersPage = React.lazy(() => import('./pages/Careers/index'))
const ContactPage = React.lazy(() => import('./pages/Contact/index'))
const GetAQuotePage = React.lazy(() => import('./pages/GetAQuote/index'))

// Loading fallback
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center animate-pulse"
          style={{ background: 'var(--brand-light)' }}
        >
          <div className="w-5 h-5 rounded-lg" style={{ background: 'var(--brand-primary)' }} />
        </div>
        <div className="w-32 h-0.5 rounded-full animate-pulse" style={{ background: 'var(--brand-primary)' }} />
      </div>
    </div>
  )
}

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/technologies" element={<TechnologiesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/get-a-quote" element={<GetAQuotePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </Layout>
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  )
}
