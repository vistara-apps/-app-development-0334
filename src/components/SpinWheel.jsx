import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { useUser } from '../contexts/UserContext'
import { Zap, Gift, Star, Coins } from 'lucide-react'

const WHEEL_PRIZES = [
  { id: 1, label: 'Bonus Tokens', value: 50, icon: Coins, color: 'from-yellow-500 to-yellow-600' },
  { id: 2, label: 'NFT Badge', value: 'nft', icon: Star, color: 'from-purple-500 to-purple-600' },
  { id: 3, label: 'Early Access', value: 'early', icon: Zap, color: 'from-blue-500 to-blue-600' },
  { id: 4, label: 'Spin Again', value: 'spin', icon: Gift, color: 'from-green-500 to-green-600' },
  { id: 5, label: 'Referral Bonus', value: 25, icon: Coins, color: 'from-orange-500 to-orange-600' },
  { id: 6, label: 'Lucky Draw', value: 'draw', icon: Star, color: 'from-pink-500 to-pink-600' }
]

export function SpinWheel() {
  const { user, useSpinAttempt, updateLeaderboardScore, addNFTBadge, incrementSpinAttempts } = useUser()
  const [isSpinning, setIsSpinning] = useState(false)
  const [currentRotation, setCurrentRotation] = useState(0)
  const [result, setResult] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const canSpin = () => {
    if (!user) return false
    
    const today = new Date().toDateString()
    const lastSpin = user.lastSpinDate ? new Date(user.lastSpinDate).toDateString() : null
    
    return user.spinAttempts > 0 || lastSpin !== today
  }

  const handleSpin = async () => {
    if (!canSpin() || isSpinning) return

    const success = useSpinAttempt()
    if (!success) return

    setIsSpinning(true)
    setShowResult(false)
    
    // Random prize selection
    const randomPrize = WHEEL_PRIZES[Math.floor(Math.random() * WHEEL_PRIZES.length)]
    const segmentAngle = 360 / WHEEL_PRIZES.length
    const targetAngle = (randomPrize.id - 1) * segmentAngle + segmentAngle / 2
    const spins = 5 // Number of full rotations
    const newRotation = currentRotation + (spins * 360) + targetAngle

    setCurrentRotation(newRotation)

    // Wait for animation to complete
    setTimeout(() => {
      setIsSpinning(false)
      setResult(randomPrize)
      setShowResult(true)
      
      // Award prize
      awardPrize(randomPrize)
    }, 3000)
  }

  const awardPrize = (prize) => {
    switch (prize.value) {
      case 'nft':
        addNFTBadge({
          badgeId: Date.now(),
          name: 'Spin Winner Badge',
          description: 'Earned from daily spin wheel',
          ipfsMetadataURI: 'ipfs://example-metadata',
          mintedTimestamp: new Date().toISOString()
        })
        updateLeaderboardScore(100)
        break
      case 'early':
        updateLeaderboardScore(200)
        break
      case 'spin':
        incrementSpinAttempts()
        updateLeaderboardScore(50)
        break
      case 'draw':
        updateLeaderboardScore(150)
        break
      default:
        if (typeof prize.value === 'number') {
          updateLeaderboardScore(prize.value)
        }
    }
  }

  if (!user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Daily Spin Wheel</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted text-center">Connect your wallet to start spinning!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle className="flex items-center justify-center space-x-2">
          <Zap className="w-5 h-5 text-primary" />
          <span>Daily Spin Wheel</span>
        </CardTitle>
        <p className="text-sm text-muted">
          Spins remaining: {user.spinAttempts}
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Wheel */}
        <div className="relative mx-auto w-64 h-64">
          <motion.div
            className="spin-wheel"
            animate={{ rotate: currentRotation }}
            transition={{ duration: 3, ease: "easeOut" }}
          >
            {WHEEL_PRIZES.map((prize, index) => {
              const segmentAngle = 360 / WHEEL_PRIZES.length
              const rotation = index * segmentAngle
              const Icon = prize.icon
              
              return (
                <div
                  key={prize.id}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.cos((segmentAngle * Math.PI) / 180)}% ${50 - 50 * Math.sin((segmentAngle * Math.PI) / 180)}%)`
                  }}
                >
                  <div className={`w-full h-full bg-gradient-to-r ${prize.color} opacity-80`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-xs font-bold">
                    <Icon className="w-4 h-4 mb-1" />
                    <span>{prize.label}</span>
                  </div>
                </div>
              )
            })}
          </motion.div>
          
          {/* Center pointer */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
            <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-primary" />
          </div>
        </div>

        {/* Spin Button */}
        <Button
          size="lg"
          onClick={handleSpin}
          disabled={!canSpin() || isSpinning}
          loading={isSpinning}
          className="w-full"
        >
          {isSpinning ? 'Spinning...' : canSpin() ? 'Spin Now!' : 'No Spins Available'}
        </Button>

        {/* Result Modal */}
        <AnimatePresence>
          {showResult && result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              onClick={() => setShowResult(false)}
            >
              <motion.div
                className="bg-surface rounded-lg p-6 max-w-sm mx-4 text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${result.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <result.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Congratulations!</h3>
                <p className="text-muted mb-4">You won: {result.label}</p>
                <Button onClick={() => setShowResult(false)}>
                  Claim Prize
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}