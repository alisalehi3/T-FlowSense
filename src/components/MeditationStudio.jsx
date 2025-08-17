import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Square, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'

const MeditationStudio = () => {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [sessionTime, setSessionTime] = useState(0)
  const [selectedDuration, setSelectedDuration] = useState(10)
  const [selectedType, setSelectedType] = useState('focus')
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState([70])
  const [breathingPhase, setBreathingPhase] = useState('inhale')

  const meditationTypes = [
    {
      id: 'focus',
      name: 'Deep Focus',
      description: 'Enhance concentration and mental clarity',
      color: 'from-blue-500 to-purple-600',
      environment: 'Mountain Peak'
    },
    {
      id: 'relaxation',
      name: 'Pure Relaxation',
      description: 'Release tension and find inner peace',
      color: 'from-green-400 to-blue-500',
      environment: 'Ocean Depths'
    },
    {
      id: 'creativity',
      name: 'Creative Flow',
      description: 'Unlock your artistic potential',
      color: 'from-purple-500 to-pink-500',
      environment: 'Cosmic Space'
    }
  ]

  const durations = [5, 10, 15, 20, 30, 45, 60]

  // Breathing cycle management
  useEffect(() => {
    if (!isSessionActive || isPaused) return

    const breathingCycle = () => {
      setBreathingPhase('inhale')
      setTimeout(() => setBreathingPhase('hold'), 4000)
      setTimeout(() => setBreathingPhase('exhale'), 11000)
      setTimeout(() => setBreathingPhase('inhale'), 19000)
    }

    breathingCycle()
    const interval = setInterval(breathingCycle, 19000)
    return () => clearInterval(interval)
  }, [isSessionActive, isPaused])

  // Session timer
  useEffect(() => {
    if (!isSessionActive || isPaused) return

    const timer = setInterval(() => {
      setSessionTime(prev => {
        if (prev >= selectedDuration * 60) {
          setIsSessionActive(false)
          setSessionTime(0)
          return 0
        }
        return prev + 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isSessionActive, isPaused, selectedDuration])

  const startSession = () => {
    setIsSessionActive(true)
    setIsPaused(false)
    setSessionTime(0)
  }

  const pauseSession = () => {
    setIsPaused(!isPaused)
  }

  const stopSession = () => {
    setIsSessionActive(false)
    setIsPaused(false)
    setSessionTime(0)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getBreathingInstruction = () => {
    switch (breathingPhase) {
      case 'inhale': return 'Breathe In'
      case 'hold': return 'Hold'
      case 'exhale': return 'Breathe Out'
      default: return 'Breathe'
    }
  }

  const getMandalaScale = () => {
    switch (breathingPhase) {
      case 'inhale': return 1.2
      case 'hold': return 1.2
      case 'exhale': return 0.8
      default: return 1
    }
  }

  const selectedMeditation = meditationTypes.find(type => type.id === selectedType)

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${selectedMeditation?.color} opacity-20`} />
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!isSessionActive ? (
            // Setup Screen
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-meditation font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Meditation Studio
                </h1>
                <p className="text-xl text-muted-foreground">
                  Transform your mind, create your art
                </p>
              </div>

              {/* Meditation Type Selection */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {meditationTypes.map((type) => (
                  <motion.div
                    key={type.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      className={`p-6 cursor-pointer transition-all duration-300 ${
                        selectedType === type.id
                          ? 'ring-2 ring-primary shadow-lg'
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedType(type.id)}
                    >
                      <div className={`w-full h-32 rounded-lg bg-gradient-to-br ${type.color} mb-4`} />
                      <h3 className="text-lg font-semibold mb-2">{type.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{type.description}</p>
                      <p className="text-xs text-primary font-medium">{type.environment}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Duration Selection */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">Session Duration</h3>
                <div className="flex flex-wrap gap-3">
                  {durations.map((duration) => (
                    <Button
                      key={duration}
                      variant={selectedDuration === duration ? "default" : "outline"}
                      onClick={() => setSelectedDuration(duration)}
                      className="rounded-full"
                    >
                      {duration} min
                    </Button>
                  ))}
                </div>
              </Card>

              {/* Audio Settings */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">Audio Settings</h3>
                <div className="flex items-center space-x-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </Button>
                  <div className="flex-1">
                    <Slider
                      value={volume}
                      onValueChange={setVolume}
                      max={100}
                      step={1}
                      disabled={isMuted}
                      className="w-full"
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-12">
                    {isMuted ? '0%' : `${volume[0]}%`}
                  </span>
                </div>
              </Card>

              {/* Start Button */}
              <div className="text-center">
                <Button
                  onClick={startSession}
                  className="bio-button text-white text-lg px-12 py-6"
                >
                  <Play size={24} className="mr-2" />
                  Begin Journey
                </Button>
              </div>
            </motion.div>
          ) : (
            // Active Session Screen
            <motion.div
              key="session"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center min-h-screen text-center"
            >
              {/* Breathing Instruction */}
              <motion.h2
                key={breathingPhase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-5xl font-meditation font-bold mb-8 text-primary"
              >
                {getBreathingInstruction()}
              </motion.h2>

              {/* 3D Mandala Breathing Guide */}
              <div className="relative mb-12">
                <motion.div
                  className="w-64 h-64 md:w-80 md:h-80 relative"
                  animate={{ scale: getMandalaScale() }}
                  transition={{ duration: 4, ease: "easeInOut" }}
                >
                  {/* Outer Ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-primary/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Middle Ring */}
                  <motion.div
                    className="absolute inset-8 rounded-full border-2 border-accent/50"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Inner Ring */}
                  <motion.div
                    className="absolute inset-16 rounded-full border-2 border-primary/60"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Center Glow */}
                  <div className="absolute inset-24 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 pulse-glow" />
                </motion.div>
              </div>

              {/* Session Timer */}
              <div className="glass rounded-2xl px-8 py-4 mb-8">
                <div className="text-4xl md:text-6xl font-mono font-bold text-primary mb-2">
                  {formatTime(sessionTime)}
                </div>
                <div className="text-sm text-muted-foreground">
                  of {selectedDuration} minutes
                </div>
              </div>

              {/* Session Controls */}
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={pauseSession}
                  className="glass w-12 h-12"
                >
                  {isPaused ? <Play size={20} /> : <Pause size={20} />}
                </Button>
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={stopSession}
                  className="glass w-12 h-12"
                >
                  <Square size={20} />
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="glass"
                >
                  Skip
                </Button>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-md mt-8">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${(sessionTime / (selectedDuration * 60)) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default MeditationStudio

