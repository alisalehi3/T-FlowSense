import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import MeditationStudio from './components/MeditationStudio'
import LiveMonitor from './components/LiveMonitor'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('meditation')

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'meditation':
        return <MeditationStudio />
      case 'monitor':
        return <LiveMonitor />
      case 'gallery':
        return (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Mind Gallery</h2>
              <p className="text-muted-foreground">Coming Soon - Your artistic creations will appear here</p>
            </div>
          </div>
        )
      case 'dashboard':
        return (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Personal Dashboard</h2>
              <p className="text-muted-foreground">Coming Soon - Track your meditation progress and insights</p>
            </div>
          </div>
        )
      default:
        return <MeditationStudio />
    }
  }

  return (
    <div className="min-h-screen font-neural">
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          {renderActiveSection()}
        </motion.main>
      </AnimatePresence>
    </div>
  )
}

export default App

