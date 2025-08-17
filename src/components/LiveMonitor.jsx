import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Activity, Brain, Zap, TrendingUp, Settings, Wifi, WifiOff } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const LiveMonitor = () => {
  const [isConnected, setIsConnected] = useState(false)
  const [eegData, setEegData] = useState({
    alpha: 45,
    beta: 32,
    theta: 28,
    gamma: 15,
    delta: 8
  })
  const [mentalState, setMentalState] = useState('Focused')
  const [signalQuality, setSignalQuality] = useState(85)
  const [neuralActivity, setNeuralActivity] = useState(76)
  const canvasRef = useRef(null)

  // Simulate real-time EEG data
  useEffect(() => {
    if (!isConnected) return

    const interval = setInterval(() => {
      setEegData(prev => ({
        alpha: Math.max(0, Math.min(100, prev.alpha + (Math.random() - 0.5) * 10)),
        beta: Math.max(0, Math.min(100, prev.beta + (Math.random() - 0.5) * 8)),
        theta: Math.max(0, Math.min(100, prev.theta + (Math.random() - 0.5) * 6)),
        gamma: Math.max(0, Math.min(100, prev.gamma + (Math.random() - 0.5) * 12)),
        delta: Math.max(0, Math.min(100, prev.delta + (Math.random() - 0.5) * 4))
      }))

      setSignalQuality(prev => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 5)))
      setNeuralActivity(prev => Math.max(30, Math.min(100, prev + (Math.random() - 0.5) * 8)))

      // Determine mental state based on EEG patterns
      const { alpha, beta, theta } = eegData
      if (alpha > 50 && beta < 30) setMentalState('Relaxed')
      else if (beta > 60) setMentalState('Highly Focused')
      else if (theta > 40) setMentalState('Creative')
      else if (alpha > 30 && beta > 30) setMentalState('Focused')
      else setMentalState('Neutral')
    }, 1000)

    return () => clearInterval(interval)
  }, [isConnected, eegData])

  // Draw EEG waveform
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !isConnected) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // Clear canvas
    ctx.fillStyle = 'rgba(26, 27, 58, 0.1)'
    ctx.fillRect(0, 0, width, height)

    // Draw grid
    ctx.strokeStyle = 'rgba(74, 144, 226, 0.2)'
    ctx.lineWidth = 1
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, height)
      ctx.stroke()
    }
    for (let i = 0; i < height; i += 30) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(width, i)
      ctx.stroke()
    }

    // Draw EEG waves
    const waves = [
      { data: eegData.alpha, color: '#4A90E2', label: 'Alpha' },
      { data: eegData.beta, color: '#8B5CF6', label: 'Beta' },
      { data: eegData.theta, color: '#10B981', label: 'Theta' },
      { data: eegData.gamma, color: '#F59E0B', label: 'Gamma' }
    ]

    waves.forEach((wave, index) => {
      ctx.strokeStyle = wave.color
      ctx.lineWidth = 2
      ctx.beginPath()
      
      const yOffset = (height / waves.length) * index + (height / waves.length) / 2
      const amplitude = (wave.data / 100) * 30
      
      for (let x = 0; x < width; x++) {
        const y = yOffset + Math.sin((x + Date.now() * 0.01) * 0.02 * (index + 1)) * amplitude
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    })
  }, [eegData, isConnected])

  const toggleConnection = () => {
    setIsConnected(!isConnected)
  }

  const getStateColor = (state) => {
    switch (state) {
      case 'Relaxed': return 'bg-green-500'
      case 'Focused': return 'bg-blue-500'
      case 'Highly Focused': return 'bg-purple-500'
      case 'Creative': return 'bg-orange-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5 p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Neural Observatory
            </h1>
            <p className="text-muted-foreground mt-2">
              Real-time brain activity monitoring and analysis
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant={isConnected ? "default" : "secondary"} className="text-sm">
              {isConnected ? <Wifi size={16} className="mr-1" /> : <WifiOff size={16} className="mr-1" />}
              {isConnected ? 'Connected' : 'Disconnected'}
            </Badge>
            
            <Button
              onClick={toggleConnection}
              variant={isConnected ? "destructive" : "default"}
              className="bio-button"
            >
              {isConnected ? 'Disconnect' : 'Connect Device'}
            </Button>
          </div>
        </div>

        {!isConnected ? (
          // Connection Screen
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-32 h-32 mx-auto mb-8 relative">
              <motion.div
                className="w-full h-full rounded-full border-4 border-dashed border-primary/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <Brain size={48} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary" />
            </div>
            
            <h2 className="text-2xl font-semibold mb-4">Connect Your EEG Device</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Please connect your Muse headset or compatible EEG device to begin monitoring your neural activity.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                { icon: Brain, title: 'Real-time Analysis', desc: 'Live brain wave monitoring' },
                { icon: Activity, title: 'Signal Processing', desc: 'Advanced neural pattern detection' },
                { icon: TrendingUp, title: 'Progress Tracking', desc: 'Monitor your mental states over time' }
              ].map((feature, index) => (
                <Card key={index} className="glass">
                  <CardContent className="p-6 text-center">
                    <feature.icon size={32} className="mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        ) : (
          // Live Monitoring Dashboard
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Brain Visualization */}
            <div className="lg:col-span-2 space-y-6">
              {/* 3D Brain Model */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Brain className="mr-2" size={20} />
                    Neural Activity Map
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg overflow-hidden">
                    {/* Simulated 3D Brain */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="relative w-48 h-48"
                        animate={{ rotateY: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        {/* Brain outline */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/30" />
                        
                        {/* Neural activity hotspots */}
                        {[...Array(12)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-4 h-4 rounded-full bg-primary/60"
                            style={{
                              top: `${20 + Math.random() * 60}%`,
                              left: `${20 + Math.random() * 60}%`,
                            }}
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.6, 1, 0.6],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                        
                        {/* Neural connections */}
                        <svg className="absolute inset-0 w-full h-full">
                          {[...Array(8)].map((_, i) => (
                            <motion.line
                              key={i}
                              x1={`${30 + Math.random() * 40}%`}
                              y1={`${30 + Math.random() * 40}%`}
                              x2={`${30 + Math.random() * 40}%`}
                              y2={`${30 + Math.random() * 40}%`}
                              stroke="currentColor"
                              strokeWidth="1"
                              className="text-primary/40"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 0.6 }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: "reverse",
                                delay: i * 0.3,
                              }}
                            />
                          ))}
                        </svg>
                      </motion.div>
                    </div>
                    
                    {/* Activity Level Indicator */}
                    <div className="absolute top-4 right-4">
                      <div className="glass px-3 py-2 rounded-lg">
                        <div className="text-xs text-muted-foreground">Activity</div>
                        <div className="text-lg font-bold text-primary">{neuralActivity}%</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* EEG Waveform */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="mr-2" size={20} />
                    Live EEG Waveform
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <canvas
                    ref={canvasRef}
                    width={800}
                    height={300}
                    className="w-full h-64 rounded-lg bg-gradient-to-br from-background to-primary/5"
                  />
                  
                  {/* Wave Legend */}
                  <div className="flex flex-wrap gap-4 mt-4">
                    {[
                      { name: 'Alpha', color: '#4A90E2', range: '8-12 Hz' },
                      { name: 'Beta', color: '#8B5CF6', range: '13-30 Hz' },
                      { name: 'Theta', color: '#10B981', range: '4-7 Hz' },
                      { name: 'Gamma', color: '#F59E0B', range: '30+ Hz' }
                    ].map((wave) => (
                      <div key={wave.name} className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: wave.color }}
                        />
                        <span className="text-sm font-medium">{wave.name}</span>
                        <span className="text-xs text-muted-foreground">({wave.range})</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Metrics */}
            <div className="space-y-6">
              {/* Mental State */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Current State</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <motion.div
                      className={`w-16 h-16 rounded-full ${getStateColor(mentalState)} mx-auto mb-4 pulse-glow`}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <h3 className="text-xl font-semibold mb-2">{mentalState}</h3>
                    <p className="text-sm text-muted-foreground">
                      Based on current brain wave patterns
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Signal Quality */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Signal Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overall Quality</span>
                      <span className="text-sm font-medium">{signalQuality}%</span>
                    </div>
                    <Progress value={signalQuality} className="h-2" />
                    
                    <div className="text-xs text-muted-foreground">
                      {signalQuality > 80 ? 'Excellent signal strength' :
                       signalQuality > 60 ? 'Good signal quality' :
                       'Poor signal - adjust headset'}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Frequency Bands */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Frequency Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(eegData).map(([band, value]) => (
                      <div key={band} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm capitalize font-medium">{band}</span>
                          <span className="text-sm">{Math.round(value)}%</span>
                        </div>
                        <Progress value={value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Settings size={16} className="mr-2" />
                    Calibrate Device
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp size={16} className="mr-2" />
                    View History
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Zap size={16} className="mr-2" />
                    Export Data
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LiveMonitor

