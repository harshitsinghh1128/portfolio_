import { useState, useCallback, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Timeline from './components/Timeline'
import Projects from './components/Projects'

import Contact from './components/Contact'
import AIAssistant from './components/AIAssistant'

import { useMouseParallax } from './hooks/useMouseParallax'

const BackgroundScene = lazy(() => import('./components/three/BackgroundScene'))

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const { smooth } = useMouseParallax()

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {/* Loading screen */}
      <LoadingScreen onComplete={handleLoadComplete} />

      {/* Custom cursor */}
      <CustomCursor />

      {/* 3D Background */}
      <Suspense fallback={null}>
        <BackgroundScene mouseX={smooth.x} mouseY={smooth.y} />
      </Suspense>

      {/* Main Content */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Navigation />

        <main>
          <Hero mouseX={smooth.x} mouseY={smooth.y} />
          <About />
          <TechStack />
          <Timeline />
          <Projects />

          <Contact />
        </main>
      </motion.div>

      {/* Floating Widgets */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 2 }}
      >
        <AIAssistant />
      </motion.div>
    </>
  )
}