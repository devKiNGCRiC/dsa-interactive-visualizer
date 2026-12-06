import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import SortingSection from './components/Sorting/SortingSection'
// TODO: re-enable once a real Buy Me a Coffee account is set up
// import DonationReminder from './components/Common/DonationReminder'
import GlobalReachSection from './components/Common/GlobalReachSection'
import { useThemeStore } from './stores/themeStore'

// Loaded on demand to keep the initial bundle small
const PathfindingSection = lazy(() => import('./components/Pathfinding/PathfindingSection'))
const DataStructuresSection = lazy(() => import('./components/DataStructures/DataStructuresSection'))
const AboutPage = lazy(() => import('./components/Pages/AboutPage'))
const ContactPage = lazy(() => import('./components/Pages/ContactPage'))
const PrivacyPage = lazy(() => import('./components/Pages/PrivacyPage'))
const TermsPage = lazy(() => import('./components/Pages/TermsPage'))
const SupportPage = lazy(() => import('./components/Pages/SupportPage'))
const ResourcesPage = lazy(() => import('./components/Pages/ResourcesPage'))

function PageLoader() {
  return (
    <div className="flex justify-center py-24">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
    </div>
  )
}

// Main visualizer component with section switching
function MainVisualizer() {
  const [activeSection, setActiveSection] = useState('sorting')

  const renderSection = () => {
    switch (activeSection) {
      case 'sorting':
        return <SortingSection />
      case 'pathfinding':
        return <PathfindingSection />
      case 'data-structures':
        return <DataStructuresSection />
      default:
        return <SortingSection />
    }
  }

  return (
    <>
      <Header activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<PageLoader />}>{renderSection()}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      
      {/* Global Reach Section - only show on sorting (home) section */}
      {activeSection === 'sorting' && <GlobalReachSection />}
      
      <Footer />
    </>
  )
}

function App() {
  const { theme, setTheme } = useThemeStore()

  useEffect(() => {
    // Initialize theme on app load
    setTheme(theme)
  }, [theme, setTheme])

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<MainVisualizer />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
        </Routes>
        </Suspense>
        {/* TODO: re-enable once a real Buy Me a Coffee account is set up */}
        {/* <DonationReminder /> */}
      </div>
    </Router>
  )
}

export default App
